<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    // GET /api/admin/categories
    public function index(Request $request)
    {
        $perPage = min($request->integer('per_page', 10), 100);

        $query = Category::withCount('products')->with('parent');

        if ($keyword = trim((string) $request->query('keyword', ''))) {
            $query->where(function ($q) use ($keyword) {
                $q->where('name', 'like', "%{$keyword}%")
                    ->orWhere('slug', 'like', "%{$keyword}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->integer('status'));
        }

        $categories = $query->orderBy('sort_order')->orderBy('id')->paginate($perPage);

        return CategoryResource::collection($categories);
    }

    // POST /api/admin/categories
    public function store(StoreCategoryRequest $request)
    {
        $data = $request->validated();

        $data['slug'] = $data['slug'] ?? Str::slug($data['name']);
        $data['parent_id'] = $data['parent_id'] ?? 0;
        $data['sort_order'] = $data['sort_order'] ?? 0;
        $data['status'] = $data['status'] ?? 1;
        $data['created_by'] = Auth::id() ?? 1; // chưa có đăng nhập admin thì tạm là 1

        unset($data['image']);
        if ($request->hasFile('image')) {
            $data['image'] = $this->saveImage($request->file('image'), $data['slug']);
        }

        $category = Category::create($data);

        return (new CategoryResource($category))
            ->response()
            ->setStatusCode(201);
    }

    // GET /api/admin/categories/{category}
    public function show(Category $category)
    {
        $category->loadCount('products')->load('parent');

        return new CategoryResource($category);
    }

    // PUT /api/admin/categories/{category}  (frontend gửi POST + _method=PUT)
    public function update(UpdateCategoryRequest $request, Category $category)
    {
        $data = $request->validated();

        if (array_key_exists('parent_id', $data)) {
            $data['parent_id'] = $data['parent_id'] ?? 0;
        }

        $data['updated_by'] = Auth::id() ?? 1;
        unset($data['image']);
        $oldImage = $category->image;
        $newImage = null;

        if ($request->hasFile('image')) {
            $newImage = $this->saveImage(
                $request->file('image'),
                $data['slug'] ?? $category->slug
            );
            $data['image'] = $newImage;
        }

        try {
            if (! $category->update($data)) {
                throw new \RuntimeException('Không thể cập nhật danh mục.');
            }
        } catch (\Throwable $exception) {
            if ($newImage) {
                $this->deleteImage($newImage);
            }
            throw $exception;
        }

        if ($newImage && $oldImage !== $newImage) {
            $this->deleteImage($oldImage);
        }

        $category->loadCount('products');

        return new CategoryResource($category);
    }

    // PATCH /api/admin/categories/{category}/status
    public function toggleStatus(Category $category)
    {
        $category->update([
            'status' => $category->status ? 0 : 1,
            'updated_by' => Auth::id() ?? 1,
        ]);
        $category->loadCount('products');

        return new CategoryResource($category);
    }

    // DELETE /api/admin/categories/{category}  -> xóa mềm
    public function destroy(Category $category)
    {
        if ($category->children()->exists()) {
            return response()->json([
                'message' => 'Danh mục còn danh mục con, hãy chuyển hoặc xóa danh mục con trước.',
            ], 409);
        }

        if ($category->products()->exists()) {
            return response()->json([
                'message' => 'Danh mục còn món ăn, hãy chuyển món sang danh mục khác trước khi xóa.',
            ], 409);
        }

        $category->delete();

        return response()->json(['message' => 'Đã chuyển danh mục vào thùng rác']);
    }

    // GET /api/admin/categories/trashed
    public function trashed(Request $request)
    {
        $perPage = min($request->integer('per_page', 10), 100);

        $categories = Category::onlyTrashed()
            ->withCount('products')
            ->orderByDesc('deleted_at')
            ->paginate($perPage);

        return CategoryResource::collection($categories);
    }

    // PATCH /api/admin/categories/{id}/restore
    public function restore($id)
    {
        $category = Category::onlyTrashed()->findOrFail($id);
        $category->restore();
        $category->loadCount('products');

        return new CategoryResource($category);
    }

    // DELETE /api/admin/categories/{id}/force
    public function forceDelete($id)
    {
        $category = Category::onlyTrashed()->findOrFail($id);

        if ($category->children()->withTrashed()->exists()) {
            return response()->json([
                'message' => 'Không thể xóa vĩnh viễn danh mục khi vẫn còn danh mục con.',
            ], 409);
        }

        if ($category->products()->withTrashed()->exists()) {
            return response()->json([
                'message' => 'Không thể xóa vĩnh viễn danh mục khi vẫn còn món ăn liên kết.',
            ], 409);
        }

        $this->deleteImage($category->image);
        $category->forceDelete();

        return response()->json(['message' => 'Đã xóa vĩnh viễn danh mục']);
    }

    // ---------- Hàm phụ ----------

    private function saveImage(UploadedFile $file, string $slug): string
    {
        $name = Str::slug($slug).'-'.time().'.'.$file->extension();
        $file->move(public_path('images/category'), $name);

        return $name;
    }

    private function deleteImage(?string $image): void
    {
        if (! $image) {
            return;
        }

        $imagePath = parse_url($image, PHP_URL_PATH) ?: $image;
        $fileName = basename(str_replace('\\', '/', $imagePath));

        if (! preg_match('/^[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp|gif)$/i', $fileName)) {
            return;
        }

        $imageHost = parse_url($image, PHP_URL_HOST);
        if ($imageHost && $imageHost !== request()->getHost()) {
            return;
        }

        File::delete(public_path('images/category/'.$fileName));
    }
}
