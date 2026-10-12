<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'        => 'required|string|max:255|unique:categories,name',
            'slug'        => 'nullable|string|max:255|unique:categories,slug',
            'parent_id'   => 'nullable|integer|min:0',
            'sort_order'  => 'nullable|integer|min:0',
            'description' => 'nullable|string',
            'status'      => 'nullable|in:0,1',
            'image'       => 'nullable|image|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Tên danh mục không được để trống',
            'name.unique'   => 'Tên danh mục đã tồn tại',
            'slug.unique'   => 'Đường dẫn đã tồn tại',
            'image.image'   => 'File tải lên phải là ảnh',
            'image.max'     => 'Ảnh tối đa 2MB',
        ];
    }
}
