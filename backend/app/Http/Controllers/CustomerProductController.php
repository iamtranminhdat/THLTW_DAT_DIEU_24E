<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Models\ProductReview;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CustomerProductController extends Controller
{
    public function favorites(Request $request)
    {
        $user = $request->user();
        abort_unless($user && $user->role === 'customer', 403, 'Chỉ khách hàng mới có thể xem món yêu thích.');

        $products = Product::query()
            ->where('products.status', 1)
            ->with(['category', 'brand'])
            ->join('favorites', 'products.id', '=', 'favorites.product_id')
            ->where('favorites.user_id', $user->id)
            ->select('products.*')
            ->orderByDesc('favorites.created_at')
            ->get();

        return ProductResource::collection($products);
    }

    public function favoriteIds(Request $request): JsonResponse
    {
        $user = $request->user();
        abort_unless($user && $user->role === 'customer', 403, 'Chỉ khách hàng mới có thể xem món yêu thích.');

        return response()->json(['ids' => DB::table('favorites')->where('user_id', $user->id)->pluck('product_id')]);
    }

    public function addFavorite(Request $request, int $productId): JsonResponse
    {
        $user = $request->user();
        abort_unless($user && $user->role === 'customer', 403, 'Chỉ khách hàng mới có thể lưu món yêu thích.');
        Product::query()->where('status', 1)->findOrFail($productId);

        DB::table('favorites')->updateOrInsert(
            ['user_id' => $user->id, 'product_id' => $productId],
            ['created_at' => now(), 'updated_at' => now()]
        );

        return response()->json(['message' => 'Đã thêm vào món yêu thích.', 'is_favorite' => true]);
    }

    public function removeFavorite(Request $request, int $productId): JsonResponse
    {
        $user = $request->user();
        abort_unless($user && $user->role === 'customer', 403, 'Chỉ khách hàng mới có thể sửa món yêu thích.');

        DB::table('favorites')->where('user_id', $user->id)->where('product_id', $productId)->delete();

        return response()->json(['message' => 'Đã xóa khỏi món yêu thích.', 'is_favorite' => false]);
    }

    public function reviews(int $productId): JsonResponse
    {
        Product::query()->where('status', 1)->findOrFail($productId);
        $reviews = ProductReview::query()
            ->where('product_id', $productId)
            ->where('is_visible', true)
            ->with('user:id,name')
            ->latest()
            ->get(['id', 'user_id', 'rating', 'comment', 'created_at']);
        return response()->json([
            'average_rating' => round((float) $reviews->avg('rating'), 1),
            'review_count' => $reviews->count(),
            'reviews' => $reviews->map(fn (ProductReview $review) => [
                'id' => $review->id,
                'rating' => $review->rating,
                'comment' => $review->comment,
                'created_at' => $review->created_at,
                'user' => ['name' => $review->user?->name],
            ]),
        ]);
    }

    public function myReview(Request $request, int $productId): JsonResponse
    {
        $user = $request->user();
        abort_unless($user && $user->role === 'customer', 403, 'Chỉ khách hàng mới có thể xem đánh giá của mình.');
        Product::query()->where('status', 1)->findOrFail($productId);

        $review = ProductReview::query()
            ->where('user_id', $user->id)
            ->where('product_id', $productId)
            ->first(['rating', 'comment']);

        return response()->json(['review' => $review]);
    }

    public function saveReview(Request $request, int $productId): JsonResponse
    {
        $user = $request->user();
        abort_unless($user && $user->role === 'customer', 403, 'Chỉ khách hàng mới có thể đánh giá món ăn.');
        Product::query()->where('status', 1)->findOrFail($productId);

        $validated = $request->validate([
            'rating' => ['required', 'integer', 'between:1,5'],
            'comment' => ['required', 'string', 'min:3', 'max:2000'],
        ]);

        $review = ProductReview::query()->updateOrCreate(
            ['user_id' => $user->id, 'product_id' => $productId],
            [...$validated, 'is_visible' => true]
        );
        $review->load('user:id,name');

        return response()->json(['message' => 'Đã lưu đánh giá của bạn.', 'review' => $review]);
    }
}
