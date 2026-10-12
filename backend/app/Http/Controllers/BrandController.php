<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\File;
use Illuminate\Validation\Rule;

class BrandController extends Controller
{
    public function index(Request $request)
    {
        $query = Brand::withCount('products');
        $this->applyFilters($query, $request);

        $brands = $query->orderBy('id', 'asc')->paginate(10);
        return response()->json($brands);
    }

    public function trash(Request $request)
    {
        $query = Brand::onlyTrashed()->withCount('products');
        $this->applyFilters($query, $request);

        $brands = $query->orderByDesc('deleted_at')->paginate(10);

        return response()->json($brands);
    }

    private function applyFilters($query, Request $request): void
    {
        if ($request->filled('search')) {
            $search = '%' . $request->input('search') . '%';
            $query->where(function ($brands) use ($search) {
                $brands->where('name', 'like', $search)
                    ->orWhere('slug', 'like', $search);
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }
    }

    public function restore(int $brandId)
    {
        $brand = Brand::onlyTrashed()->findOrFail($brandId);
        $brand->restore();

        return response()->json([
            'data' => $brand->fresh(),
            'message' => 'Đã khôi phục thương hiệu.',
        ]);
    }

    public function forceDestroy(int $brandId)
    {
        $brand = Brand::onlyTrashed()->findOrFail($brandId);

        if ($brand->products()->exists()) {
            return response()->json([
                'message' => 'Không thể xóa thương hiệu vì vẫn còn sản phẩm thuộc thương hiệu này.',
            ], 422);
        }

        $image = $brand->image;

        $brand->forceDelete();

        if ($image) {
            $this->deleteOldBrandImage($image);
        }

        return response()->json([
            'message' => 'Đã xóa vĩnh viễn thương hiệu và hình ảnh.',
        ]);
    }

    public function store(Request $request)
    {
        $this->fillMissingSlug($request);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150', Rule::unique('brands', 'name')],
            'slug' => ['required', 'string', 'max:170', Rule::unique('brands', 'slug')],
            'description' => ['nullable', 'string'],
            'sort_order' => ['nullable', 'integer'],
            'status' => ['nullable', 'boolean'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ], [
            'name.unique' => 'Tên thương hiệu đã tồn tại.',
            'slug.unique' => 'Slug thương hiệu đã tồn tại.',
        ]);

        $imagePath = $this->saveBrandImage($request, $validated['name']);

        if ($imagePath !== null) {
            $validated['image'] = $imagePath;
        } else {
            unset($validated['image']);
        }

        $brand = Brand::create($validated);

        return response()->json([
            'data' => $brand,
            'message' => 'Thêm thương hiệu thành công.',
        ], 201);
    }

    public function show(Brand $brand)
    {
        return response()->json($brand);
    }

    public function update(Request $request, Brand $brand)
    {
        $this->fillMissingSlug($request);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150', Rule::unique('brands', 'name')->ignore($brand->id)],
            'slug' => ['required', 'string', 'max:170', Rule::unique('brands', 'slug')->ignore($brand->id)],
            'description' => ['nullable', 'string'],
            'sort_order' => ['nullable', 'integer'],
            'status' => ['nullable', 'boolean'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ], [
            'name.unique' => 'Tên thương hiệu đã tồn tại.',
            'slug.unique' => 'Slug thương hiệu đã tồn tại.',
        ]);

        $oldImage = $brand->image;

        if ($request->hasFile('image')) {
            $validated['image'] = $this->saveBrandImage(
                $request,
                $validated['name']
            );
        } else {
            // Không chọn ảnh mới thì giữ ảnh cũ.
            unset($validated['image']);
        }

        $brand->update($validated);

        // Chỉ xóa ảnh cũ sau khi cập nhật thành công và khi đã có ảnh mới.
        if (
            $request->hasFile('image') &&
            $oldImage &&
            $oldImage !== $brand->image
        ) {
            $this->deleteOldBrandImage($oldImage);
        }

        return response()->json([
            'data' => $brand->fresh(),
            'message' => 'Cập nhật thương hiệu thành công.',
        ]);
    }

    private function fillMissingSlug(Request $request): void
    {
        if (!trim((string) $request->input('slug'))) {
            $request->merge([
                'slug' => Str::slug((string) $request->input('name')),
            ]);
        }
    }

    private function saveBrandImage(Request $request, string $brandName): ?string
    {
        if (!$request->hasFile('image')) {
            return null;
        }

        $file = $request->file('image');

        $directory = base_path('../frontend/public/images/brands');
        File::ensureDirectoryExists($directory);

        $shortName = Str::limit(Str::slug($brandName), 30, '');
        $shortName = $shortName ?: 'brand';

        // Ví dụ: samsung-a1b2c3.webp
        $filename = $shortName
            . '-'
            . Str::lower(Str::random(6))
            . '.'
            . $file->extension();

        $file->move($directory, $filename);

        // Đây là giá trị lưu vào cột image.
        return $filename;
    }
    private function deleteOldBrandImage(string $image): void
    {
        $path = parse_url($image, PHP_URL_PATH) ?: $image;
        $relativePath = ltrim($path, '/');

        // Chỉ xóa file trong thư mục ảnh thương hiệu.
        if (
            !str_starts_with($relativePath, 'images/brands/') &&
            str_contains($relativePath, '/')
        ) {
            return;
        }

        $filename = basename($relativePath);
        $filePath = base_path('../frontend/public/images/brands/' . $filename);

        if (File::exists($filePath) && File::isFile($filePath)) {
            File::delete($filePath);
        }
    }
    public function destroy(Brand $brand)
    {
        if ($brand->products()->exists()) {
            return response()->json([
                'message' => 'Không thể xóa thương hiệu vì vẫn còn sản phẩm thuộc thương hiệu này.',
            ], 422);
        }

        $brand->delete();
        return response()->json([
            'message' => 'Đã xóa thương hiệu.',
        ]);
    }
}
