<?php

use App\Http\Controllers\BrandController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\AdminUserController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('auth/register', [AuthController::class, 'register']);
Route::post('auth/login', [AuthController::class, 'login']);
Route::post('auth/admin/login', [AuthController::class, 'adminLogin']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::post('auth/logout', [AuthController::class, 'logout']);
    Route::post('orders', [OrderController::class, 'store']);
});

Route::get('/ping', function () {
    return response()->json(['message' => 'API đang hoạt động!']);
});

Route::get('/home', [HomeController::class, 'index']);

Route::get('menu/options', [ProductController::class, 'menuOptions']);
Route::get('menu/products', [ProductController::class, 'menuIndex']);

Route::prefix('admin/users')->group(function () {
    Route::get('/', [AdminUserController::class, 'index']);
    Route::patch('{user}/status', [AdminUserController::class, 'toggleStatus'])->whereNumber('user');
    Route::get('{user}', [AdminUserController::class, 'show'])->whereNumber('user');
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
