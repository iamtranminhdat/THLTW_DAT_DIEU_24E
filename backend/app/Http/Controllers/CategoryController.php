<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = Category::with('parent')->orderBy('sort_order')->paginate(10);

        return CategoryResource::collection($categories);
    }

    public function store(StoreCategoryRequest $request)
    {
        $data = $request->validated();
        $data['slug']        = $data['slug'] ?? Str::slug($data['name']);
        $data['parent_id']   = $data['parent_id'] ?? 0;
        $data['sort_order']  = $data['sort_order'] ?? 0;
        $data['description'] = $data['description'] ?? '';
        $data['status']      = $data['status'] ?? 1;
        $data['created_by']  = 1;

        $category = Category::create($data);

        return (new CategoryResource($category))->response()->setStatusCode(201);
    }

    public function show(Category $category)
    {
        return new CategoryResource($category->load('parent'));
    }

    public function update(UpdateCategoryRequest $request, Category $category)
    {
        $data = $request->validated();
        $data['updated_by'] = 1;

        $category->update($data);

        return new CategoryResource($category->load('parent'));
    }

    public function destroy(Category $category)
    {
        $category->delete();

        return response()->json(['message' => 'Đã xóa danh mục']);
    }
}
