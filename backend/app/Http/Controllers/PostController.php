<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\Topic;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class PostController extends Controller
{
    public function publicIndex(Request $request)
    {
        $query = Post::with('topic')->where('status', 1);
        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(fn ($q) => $q->where('title', 'like', "%{$search}%")
                ->orWhere('description', 'like', "%{$search}%"));
        }
        if ($request->filled('topic_id')) {
            $query->where('topic_id', $request->integer('topic_id'));
        }

        return response()->json($query->orderByDesc('created_at')->paginate(min(max($request->integer('per_page', 12), 1), 48)));
    }

    public function publicShow(string $slug)
    {
        $post = Post::with('topic')->where('status', 1)->where('slug', $slug)->firstOrFail();
        return response()->json(['data' => $post]);
    }

    public function options()
    {
        return response()->json(['topics' => Topic::where('status', 1)->orderBy('sort_order')->orderBy('name')->get(['id', 'name'])]);
    }

    public function index(Request $request)
    {
        $query = Post::with('topic');
        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(fn ($q) => $q->where('title', 'like', "%{$search}%")
                ->orWhere('slug', 'like', "%{$search}%")
                ->orWhereHas('topic', fn ($topic) => $topic->where('name', 'like', "%{$search}%")));
        }
        if ($request->filled('status')) $query->where('status', $request->integer('status'));
        if ($request->filled('post_type')) $query->where('post_type', $request->query('post_type'));

        return response()->json($query->orderByDesc('id')->paginate(min(max($request->integer('per_page', 10), 1), 100)));
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->rules());
        $data['slug'] = $data['slug'] ?: Str::slug($data['title']);
        $data['created_by'] = Auth::id() ?? 1;
        if ($request->hasFile('image')) $data['image'] = $this->saveImage($request->file('image'), $data['slug']);
        $post = Post::create($data)->load('topic');
        return response()->json(['data' => $post, 'message' => 'Đã thêm bài viết.'], 201);
    }

    public function show(Post $post)
    {
        return response()->json(['data' => $post->load('topic')]);
    }

    public function update(Request $request, Post $post)
    {
        $data = $request->validate($this->rules($post));
        $data['slug'] = $data['slug'] ?: Str::slug($data['title']);
        $oldImage = $post->image;
        if ($request->hasFile('image')) $data['image'] = $this->saveImage($request->file('image'), $data['slug']);
        $data['updated_by'] = Auth::id() ?? 1;
        $post->update($data);
        if (isset($data['image'])) $this->deleteImage($oldImage);
        return response()->json(['data' => $post->fresh('topic'), 'message' => 'Đã cập nhật bài viết.']);
    }

    public function toggleStatus(Post $post)
    {
        $post->update(['status' => $post->status ? 0 : 1, 'updated_by' => Auth::id() ?? 1]);
        return response()->json(['data' => $post->fresh('topic'), 'message' => 'Đã cập nhật trạng thái bài viết.']);
    }

    public function destroy(Post $post)
    {
        $post->delete();
        return response()->json(['message' => 'Đã chuyển bài viết vào thùng rác.']);
    }

    public function trashed(Request $request)
    {
        return response()->json(Post::onlyTrashed()->with('topic')->orderByDesc('deleted_at')->paginate(min(max($request->integer('per_page', 10), 1), 100)));
    }

    public function restore(int $id)
    {
        $post = Post::onlyTrashed()->findOrFail($id);
        $post->restore();
        return response()->json(['data' => $post->load('topic'), 'message' => 'Đã khôi phục bài viết.']);
    }

    public function forceDelete(int $id)
    {
        $post = Post::onlyTrashed()->findOrFail($id);
        $this->deleteImage($post->image);
        $post->forceDelete();
        return response()->json(['message' => 'Đã xóa vĩnh viễn bài viết.']);
    }

    private function rules(?Post $post = null): array
    {
        return [
            'title' => ['required', 'string', 'max:255', Rule::unique('posts', 'title')->ignore($post?->id)],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('posts', 'slug')->ignore($post?->id)],
            'topic_id' => ['nullable', 'integer', 'exists:topics,id'],
            'post_type' => ['required', Rule::in(['post', 'page'])],
            'detail' => ['required', 'string'], 'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'max:5120'],
            'status' => ['required', 'boolean'],
        ];
    }

    private function saveImage(UploadedFile $file, string $slug): string
    {
        $directory = public_path('images/posts');
        File::ensureDirectoryExists($directory);
        $filename = Str::slug($slug).'-'.time().'.'.$file->extension();
        $file->move($directory, $filename);
        return $filename;
    }

    private function deleteImage(?string $image): void
    {
        if (!$image || basename($image) !== $image) return;
        File::delete(public_path('images/posts/'.$image));
    }
}
