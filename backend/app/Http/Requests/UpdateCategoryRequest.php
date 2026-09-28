<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('category')->id;

        return [
            'name'      => [
                'required',
                'string',
                'max:255',
                Rule::unique('category', 'name')->ignore($id)
            ],
            'slug'      => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('category', 'slug')->ignore($id)
            ],
            'parent_id' => ['nullable', 'integer', 'min:0', Rule::notIn([$id])],
            'status'    => 'nullable|in:0,1',
        ];
    }
}
