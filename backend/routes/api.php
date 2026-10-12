<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\OrderController;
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
Route::get('orders/trash', [OrderController::class, 'trash']);
Route::delete('orders/trash/{orderId}', [OrderController::class, 'forceDestroy'])->whereNumber('orderId');
Route::post('orders/{orderId}/restore', [OrderController::class, 'restore'])->whereNumber('orderId');
Route::apiResource('orders', OrderController::class)->only(['index', 'show', 'update', 'destroy']);
Route::get('brands/trash', [BrandController::class, 'trash']);
Route::delete('brands/trash/{brandId}', [BrandController::class, 'forceDestroy'])->whereNumber('brandId');
Route::post('brands/{brandId}/restore', [BrandController::class, 'restore'])->whereNumber('brandId');
Route::apiResource('brands', BrandController::class);
