<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class UserProfileController extends Controller
{
    public function update(Request $request): JsonResponse
    {
        $user = $request->user();
        abort_unless($user->role === 'customer', 403, 'Chỉ khách hàng mới có thể cập nhật hồ sơ này.');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'phone' => ['required', 'string', 'regex:/^(0|\+84)\d{9}$/', Rule::unique('users', 'phone')->ignore($user->id)],
            'address' => ['nullable', 'string', 'max:255'],
            'current_password' => ['required_with:password', 'current_password:sanctum'],
            'password' => ['nullable', 'string', 'min:6', 'confirmed'],
        ], [
            'phone.regex' => 'Số điện thoại không hợp lệ.',
            'current_password.current_password' => 'Mật khẩu hiện tại không chính xác.',
            'password.confirmed' => 'Mật khẩu xác nhận không khớp.',
        ]);

        unset($validated['current_password']);
        if (empty($validated['password'])) {
            unset($validated['password']);
        }

        $user->fill($validated)->save();

        return response()->json([
            'message' => 'Cập nhật hồ sơ thành công.',
            'user' => $user->fresh(),
        ]);
    }
}
