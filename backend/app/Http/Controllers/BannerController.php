<?php

namespace App\Http\Controllers;

use App\Models\Banner;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class BannerController extends Controller
{
    public function publicIndex(): JsonResponse
    {
        $banners = Banner::query()
            ->where('status', 1)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return response()->json([
            'data' => $banners->map(fn (Banner $banner): array => $this->publicPayload($banner)),
        ]);
    }

    public function publicShow(Banner $banner): JsonResponse
    {
        abort_unless((int) $banner->status === 1, 404);

        return response()->json(['data' => $this->publicPayload($banner)]);
    }

    public function index(Request $request)
    {
        $query = Banner::query();
        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(fn ($q) => $q->where('name', 'like', "%{$search}%")->orWhere('description', 'like', "%{$search}%"));
        }
        if ($request->filled('status')) $query->where('status', $request->integer('status'));
        if ($request->filled('position')) $query->where('position', $request->query('position'));

        return response()->json($query->orderBy('sort_order')->orderByDesc('id')->paginate(min(max($request->integer('per_page', 10), 1), 100)));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('banners', 'name')], 'link' => ['nullable', 'string', 'max:1000'],
            'sort_order' => ['nullable', 'integer', 'min:0'], 'position' => ['required', 'in:slideshow,advertise'],
            'description' => ['nullable', 'string'], 'image' => ['required', 'image', 'max:5120'], 'status' => ['required', 'boolean'],
        ]);
        $data['created_by'] = Auth::id() ?? 1;
        $data['image'] = $this->saveImage($request->file('image'), $data['name']);
        $banner = Banner::create($data);

        return response()->json(['data' => $banner, 'message' => 'Đã thêm banner.'], 201);
    }

    public function show(Banner $banner) { return response()->json(['data' => $banner]); }

    private function publicPayload(Banner $banner): array
    {
        return [
            'id' => $banner->id,
            'name' => $banner->name,
            'title' => $banner->name,
            'image' => $banner->image,
            'description' => $banner->description,
            'link' => $banner->link,
            'position' => $banner->position,
        ];
    }

    public function update(Request $request, Banner $banner)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('banners', 'name')->ignore($banner->id)], 'link' => ['nullable', 'string', 'max:1000'],
            'sort_order' => ['nullable', 'integer', 'min:0'], 'position' => ['required', 'in:slideshow,advertise'],
            'description' => ['nullable', 'string'], 'image' => ['nullable', 'image', 'max:5120'], 'status' => ['required', 'boolean'],
        ]);
        $old = $banner->image;
        if ($request->hasFile('image')) $data['image'] = $this->saveImage($request->file('image'), $data['name']);
        $data['updated_by'] = Auth::id() ?? 1;
        $banner->update($data);
        if (isset($data['image'])) $this->deleteImage($old);

        return response()->json(['data' => $banner->fresh(), 'message' => 'Đã cập nhật banner.']);
    }

    public function toggleStatus(Banner $banner)
    {
        $banner->update(['status' => $banner->status ? 0 : 1, 'updated_by' => Auth::id() ?? 1]);
        return response()->json(['data' => $banner->fresh(), 'message' => 'Đã cập nhật trạng thái banner.']);
    }

    public function destroy(Banner $banner)
    {
        $banner->delete();
        return response()->json(['message' => 'Đã chuyển banner vào thùng rác.']);
    }

    public function trashed(Request $request)
    {
        return response()->json(Banner::onlyTrashed()->orderByDesc('deleted_at')->paginate(min(max($request->integer('per_page', 10), 1), 100)));
    }

    public function restore(int $id)
    {
        $banner = Banner::onlyTrashed()->findOrFail($id);
        $banner->restore();
        return response()->json(['data' => $banner, 'message' => 'Đã khôi phục banner.']);
    }

    public function forceDelete(int $id)
    {
        $banner = Banner::onlyTrashed()->findOrFail($id);
        $this->deleteImage($banner->image);
        $banner->forceDelete();
        return response()->json(['message' => 'Đã xóa vĩnh viễn banner.']);
    }

    private function saveImage(UploadedFile $file, string $name): string
    {
        $directory = public_path('images/banners');
        File::ensureDirectoryExists($directory);
        $filename = Str::slug($name).'-'.time().'.'.$file->extension();
        $file->move($directory, $filename);
        return $filename;
    }

    private function deleteImage(?string $image): void
    {
        if (!$image || basename($image) !== $image) return;
        File::delete(public_path('images/banners/'.$image));
    }
}
