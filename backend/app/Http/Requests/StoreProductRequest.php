<?php
namespace App\Http\Request;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'category_id' => 'required|integer|exists:category,id',
            'brand_id'    => 'nullable|integer|exists:brand,id',
            'name'        => 'required|string|max:255|unique:product,name',
            'slug'        => 'nullable|string|max:255|unique:product,slug',
            'price_buy'   => 'required|numeric|min:0',
            'price_sale'  => 'nullable|numeric|min:0',
            'image'       => 'nullable|image|max:2048',
            'qty'         => 'required|integer|min:0',
            'detail'      => 'nullable|string',
            'description' => 'nullable|string',
            'status'      => 'nullable|in:0,1',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Tên sản phẩm không được để trống',
            'name.unique'   => 'Tên sản phẩm đã tồn tại',
        ];
    }
}