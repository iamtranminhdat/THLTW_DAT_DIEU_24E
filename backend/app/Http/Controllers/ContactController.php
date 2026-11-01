<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['required', 'string', 'max:255'],
            'title' => ['required', 'string', 'max:1000'],
            'content' => ['required', 'string', 'min:3', 'max:10000'],
        ], [
            'name.required' => 'Vui lòng nhập họ và tên.',
            'email.required' => 'Vui lòng nhập email.',
            'email.email' => 'Email không hợp lệ.',
            'phone.required' => 'Vui lòng nhập số điện thoại.',
            'title.required' => 'Vui lòng nhập tiêu đề.',
            'content.required' => 'Vui lòng nhập nội dung liên hệ.',
            'content.min' => 'Nội dung cần ít nhất 3 ký tự.',
        ]);

        $contact = Contact::create([
            ...$validated,
            'user_id' => $request->user('sanctum')?->id,
            'status' => 2,
        ]);

        return response()->json([
            'message' => 'Đã gửi liên hệ thành công. Quán sẽ phản hồi trong ngày.',
            'data' => $contact,
        ], 201);
    }

    public function index(Request $request)
    {
        $query = Contact::query();
        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(fn ($q) => $q->where('name', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%")
                ->orWhere('phone', 'like', "%{$search}%")
                ->orWhere('title', 'like', "%{$search}%"));
        }
        if ($request->query('status') === 'unread') {
            $query->where('status', '!=', 1);
        } elseif ($request->filled('status')) {
            $query->where('status', $request->integer('status'));
        }
        return response()->json($query->orderByDesc('id')->paginate(min(max($request->integer('per_page', 10), 1), 100)));
    }

    public function show(Contact $contact)
    {
        if ((int) $contact->status !== 1) $contact->update(['status' => 1, 'updated_by' => Auth::id() ?? 1]);
        return response()->json(['data' => $contact->fresh(), 'message' => 'Đã đánh dấu liên hệ là đã xem.']);
    }

    public function markRead(Contact $contact)
    {
        $contact->update(['status' => (int) $contact->status === 1 ? 2 : 1, 'updated_by' => Auth::id() ?? 1]);
        return response()->json(['data' => $contact->fresh(), 'message' => $contact->status ? 'Đã đánh dấu đã xem.' : 'Đã đánh dấu chưa xem.']);
    }

    public function trashed(Request $request)
    {
        return response()->json(Contact::onlyTrashed()->orderByDesc('deleted_at')->paginate(min(max($request->integer('per_page', 10), 1), 100)));
    }

    public function restore(int $id)
    {
        $contact = Contact::onlyTrashed()->findOrFail($id);
        $contact->restore();
        return response()->json(['data' => $contact, 'message' => 'Đã khôi phục liên hệ.']);
    }

    public function forceDelete(int $id)
    {
        Contact::onlyTrashed()->findOrFail($id)->forceDelete();
        return response()->json(['message' => 'Đã xóa vĩnh viễn liên hệ.']);
    }

    public function destroy(Contact $contact)
    {
        $contact->delete();
        return response()->json(['message' => 'Đã chuyển liên hệ vào thùng rác.']);
    }
}
