<?php

namespace App\Http\Controllers;

use App\Jobs\SendOrderPaymentConfirmation;
use App\Models\Cart;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\OrderDetail;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $user = $request->user();
        abort_unless($user && $user->role === 'customer', 403, 'Chỉ khách hàng mới có thể đặt hàng.');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:30'],
            'email' => ['required', 'email', 'max:255'],
            'address' => ['required', 'string', 'max:255'],
            'note' => ['nullable', 'string', 'max:2000'],
            'payment_method' => ['required', 'in:cod,bank_transfer,momo'],
            'coupon_code' => ['nullable', 'string', 'max:32'],
            'items' => ['required', 'array', 'min:1', 'max:50'],
            'items.*.product_id' => ['required', 'integer', 'distinct', 'min:1'],
            'items.*.qty' => ['required', 'integer', 'min:1', 'max:100'],
        ]);

        $order = DB::transaction(function () use ($validated, $user) {
            $requested = collect($validated['items'])->keyBy(fn ($item) => (int) $item['product_id']);
            $products = Product::query()
                ->whereIn('id', $requested->keys())
                ->orderBy('id')
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            if ($products->count() !== $requested->count()) {
                throw ValidationException::withMessages(['items' => 'Một hoặc nhiều món không còn tồn tại. Vui lòng tải lại giỏ hàng.']);
            }

            foreach ($requested as $productId => $item) {
                $product = $products->get($productId);
                $qty = (int) $item['qty'];
                if (! $product || ! $product->status || $product->qty < $qty) {
                    throw ValidationException::withMessages([
                        'items' => sprintf('%s hiện không đủ số lượng trong kho. Vui lòng cập nhật giỏ hàng.', $product?->name ?? 'Một món ăn'),
                    ]);
                }
            }

            $paymentMethod = $validated['payment_method'];
            $coupon = null;
            if (! empty($validated['coupon_code'])) {
                $coupon = Coupon::query()->where('code', Str::upper(trim($validated['coupon_code'])))->lockForUpdate()->first();
                if (! $coupon || (int) $coupon->user_id !== (int) $user->id || $coupon->used_at || $coupon->expires_at->isPast()) {
                    throw ValidationException::withMessages(['coupon_code' => 'Mã khuyến mãi không hợp lệ, đã sử dụng hoặc hết hạn.']);
                }
            }
            $order = Order::create([
                'user_id' => $user->id,
                'name' => $validated['name'],
                'phone' => $validated['phone'],
                'email' => $validated['email'],
                'address' => $validated['address'],
                'note' => $validated['note'] ?? null,
                'payment_method' => $paymentMethod,
                'payment_status' => $paymentMethod === 'cod' ? 'unpaid' : 'pending_confirmation',
                'shipping_fee' => 0,
                'status' => 1,
            ]);

            $subtotal = 0;
            foreach ($requested as $productId => $item) {
                $product = $products->get($productId);
                $qty = (int) $item['qty'];
                $basePrice = (float) $product->price_buy;
                $salePrice = (float) ($product->price_sale ?? 0);
                $price = $product->is_sale && $salePrice > 0 && $salePrice < $basePrice
                    ? $salePrice
                    : ($salePrice > $basePrice ? $salePrice : $basePrice);

                OrderDetail::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'price' => $price,
                    'qty' => $qty,
                    'amount' => $price * $qty,
                ]);

                $subtotal += $price * $qty;
                $product->decrement('qty', $qty);
            }

            $discountAmount = $coupon ? (int) floor($subtotal * $coupon->discount_percent / 100) : 0;
            $order->forceFill([
                'shipping_fee' => $this->calculateShippingFee($subtotal),
                'coupon_id' => $coupon?->id,
                'discount_amount' => $discountAmount,
            ])->save();
            $coupon?->forceFill(['used_at' => now(), 'order_id' => $order->id])->save();

            if ($paymentMethod !== 'momo') {
                Cart::query()->where('user_id', $user->id)->first()?->items()->delete();
            }

            return $order->load('details.product');
        });

        if ($order->payment_method === 'momo') {
            $payment = $this->createMomoPayment($order);
            if ($payment instanceof JsonResponse) {
                return $payment;
            }

            Cart::query()->where('user_id', $user->id)->first()?->items()->delete();

            return response()->json([
                'message' => 'Đơn hàng đã tạo. Đang chuyển đến MoMo để thanh toán.',
                'data' => $order,
                'payment_url' => $payment,
            ], 201);
        }

        Cart::query()->where('user_id', $user->id)->first()?->items()->delete();

        return response()->json([
            'message' => 'Đặt hàng thành công. Cửa hàng sẽ liên hệ để xác nhận đơn.',
            'data' => $order,
        ], 201);
    }

    private function calculateShippingFee(float $subtotal): int
    {
        if ($subtotal <= 0) {
            return 0;
        }

        return 15000 + (int) (ceil($subtotal / 20000) * 1000);
    }

    private function createMomoPayment(Order $order): string|JsonResponse
    {
        $amount = (int) round((float) $order->details()->sum('amount') - (float) $order->discount_amount + (float) $order->shipping_fee);
        if ($amount < 1000 || $amount > 50000000) {
            return response()->json(['message' => 'Tổng đơn hàng phải từ 1.000 đến 50.000.000 đồng để thanh toán qua MoMo.'], 422);
        }

        if (config('services.momo.mode') === 'mock') {
            return rtrim((string) config('services.momo.frontend_url'), '/') . '/momo-payment?order_id=' . $order->id . '&amount=' . $amount;
        }

        $partnerCode = (string) config('services.momo.partner_code');
        $accessKey = (string) config('services.momo.access_key');
        $secretKey = (string) config('services.momo.secret_key');
        if ($partnerCode === '' || $accessKey === '' || $secretKey === '') {
            Log::error('MoMo sandbox credentials are not configured.');

            return response()->json(['message' => 'Chưa cấu hình thông tin MoMo sandbox trên backend.'], 503);
        }

        $orderId = 'ORDER_' . $order->id . '_' . Str::lower(Str::random(10));
        $requestId = (string) Str::uuid();
        $orderInfo = 'Thanh toan don hang #' . $order->id;
        $redirectUrl = rtrim((string) config('app.url'), '/') . '/api/payments/momo/return';
        $ipnUrl = rtrim((string) config('app.url'), '/') . '/api/payments/momo/ipn';
        $extraData = '';
        $requestType = 'payWithMethod';
        $rawSignature = "accessKey={$accessKey}&amount={$amount}&extraData={$extraData}&ipnUrl={$ipnUrl}&orderId={$orderId}&orderInfo={$orderInfo}&partnerCode={$partnerCode}&redirectUrl={$redirectUrl}&requestId={$requestId}&requestType={$requestType}";
        $payload = [
            'partnerCode' => $partnerCode,
            'partnerName' => (string) config('services.momo.partner_name'),
            'storeId' => (string) config('services.momo.store_id'),
            'requestId' => $requestId,
            'amount' => $amount,
            'orderId' => $orderId,
            'orderInfo' => $orderInfo,
            'redirectUrl' => $redirectUrl,
            'ipnUrl' => $ipnUrl,
            'lang' => 'vi',
            'requestType' => $requestType,
            'autoCapture' => true,
            'extraData' => $extraData,
            'signature' => hash_hmac('sha256', $rawSignature, $secretKey),
        ];

        try {
            $response = Http::acceptJson()
                ->asJson()
                ->timeout(30)
                ->post((string) config('services.momo.endpoint'), $payload);
        } catch (\Throwable $exception) {
            Log::warning('MoMo payment request failed.', ['order_id' => $order->id, 'error' => $exception->getMessage()]);

            return response()->json(['message' => 'Không kết nối được MoMo sandbox. Đơn đã được tạo nhưng chưa thanh toán; vui lòng liên hệ cửa hàng.'], 502);
        }

        $data = $response->json();
        if (! $response->successful() || (int) ($data['resultCode'] ?? -1) !== 0 || empty($data['payUrl'])) {
            Log::warning('MoMo rejected payment request.', ['order_id' => $order->id, 'result_code' => $data['resultCode'] ?? null]);

            return response()->json(['message' => $data['message'] ?? 'MoMo không thể tạo giao dịch. Đơn hàng đã được tạo nhưng chưa thanh toán.'], 502);
        }

        return (string) $data['payUrl'];
    }

    public function completeMockMomoPayment(Request $request, Order $order): JsonResponse
    {
        abort_unless(config('services.momo.mode') === 'mock', 404);
        abort_unless($request->user()?->role === 'customer' && $order->user_id === $request->user()->id, 403);
        abort_unless($order->payment_method === 'momo', 422, 'Đơn hàng không dùng MoMo.');

        $validated = $request->validate([
            'result' => ['required', 'in:success,failed'],
        ]);
        if ($validated['result'] === 'success') {
            $this->markOrderPaidAndSendConfirmation($order);
        } elseif ($order->payment_status !== 'paid' && $order->payment_status !== 'failed') {
            $order->forceFill(['payment_status' => 'failed'])->save();
        }

        return response()->json([
            'message' => 'Đã ghi nhận kết quả thanh toán.',
            'data' => $order->fresh(),
        ]);
    }

    private function markOrderPaidAndSendConfirmation(Order $order): void
    {
        $shouldSendConfirmation = DB::transaction(function () use ($order): bool {
            $lockedOrder = Order::query()->lockForUpdate()->findOrFail($order->id);
            if ($lockedOrder->payment_status === 'paid') {
                return false;
            }

            $lockedOrder->forceFill(['payment_status' => 'paid'])->save();

            return true;
        });

        if (! $shouldSendConfirmation) {
            return;
        }

        $orderId = $order->id;
        dispatch(new SendOrderPaymentConfirmation($orderId))->onConnection('deferred');
    }

    public function momoIpn(Request $request): \Illuminate\Http\Response
    {
        $this->applyMomoResult($request->all());

        return response()->noContent();
    }

    public function momoReturn(Request $request): \Illuminate\Http\RedirectResponse
    {
        $valid = $this->applyMomoResult($request->all());
        $status = $valid && (int) $request->input('resultCode') === 0 ? 'success' : 'failed';
        $url = rtrim((string) config('services.momo.frontend_url'), '/') . '/payment-result';

        return redirect()->away($url . '?' . http_build_query([
            'status' => $status,
            'order_id' => (int) preg_replace('/^ORDER_(\d+)_.*$/', '$1', (string) $request->input('orderId')),
        ]));
    }

    private function applyMomoResult(array $data): bool
    {
        $secretKey = (string) config('services.momo.secret_key');
        $accessKey = (string) config('services.momo.access_key');
        $signatureFields = ['accessKey', 'amount', 'extraData', 'message', 'orderId', 'orderInfo', 'orderType', 'partnerCode', 'payType', 'requestId', 'responseTime', 'resultCode', 'transId'];
        $parts = [];
        foreach ($signatureFields as $field) {
            if ($field === 'accessKey') {
                $parts[] = 'accessKey=' . $accessKey;
            } elseif (array_key_exists($field, $data)) {
                $parts[] = $field . '=' . $data[$field];
            }
        }
        $expected = hash_hmac('sha256', implode('&', $parts), $secretKey);
        if ($secretKey === '' || empty($data['signature']) || ! hash_equals($expected, (string) $data['signature'])) {
            Log::warning('Invalid MoMo result signature.');

            return false;
        }

        $orderId = (string) ($data['orderId'] ?? '');
        if (! preg_match('/^ORDER_(\d+)_([a-z0-9]+)$/', $orderId, $matches)) {
            return false;
        }
        $order = Order::query()->withSum('details as total_amount', 'amount')->find((int) $matches[1]);
        $expectedAmount = $order ? (int) round((float) $order->total_amount - (float) $order->discount_amount + (float) $order->shipping_fee) : 0;
        if (! $order || $order->payment_method !== 'momo' || (string) $data['partnerCode'] !== (string) config('services.momo.partner_code') || (int) $data['amount'] !== $expectedAmount) {
            Log::warning('MoMo result did not match an order.', ['order_id' => $order?->id]);

            return false;
        }

        if ((int) ($data['resultCode'] ?? -1) === 0) {
            $this->markOrderPaidAndSendConfirmation($order);
        } elseif ($order->payment_status !== 'paid') {
            $order->forceFill(['payment_status' => 'failed'])->save();
        }

        return true;
    }

    public function index(Request $request): JsonResponse
    {
        $query = Order::query();
        $this->applyFilters($query, $request);

        $orders = $query->withSum('details as total_amount', 'amount')
            ->orderBy('id', 'asc')
            ->paginate(10);
        $orders->getCollection()->each(fn ($order) => $order->setAttribute(
            'grand_total', (float) $order->total_amount - (float) ($order->discount_amount ?? 0) + (float) ($order->shipping_fee ?? 0)
        ));

        return response()->json($orders);
    }

    public function myOrders(Request $request): JsonResponse
    {
        $user = $request->user();
        abort_unless($user && $user->role === 'customer', 403, 'Chỉ khách hàng mới có thể xem đơn hàng của mình.');

        $orders = Order::query()
            ->where('user_id', $user->id)
            ->with(['details.product'])
            ->withSum('details as total_amount', 'amount')
            ->orderByDesc('created_at')
            ->paginate(5);

        $orders->getCollection()->each(fn ($order) => $order->setAttribute(
            'grand_total', (float) $order->total_amount - (float) ($order->discount_amount ?? 0) + (float) ($order->shipping_fee ?? 0)
        ));

        return response()->json($orders);
    }

    public function myOrder(Request $request, int $orderId): JsonResponse
    {
        $user = $request->user();
        abort_unless($user && $user->role === 'customer', 403, 'Chỉ khách hàng mới có thể xem đơn hàng của mình.');

        $order = Order::query()
            ->where('user_id', $user->id)
            ->with('details.product')
            ->findOrFail($orderId);
        $order->setAttribute('total_amount', (float) $order->details->sum('amount'));
        $order->setAttribute('grand_total', (float) $order->total_amount - (float) ($order->discount_amount ?? 0) + (float) ($order->shipping_fee ?? 0));

        return response()->json(['data' => $order]);
    }

    public function trash(Request $request): JsonResponse
    {
        $query = Order::onlyTrashed();
        $this->applyFilters($query, $request);

        $orders = $query->withSum('details as total_amount', 'amount')
            ->orderByDesc('deleted_at')
            ->paginate(10);
        $orders->getCollection()->each(fn ($order) => $order->setAttribute(
            'grand_total', (float) $order->total_amount - (float) ($order->discount_amount ?? 0) + (float) ($order->shipping_fee ?? 0)
        ));

        return response()->json($orders);
    }

    private function applyFilters(Builder $query, Request $request): void
    {
        if ($request->filled('search')) {
            $search = '%' . $request->input('search') . '%';
            $query->where(function (Builder $orders) use ($search) {
                $orders->where('name', 'like', $search)
                    ->orWhere('phone', 'like', $search)
                    ->orWhere('email', 'like', $search)
                    ->orWhere('id', 'like', $search);
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }
    }

    public function show(Order $order): JsonResponse
    {
        $order->load('details.product');
        $order->setAttribute('total_amount', (float) $order->details->sum('amount'));
        $order->setAttribute('grand_total', (float) $order->total_amount - (float) ($order->discount_amount ?? 0) + (float) ($order->shipping_fee ?? 0));

        return response()->json(['data' => $order]);
    }

    public function update(Request $request, Order $order): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['sometimes', 'required', 'integer', 'in:0,1,2,3'],
            'payment_status' => ['sometimes', 'required', 'in:unpaid,pending_confirmation,paid,failed'],
        ]);

        if (! $validated) {
            throw ValidationException::withMessages(['status' => 'Chọn trạng thái đơn hàng hoặc thanh toán cần cập nhật.']);
        }

        $order->fill($validated)->saveOrFail();

        return response()->json([
            'data' => $order->fresh(),
            'message' => 'Đã cập nhật trạng thái đơn hàng.',
        ]);
    }

    public function destroy(Order $order): JsonResponse
    {
        if (!$order->delete()) {
            return response()->json(['message' => 'Không thể chuyển đơn hàng vào thùng rác.'], 500);
        }

        return response()->json(['message' => 'Đã chuyển đơn hàng vào thùng rác.']);
    }

    public function restore(int $orderId): JsonResponse
    {
        $order = Order::onlyTrashed()->findOrFail($orderId);
        $order->restore();

        return response()->json([
            'data' => $order->fresh(),
            'message' => 'Đã khôi phục đơn hàng.',
        ]);
    }

    public function forceDestroy(int $orderId): JsonResponse
    {
        $order = Order::onlyTrashed()->findOrFail($orderId);

        DB::transaction(function () use ($order) {
            $order->details()->delete();
            $order->forceDelete();
        });

        return response()->json(['message' => 'Đã xóa vĩnh viễn đơn hàng.']);
    }
}
