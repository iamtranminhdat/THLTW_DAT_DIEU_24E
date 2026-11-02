<?php

namespace App\Http\Controllers;

use App\Models\Coupon;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class CouponController extends Controller
{
    public function mine(Request $request): JsonResponse
    {
        abort_unless($request->user()?->role === 'customer', 403);

        return response()->json(['data' => Coupon::query()->where('user_id', $request->user()->id)->latest()->get()]);
    }

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Coupon::query()->with('user:id,name,email')->latest()->paginate(15),
            'customers' => User::query()->where('role', 'customer')->where('status', 1)->orderBy('name')->get(['id', 'name', 'email']),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'user_id' => ['required', 'integer', Rule::exists('users', 'id')->where('role', 'customer')],
            'occasion' => ['required', 'string', 'max:120'],
            'discount_percent' => ['nullable', 'integer', Rule::in([5, 10, 15, 30])],
            'expires_at' => ['required', 'date', 'after:now'],
        ]);

        $validated['discount_percent'] = $validated['discount_percent'] ?? [5, 10, 15, 30][random_int(0, 3)];
        do {
            $code = 'VIP' . $validated['discount_percent'] . '-' . Str::upper(Str::random(8));
        } while (Coupon::query()->where('code', $code)->exists());

        $coupon = Coupon::query()->create([...$validated, 'code' => $code]);

        return response()->json(['message' => 'Đã tạo mã khuyến mãi cho khách hàng.', 'data' => $coupon->load('user:id,name,email')], 201);
    }

    public function destroy(Coupon $coupon): JsonResponse
    {
        abort_if($coupon->used_at, 422, 'Mã đã được sử dụng nên không thể xóa.');
        $coupon->delete();

        return response()->json(['message' => 'Đã xóa mã khuyến mãi.']);
    }
}
