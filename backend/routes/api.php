<?php

use App\Http\Controllers\BrandController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\AdminUserController;
use App\Http\Controllers\AdminDashboardController;
use App\Http\Controllers\AdminReviewController;
use App\Http\Controllers\BannerController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\CouponController;
use App\Http\Controllers\CustomerProductController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\PasswordResetController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserProfileController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('payments/momo/ipn', [OrderController::class, 'momoIpn']);
Route::get('payments/momo/return', [OrderController::class, 'momoReturn']);

Route::post('auth/register', [AuthController::class, 'register']);
Route::post('auth/login', [AuthController::class, 'login']);
Route::post('auth/admin/login', [AuthController::class, 'adminLogin']);
Route::post('auth/forgot-password', [PasswordResetController::class, 'sendLink'])->middleware('throttle:5,1');
Route::post('auth/reset-password', [PasswordResetController::class, 'reset'])->middleware('throttle:5,1');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::patch('/user/profile', [UserProfileController::class, 'update']);
    Route::get('/user/coupons', [CouponController::class, 'mine']);
    Route::get('/user/orders', [OrderController::class, 'myOrders']);
    Route::get('/user/orders/{orderId}', [OrderController::class, 'myOrder'])->whereNumber('orderId');
    Route::get('/user/favorites', [CustomerProductController::class, 'favorites']);
    Route::get('/user/favorites/ids', [CustomerProductController::class, 'favoriteIds']);
    Route::post('/user/favorites/{productId}', [CustomerProductController::class, 'addFavorite'])->whereNumber('productId');
    Route::delete('/user/favorites/{productId}', [CustomerProductController::class, 'removeFavorite'])->whereNumber('productId');
    Route::post('/user/products/{productId}/review', [CustomerProductController::class, 'saveReview'])->whereNumber('productId');
    Route::get('/user/products/{productId}/review', [CustomerProductController::class, 'myReview'])->whereNumber('productId');
    Route::post('auth/logout', [AuthController::class, 'logout']);
    Route::get('cart', [CartController::class, 'show']);
    Route::put('cart', [CartController::class, 'sync']);
    Route::post('orders', [OrderController::class, 'store']);
    Route::post('payments/momo/mock/{order}/complete', [OrderController::class, 'completeMockMomoPayment']);
});

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin/coupons')->group(function () {
    Route::get('/', [CouponController::class, 'index']);
    Route::post('/', [CouponController::class, 'store']);
    Route::delete('{coupon}', [CouponController::class, 'destroy'])->whereNumber('coupon');
});

Route::get('/ping', function () {
    return response()->json(['message' => 'API đang hoạt động!']);
});

Route::get('home', [HomeController::class, 'index']);
Route::get('banners', [BannerController::class, 'publicIndex']);
Route::get('banners/{banner}', [BannerController::class, 'publicShow'])->whereNumber('banner');
Route::post('contacts', [ContactController::class, 'store']);

Route::get('menu/options', [ProductController::class, 'menuOptions']);
Route::get('menu/products', [ProductController::class, 'menuIndex']);
Route::get('products/{productId}/reviews', [CustomerProductController::class, 'reviews'])->whereNumber('productId');
Route::get('posts', [PostController::class, 'publicIndex']);
Route::get('posts/topics', [PostController::class, 'options']);
Route::get('posts/{slug}', [PostController::class, 'publicShow']);

Route::prefix('admin/users')->group(function () {
    Route::get('/', [AdminUserController::class, 'index']);
    Route::patch('{user}/status', [AdminUserController::class, 'toggleStatus'])->whereNumber('user');
    Route::get('{user}', [AdminUserController::class, 'show'])->whereNumber('user');
});

Route::get('admin/dashboard', [AdminDashboardController::class, 'index']);

Route::middleware('auth:sanctum')->prefix('admin/reviews')->group(function () {
    Route::get('/', [AdminReviewController::class, 'index']);
    Route::get('{review}', [AdminReviewController::class, 'show'])->whereNumber('review');
    Route::patch('{review}/visibility', [AdminReviewController::class, 'toggleVisibility'])->whereNumber('review');
});

Route::prefix('admin/banners')->group(function () {
    Route::get('trashed', [BannerController::class, 'trashed']);
    Route::patch('{id}/restore', [BannerController::class, 'restore'])->whereNumber('id');
    Route::delete('{id}/force', [BannerController::class, 'forceDelete'])->whereNumber('id');
    Route::patch('{banner}/status', [BannerController::class, 'toggleStatus'])->whereNumber('banner');
    Route::get('/', [BannerController::class, 'index']);
    Route::post('/', [BannerController::class, 'store']);
    Route::get('{banner}', [BannerController::class, 'show'])->whereNumber('banner');
    Route::put('{banner}', [BannerController::class, 'update'])->whereNumber('banner');
    Route::post('{banner}', [BannerController::class, 'update'])->whereNumber('banner');
    Route::delete('{banner}', [BannerController::class, 'destroy'])->whereNumber('banner');
});

Route::prefix('admin/posts')->group(function () {
    Route::get('options', [PostController::class, 'options']);
    Route::get('trashed', [PostController::class, 'trashed']);
    Route::patch('{id}/restore', [PostController::class, 'restore'])->whereNumber('id');
    Route::delete('{id}/force', [PostController::class, 'forceDelete'])->whereNumber('id');
    Route::patch('{post}/status', [PostController::class, 'toggleStatus'])->whereNumber('post');
    Route::get('/', [PostController::class, 'index']);
    Route::post('/', [PostController::class, 'store']);
    Route::get('{post}', [PostController::class, 'show'])->whereNumber('post');
    Route::put('{post}', [PostController::class, 'update'])->whereNumber('post');
    Route::post('{post}', [PostController::class, 'update'])->whereNumber('post');
    Route::delete('{post}', [PostController::class, 'destroy'])->whereNumber('post');
});

Route::prefix('admin/contacts')->group(function () {
    Route::get('trashed', [ContactController::class, 'trashed']);
    Route::patch('{id}/restore', [ContactController::class, 'restore'])->whereNumber('id');
    Route::delete('{id}/force', [ContactController::class, 'forceDelete'])->whereNumber('id');
    Route::get('/', [ContactController::class, 'index']);
    Route::get('{contact}', [ContactController::class, 'show'])->whereNumber('contact');
    Route::patch('{contact}/read', [ContactController::class, 'markRead'])->whereNumber('contact');
    Route::delete('{contact}', [ContactController::class, 'destroy'])->whereNumber('contact');
});

Route::prefix('admin/categories')->group(function () {
    Route::get('trashed', [CategoryController::class, 'trashed']);
    Route::patch('{id}/restore', [CategoryController::class, 'restore'])->whereNumber('id');
    Route::delete('{id}/force', [CategoryController::class, 'forceDelete'])->whereNumber('id');
    Route::patch('{category}/status', [CategoryController::class, 'toggleStatus'])->whereNumber('category');
    Route::get('/', [CategoryController::class, 'index']);
    Route::post('/', [CategoryController::class, 'store']);
    Route::get('{category}', [CategoryController::class, 'show'])->whereNumber('category');
    Route::put('{category}', [CategoryController::class, 'update'])->whereNumber('category');
    Route::patch('{category}', [CategoryController::class, 'update'])->whereNumber('category');
    Route::delete('{category}', [CategoryController::class, 'destroy'])->whereNumber('category');
});
Route::prefix('admin/products')->group(function () {
    Route::get('options', [ProductController::class, 'options']);
    Route::get('trashed', [ProductController::class, 'trashed']);
    Route::patch('{id}/restore', [ProductController::class, 'restore'])->whereNumber('id');
    Route::delete('{id}/force', [ProductController::class, 'forceDelete'])->whereNumber('id');
    Route::patch('{product}/status', [ProductController::class, 'toggleStatus'])->whereNumber('product');
    Route::patch('{product}/sale', [ProductController::class, 'toggleSale'])->whereNumber('product');
    Route::get('/', [ProductController::class, 'index']);
    Route::post('/', [ProductController::class, 'store']);
    Route::get('{product}', [ProductController::class, 'show'])->whereNumber('product');
    Route::put('{product}', [ProductController::class, 'update'])->whereNumber('product');
    Route::patch('{product}', [ProductController::class, 'update'])->whereNumber('product');
    Route::delete('{product}', [ProductController::class, 'destroy'])->whereNumber('product');
});
Route::apiResource('category', CategoryController::class);
Route::apiResource('product', ProductController::class);
Route::get('orders/trash', [OrderController::class, 'trash']);
Route::delete('orders/trash/{orderId}', [OrderController::class, 'forceDestroy'])->whereNumber('orderId');
Route::post('orders/{orderId}/restore', [OrderController::class, 'restore'])->whereNumber('orderId');
Route::apiResource('orders', OrderController::class)->only(['index', 'show', 'update', 'destroy']);
Route::get('brands/trash', [BrandController::class, 'trash']);
Route::delete('brands/trash/{brandId}', [BrandController::class, 'forceDestroy'])->whereNumber('brandId');
Route::post('brands/{brandId}/restore', [BrandController::class, 'restore'])->whereNumber('brandId');
Route::apiResource('brands', BrandController::class);
