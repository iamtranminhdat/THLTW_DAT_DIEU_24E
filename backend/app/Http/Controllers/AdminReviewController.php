<?php

namespace App\Http\Controllers;

use App\Models\ProductReview;
use Illuminate\Http\Request;

class AdminReviewController extends Controller
{
    public function index(Request $request)
    {
        $this->authorizeAdmin($request);

        $query = ProductReview::query()->with(['user:id,name,email', 'product:id,name']);

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(fn ($reviews) => $reviews
                ->where('comment', 'like', "%{$search}%")
                ->orWhereHas('user', fn ($users) => $users
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%"))
                ->orWhereHas('product', fn ($products) => $products->where('name', 'like', "%{$search}%")));
        }

        if ($request->query('visibility') === 'visible') {
            $query->where('is_visible', true);
        } elseif ($request->query('visibility') === 'hidden') {
            $query->where('is_visible', false);
        }

        return response()->json($query->orderByDesc('created_at')
            ->orderByDesc('id')
            ->paginate(min(max($request->integer('per_page', 10), 1), 100)));
    }

    public function show(Request $request, ProductReview $review)
    {
        $this->authorizeAdmin($request);

        return response()->json(['data' => $review->load(['user:id,name,email,phone', 'product:id,name,slug'])]);
    }

    public function toggleVisibility(Request $request, ProductReview $review)
    {
        $this->authorizeAdmin($request);

        $review->is_visible = !$review->is_visible;
        $review->saveOrFail();

        return response()->json([
            'data' => $review->fresh()->load(['user:id,name,email', 'product:id,name']),
            'message' => $review->is_visible ? 'Đã hiện đánh giá.' : 'Đã ẩn đánh giá.',
        ]);
    }

    private function authorizeAdmin(Request $request): void
    {
        abort_unless($request->user()?->role === 'admin', 403, 'Bạn không có quyền quản lý đánh giá.');
    }
}
