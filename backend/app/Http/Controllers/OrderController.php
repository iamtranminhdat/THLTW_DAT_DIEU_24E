<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderDetail;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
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
            $order = Order::create([
                'user_id' => $user->id,
                'name' => $validated['name'],
                'phone' => $validated['phone'],
                'email' => $validated['email'],
                'address' => $validated['address'],
                'note' => $validated['note'] ?? null,
                'payment_method' => $paymentMethod,
                'payment_status' => $paymentMethod === 'cod' ? 'unpaid' : 'pending_confirmation',
                'shipping_fee' => 15000,
                'status' => 1,
            ]);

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

                $product->decrement('qty', $qty);
            }

            Cart::query()->where('user_id', $user->id)->first()?->items()->delete();

            return $order->load('details.product');
        });

        return response()->json([
            'message' => 'Đặt hàng thành công. Cửa hàng sẽ liên hệ để xác nhận đơn.',
            'data' => $order,
        ], 201);
    }

    public function index(Request $request): JsonResponse
    {
        $query = Order::query();
        $this->applyFilters($query, $request);

        $orders = $query->withSum('details as total_amount', 'amount')
            ->orderBy('id', 'asc')
            ->paginate(10);
        $orders->getCollection()->each(fn ($order) => $order->setAttribute(
            'grand_total', (float) $order->total_amount + (float) ($order->shipping_fee ?? 0)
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
            'grand_total', (float) $order->total_amount + (float) ($order->shipping_fee ?? 0)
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
        $order->setAttribute('grand_total', (float) $order->total_amount + (float) ($order->shipping_fee ?? 0));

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
            'grand_total', (float) $order->total_amount + (float) ($order->shipping_fee ?? 0)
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
        $order->setAttribute('grand_total', (float) $order->total_amount + (float) ($order->shipping_fee ?? 0));

        return response()->json(['data' => $order]);
    }

    public function update(Request $request, Order $order): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['sometimes', 'required', 'integer', 'in:0,1,2,3'],
            'payment_status' => ['sometimes', 'required', 'in:unpaid,pending_confirmation,paid'],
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
