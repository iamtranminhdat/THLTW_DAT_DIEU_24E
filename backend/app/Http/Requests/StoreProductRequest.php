<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'brand_id' => ['required', 'integer', 'exists:brands,id'],
            'name' => ['required', 'string', 'max:1000', 'unique:products,name'],
            'slug' => ['nullable', 'string', 'max:1000', 'unique:products,slug'],
            'price_buy' => ['required', 'numeric', 'min:0'],
            'is_sale' => ['required', 'boolean'],
            'price_sale' => [
                'nullable',
                Rule::requiredIf($this->boolean('is_sale')),
                'numeric',
                'min:0',
                Rule::when($this->boolean('is_sale'), 'lt:price_buy'),
            ],
            'image' => ['required', 'image', 'max:2048'],
            'qty' => ['required', 'integer', 'min:0'],
            'detail' => ['required', 'string'],
            'description' => ['nullable', 'string'],
            'status' => ['nullable', 'in:0,1'],
        ];
    }

    public function messages(): array
    {
        return [
            'category_id.required' => 'Vui lòng chọn danh mục.',
            'category_id.exists' => 'Danh mục không tồn tại.',
            'brand_id.required' => 'Vui lòng chọn bếp nấu.',
            'brand_id.exists' => 'Bếp nấu không tồn tại.',
            'name.required' => 'Vui lòng nhập tên món ăn.',
            'name.unique' => 'Tên món ăn đã tồn tại.',
            'slug.unique' => 'Đường dẫn đã tồn tại.',
            'price_buy.required' => 'Vui lòng nhập giá bán.',
            'price_sale.required' => 'Vui lòng nhập giá sale khi bật giảm giá.',
            'price_sale.lt' => 'Giá sale phải nhỏ hơn giá bán.',
            'image.required' => 'Vui lòng chọn ảnh món ăn.',
            'image.image' => 'File tải lên phải là ảnh.',
            'image.max' => 'Ảnh tối đa 2MB.',
            'qty.required' => 'Vui lòng nhập số lượng trong kho.',
            'detail.required' => 'Vui lòng nhập chi tiết món ăn.',
        ];
    }
}
