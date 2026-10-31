<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class HomeController extends Controller
{
    public function index(): JsonResponse
    {
        $activeProducts = Product::query()->where('status', 1);

        $newProducts = (clone $activeProducts)
            ->with('category')
            ->withAvg('reviews', 'rating')
            ->withCount('reviews')
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->limit(8)
            ->get();

        $saleProducts = (clone $activeProducts)
            ->with('category')
            ->withAvg('reviews', 'rating')
            ->withCount('reviews')
            ->where('is_sale', true)
            ->whereNotNull('price_sale')
            ->where('price_sale', '>', 0)
            ->whereColumn('price_sale', '<', 'price_buy')
            ->orderByDesc('id')
            ->limit(8)
            ->get();

        $bestSellers = Product::query()
            ->select('products.*')
            ->join('orderdetail', 'orderdetail.product_id', '=', 'products.id')
            ->join('orders', 'orders.id', '=', 'orderdetail.order_id')
            ->where('products.status', 1)
            ->where('orders.status', 3)
            ->whereNull('orders.deleted_at')
            ->groupBy('products.id')
            ->withAvg('reviews', 'rating')
            ->withCount('reviews')
            ->orderByRaw('SUM(orderdetail.qty) DESC')
            ->orderBy('products.id')
            ->with('category')
            ->limit(8)
            ->get();

        return response()->json([
            'new_products' => ProductResource::collection($newProducts)->resolve(),
            'sale_products' => ProductResource::collection($saleProducts)->resolve(),
            'best_sellers' => ProductResource::collection($bestSellers)->resolve(),
        ]);
    }
}
