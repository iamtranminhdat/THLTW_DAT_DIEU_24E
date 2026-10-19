<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class AdminUserController extends Controller
{
    public function index(Request $request)
    {
        $query = User::query()->withCount('orders');

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(fn ($q) => $q
                ->where('name', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%")
                ->orWhere('phone', 'like', "%{$search}%"));
        }

        if ($request->filled('status')) {
            $query->where('status', $request->integer('status'));
        }

        return response()->json($query->orderBy('id')->paginate(min(max($request->integer('per_page', 10), 1), 100)));
    }

    public function show(Request $request, User $user)
    {
        $orders = $user->orders()
            ->withSum('details as total_amount', 'amount')
            ->orderByDesc('id')
            ->paginate(min(max($request->integer('per_page', 10), 1), 100));
        $orders->getCollection()->each(fn ($order) => $order->setAttribute(
            'grand_total', (float) $order->total_amount + (float) ($order->shipping_fee ?? 0)
        ));

        return response()->json([
            'user' => $user,
            'orders' => $orders,
        ]);
    }

    public function toggleStatus(User $user)
    {
        $user->status = (int) $user->status === 1 ? 0 : 1;
        $user->saveOrFail();

        if ((int) $user->status === 0) {
            $user->tokens()->delete();
        }

        return response()->json([
            'data' => $user->fresh()->loadCount('orders'),
            'message' => $user->status ? 'Đã mở khóa tài khoản.' : 'Đã khóa tài khoản.',
        ]);
    }
}
