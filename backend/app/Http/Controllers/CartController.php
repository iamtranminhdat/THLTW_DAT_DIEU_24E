<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CartController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        abort_unless($request->user()->role === 'customer', 403, 'Chỉ tài khoản khách hàng mới có giỏ hàng.');
        $cart = Cart::query()->firstOrCreate(['user_id' => $request->user()->id]);
        $cart->load(['items.product.category', 'items.product.brand']);

        return response()->json(['data' => $this->formatItems($cart)]);
    }

    public function sync(Request $request): JsonResponse
    {
        abort_unless($request->user()->role === 'customer', 403, 'Chỉ tài khoản khách hàng mới có giỏ hàng.');
        $validated = $request->validate([
            'items' => ['required', 'array', 'max:50'],
            'items.*.product_id' => ['required', 'integer', 'distinct', 'exists:products,id'],
            'items.*.qty' => ['required', 'integer', 'min:1', 'max:100'],
        ]);

        $items = DB::transaction(function () use ($request, $validated) {
            $cart = Cart::query()->firstOrCreate(['user_id' => $request->user()->id]);
            $cart->items()->delete();

            foreach ($validated['items'] as $item) {
                $cart->items()->create([
                    'product_id' => $item['product_id'],
                    'qty' => $item['qty'],
                ]);
            }

            return $cart->load(['items.product.category', 'items.product.brand']);
        });

        return response()->json(['data' => $this->formatItems($items)]);
    }

    private function formatItems(Cart $cart): array
    {
        return $cart->items
            ->filter(fn ($item) => $item->product !== null)
            ->map(fn ($item) => [
                'qty' => $item->qty,
                'product' => $item->product,
            ])
            ->values()
            ->all();
    }
}
