<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class RegisterRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; 
    }

    public function rules(): array
    {
        return [
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'email', 'max:255', 'unique:users,email', Rule::notIn([config('admin.email')])],
            'phone'    => ['required', 'string', 'regex:/^(0|\+84)\d{9}$/', 'unique:users,phone'],
            'username' => ['required', 'string', 'min:4', 'max:50', 'alpha_dash', 'unique:users,username'],
            'password' => ['required', 'string', 'min:6', 'confirmed'],
            'address'  => ['nullable', 'string', 'max:255'],
        ];
    }

    public function messages(): array
    {
        return [
            'email.unique'    => 'Email đã được sử dụng',
            'email.not_in'    => 'Email này dành riêng cho tài khoản quản trị.',
            'phone.unique'    => 'Số điện thoại đã được sử dụng',
            'phone.regex'     => 'Số điện thoại không hợp lệ',
            'username.unique' => 'Tên đăng nhập đã tồn tại',
            'password.confirmed' => 'Mật khẩu xác nhận không khớp',
        ];
    }
}
