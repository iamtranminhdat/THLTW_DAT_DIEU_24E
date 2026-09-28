<?php

namespace App\Http\Request;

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
        $id = $this->route('product')->id;

        return [
            'category_id' => 'required|integer|exists:category,id',
            'brand_id'    => 'nullable|integer|exists:brand,id',
            'name'        => [
                'required',
                'string',
                'max:255',
                Rule::unique('product', 'name')->ignore($id)
            ],
            'slug'        => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('product', 'slug')->ignore($id)
            ],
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