<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\BrandController;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Controllers\AuthController;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/ping', function () {
    return response()->json(['message' => 'API đang hoạt động!']);
});


Route::apiResource('category', CategoryController::class);
Route::apiResource('product', ProductController::class);
Route::apiResource('brand', BrandController::class);

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

Route::prefix('admin')->group(function () {
    // Khai báo các route tĩnh trước apiResource để "trashed" không bị hiểu là {category}.
    Route::get('categories/trashed', [CategoryController::class, 'trashed']);
    Route::patch('categories/{id}/restore', [CategoryController::class, 'restore']);
    Route::delete('categories/{id}/force', [CategoryController::class, 'forceDelete']);
    Route::patch('categories/{category}/status', [CategoryController::class, 'toggleStatus']);
    Route::apiResource('categories', CategoryController::class);

    Route::get('products/options', [ProductController::class, 'options']);
    Route::get('products/trashed', [ProductController::class, 'trashed']);
    Route::patch('products/{id}/restore', [ProductController::class, 'restore']);
    Route::delete('products/{id}/force', [ProductController::class, 'forceDelete']);
    Route::patch('products/{product}/status', [ProductController::class, 'toggleStatus']);
    Route::apiResource('products', ProductController::class);
});
