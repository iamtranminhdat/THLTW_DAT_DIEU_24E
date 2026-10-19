<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class AdminDashboardController extends Controller
{
    public function index()
    {
        $revenueByDay = Order::query()
            ->join('orderdetail', 'orders.id', '=', 'orderdetail.order_id')
            ->where('orders.status', 3)
            ->whereDate('orders.created_at', '>=', now()->subDays(6)->startOfDay())
            ->selectRaw('DATE(orders.created_at) as day, SUM(orderdetail.amount) as revenue')
            ->groupByRaw('DATE(orders.created_at)')
            ->pluck('revenue', 'day');

        $days = collect(range(6, 0))->map(function (int $ago) use ($revenueByDay) {
            $date = now()->subDays($ago)->toDateString();
            return ['date' => $date, 'revenue' => (float) ($revenueByDay[$date] ?? 0)];
        })->values();

        $topProducts = DB::table('orderdetail')
            ->join('orders', 'orders.id', '=', 'orderdetail.order_id')
            ->leftJoin('products', 'products.id', '=', 'orderdetail.product_id')
            ->whereNull('orders.deleted_at')
            ->selectRaw('orderdetail.product_id as id, COALESCE(products.name, CONCAT("Sản phẩm #", orderdetail.product_id)) as name, SUM(orderdetail.qty) as quantity')
            ->groupBy('orderdetail.product_id', 'products.name')
            ->orderByDesc('quantity')
            ->limit(5)
            ->get();

        $recentOrders = Order::query()
            ->withSum('details as total_amount', 'amount')
            ->orderByDesc('id')
            ->limit(6)
            ->get(['id', 'name', 'status', 'created_at']);

        return response()->json(['data' => [
            'stats' => [
                'revenue' => (float) DB::table('orderdetail')->join('orders', 'orders.id', '=', 'orderdetail.order_id')->whereNull('orders.deleted_at')->where('orders.status', 3)->sum('orderdetail.amount'),
                'orders' => Order::query()->count(),
                'pending_orders' => Order::query()->where('status', 1)->count(),
                'customers' => User::query()->where('role', 'customer')->count(),
            ],
            'revenue_by_day' => $days,
            'top_products' => $topProducts,
            'recent_orders' => $recentOrders,
        ]]);
    }
}
