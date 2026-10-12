<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $product = $this->route('product');
        $id = is_object($product) ? $product->id : $product;

        return [
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'brand_id' => ['required', 'integer', 'exists:brands,id'],
            'name' => [
                'required', 'string', 'max:1000',
                Rule::unique('products', 'name')->ignore($id),
            ],
            'slug' => [
                'nullable', 'string', 'max:1000',
                Rule::unique('products', 'slug')->ignore($id),
            ],
            'price_buy' => ['required', 'numeric', 'min:0'],
            'price_sale' => ['required', 'numeric', 'gt:price_buy'],
            'image' => ['nullable', 'image', 'max:2048'],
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
            'price_buy.required' => 'Vui lòng nhập giá vốn.',
            'price_sale.required' => 'Vui lòng nhập giá sale.',
            'price_sale.gt' => 'Giá sale phải lớn hơn giá vốn.',
            'image.image' => 'File tải lên phải là ảnh.',
            'image.max' => 'Ảnh tối đa 2MB.',
            'qty.required' => 'Vui lòng nhập số lượng trong kho.',
            'detail.required' => 'Vui lòng nhập chi tiết món ăn.',
        ];
    }
}
