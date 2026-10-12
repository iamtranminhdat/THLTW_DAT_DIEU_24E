<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Throwable;

class ProductController extends Controller
{
    public function options()
    {
        return response()->json([
            'categories' => Category::query()->orderBy('sort_order')->orderBy('name')->get(['id', 'name']),
            'brands' => Brand::query()->orderBy('sort_order')->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function index(Request $request)
    {
        $perPage = min(max($request->integer('per_page', 10), 1), 100);
        $query = Product::with(['category', 'brand']);

        if ($keyword = trim((string) $request->query('keyword', ''))) {
            $query->where(fn ($q) => $q
                ->where('name', 'like', "%{$keyword}%")
                ->orWhere('slug', 'like', "%{$keyword}%"));
        }

        if ($request->filled('status')) {
            $query->where('status', $request->integer('status'));
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->integer('category_id'));
        }

        if ($request->filled('brand_id')) {
            $query->where('brand_id', $request->integer('brand_id'));
        }

        return ProductResource::collection(
            $query->orderByDesc('id')->paginate($perPage)
        );
    }

    public function store(StoreProductRequest $request)
    {
        $data = $request->validated();
        $data['slug'] = $data['slug'] ?? Str::slug($data['name']);
        $data['status'] = $data['status'] ?? 1;
        $data['created_by'] = Auth::id() ?? 1;
        unset($data['image']);
        $savedImage = null;

        try {
            $product = DB::transaction(function () use ($request, $data, &$savedImage) {
                if ($request->hasFile('image')) {
                    $savedImage = $this->saveImage($request->file('image'), $data['slug']);
                    $data['image'] = $savedImage;
                }

                return Product::create($data)->load(['category', 'brand']);
            });
        } catch (Throwable $error) {
            // Nếu insert/commit thất bại thì không để lại file ảnh mồ côi.
            if ($savedImage) {
                $this->deleteImage($savedImage);
            }

            throw $error;
        }

        return (new ProductResource($product))->response()->setStatusCode(201);
    }

    public function show(Product $product)
    {
        return new ProductResource($product->load(['category', 'brand']));
    }

    public function update(UpdateProductRequest $request, Product $product)
    {
        $data = $request->validated();
        $data['updated_by'] = Auth::id() ?? 1;
        if (! $data['is_sale'] && $product->is_sale) {
            $data['price_sale'] = null;
        }
        unset($data['image']);
        $oldImage = null;

        if ($request->hasFile('image')) {
            $oldImage = $product->image;
            $data['image'] = $this->saveImage(
                $request->file('image'),
                $data['slug'] ?? $product->slug
            );
        }

        $product->update($data);
        if ($oldImage && $product->image !== $oldImage) {
            $this->deleteImage($oldImage);
        }
        $product->load(['category', 'brand']);

        return new ProductResource($product);
    }

    public function toggleStatus(Product $product)
    {
        $product->update([
            'status' => $product->status ? 0 : 1,
            'updated_by' => Auth::id() ?? 1,
        ]);
        $product->load(['category', 'brand']);

        return new ProductResource($product);
    }

    public function toggleSale(Product $product)
    {
        $isSale = ! $product->is_sale;

        if ($isSale && (! $product->price_sale || $product->price_sale >= $product->price_buy)) {
            return response()->json([
                'message' => 'Không thể bật sale. Hãy sửa giá sale nhỏ hơn giá bán trước.',
                'errors' => ['price_sale' => ['Giá sale phải nhỏ hơn giá bán.']],
            ], 422);
        }

        $product->update([
            'is_sale' => $isSale,
            'updated_by' => Auth::id() ?? 1,
        ]);
        $product->load(['category', 'brand']);

        return new ProductResource($product);
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return response()->json(['message' => 'Đã chuyển món ăn vào thùng rác']);
    }

    public function trashed(Request $request)
    {
        $perPage = min(max($request->integer('per_page', 10), 1), 100);

        return ProductResource::collection(
            Product::onlyTrashed()
                ->with(['category', 'brand'])
                ->orderByDesc('deleted_at')
                ->paginate($perPage)
        );
    }

    public function restore(int $id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);
        $product->restore();
        $product->load(['category', 'brand']);

        return new ProductResource($product);
    }

    public function forceDelete(int $id)
    {
        $product = Product::onlyTrashed()->findOrFail($id);
        $this->deleteImage($product->image);
        $product->forceDelete();

        return response()->json(['message' => 'Đã xóa vĩnh viễn món ăn']);
    }

    private function saveImage(UploadedFile $file, string $slug): string
    {
        $directory = public_path('brand');
        File::ensureDirectoryExists($directory);
        $name = Str::slug($slug).'-'.time().'.'.$file->extension();
        $file->move($directory, $name);

        return $name;
    }

    private function deleteImage(?string $image): void
    {
        if (! $image || basename($image) !== $image) {
            return;
        }

        File::delete(public_path('brand/'.$image));
        // Dọn được cả ảnh cũ đã lưu trước khi chuyển sang thư mục public/brand.
        File::delete(public_path('images/product/'.$image));
    }
}
