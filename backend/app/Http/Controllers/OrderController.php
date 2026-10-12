<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $query = Order::query();
        $this->applyFilters($query, $request);

        return response()->json(
            $query->withSum('details as total_amount', 'amount')
                ->orderBy('id', 'asc')
                ->paginate(10)
        );
    }

    public function trash(Request $request)
    {
        $query = Order::onlyTrashed();
        $this->applyFilters($query, $request);

        return response()->json(
            $query->withSum('details as total_amount', 'amount')
                ->orderByDesc('deleted_at')
                ->paginate(10)
        );
    }

    private function applyFilters(Builder $query, Request $request): void
    {
        if ($request->filled('search')) {
            $search = '%' . $request->input('search') . '%';
            $query->where(function (Builder $orders) use ($search) {
                $orders->where('name', 'like', $search)
                    ->orWhere('phone', 'like', $search)
                    ->orWhere('email', 'like', $search)
                    ->orWhere('id', 'like', $search);
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }
    }

    public function show(Order $order)
    {
        $order->load('details.product');

        return response()->json(['data' => $order]);
    }

    public function update(Request $request, Order $order)
    {
        $validated = $request->validate([
            'status' => ['required', 'integer', 'in:0,1,2,3'],
        ]);

        $order->status = $validated['status'];
        $order->saveOrFail();

        return response()->json([
            'data' => $order->fresh(),
            'message' => 'Đã cập nhật trạng thái đơn hàng.',
        ]);
    }

    public function destroy(Order $order)
    {
        if (!$order->delete()) {
            return response()->json(['message' => 'Không thể chuyển đơn hàng vào thùng rác.'], 500);
        }

        return response()->json(['message' => 'Đã chuyển đơn hàng vào thùng rác.']);
    }

    public function restore(int $orderId)
    {
        $order = Order::onlyTrashed()->findOrFail($orderId);
        $order->restore();

        return response()->json([
            'data' => $order->fresh(),
            'message' => 'Đã khôi phục đơn hàng.',
        ]);
    }

    public function forceDestroy(int $orderId)
    {
        $order = Order::onlyTrashed()->findOrFail($orderId);

        DB::transaction(function () use ($order) {
            $order->details()->delete();
            $order->forceDelete();
        });

        return response()->json(['message' => 'Đã xóa vĩnh viễn đơn hàng.']);
    }
}
