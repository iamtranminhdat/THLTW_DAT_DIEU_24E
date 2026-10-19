"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StatusBadge, PageTitle } from "@/components/admin/ui";
import api, { getErrorMessage } from "@/lib/axios";

const money = (value) => `${new Intl.NumberFormat("vi-VN").format(Number(value) || 0)}₫`;

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    const timer = window.setTimeout(() => {
      api.get("/admin/dashboard")
        .then((response) => { if (!ignore) setDashboard(response.data.data); })
        .catch((err) => { if (!ignore) setError(getErrorMessage(err)); })
        .finally(() => { if (!ignore) setLoading(false); });
    }, 0);
    return () => { ignore = true; window.clearTimeout(timer); };
  }, []);

  const stats = dashboard ? [
    ["bi-cash-coin", "Doanh thu (đơn hoàn thành)", money(dashboard.stats.revenue)],
    ["bi-receipt", "Tổng đơn hàng", dashboard.stats.orders],
    ["bi-hourglass-split", "Đơn chờ xác nhận", dashboard.stats.pending_orders],
    ["bi-people", "Khách hàng", dashboard.stats.customers],
  ] : [];
  const days = dashboard?.revenue_by_day ?? [];
  const maxRevenue = Math.max(1, ...days.map((day) => Number(day.revenue)));

  return <>
    <PageTitle title="Tổng quan" />
    {error && <div className="alert alert-danger">{error}</div>}
    {loading && <div className="text-muted mb-3">Đang tải số liệu tổng quan...</div>}
    {!loading && !error && dashboard && <>
      <div className="row g-3">
        {stats.map(([icon, label, value]) => <div className="col-6 col-xl-3" key={label}><div className="card stat p-3"><i className={`bi ${icon}`}></i><div className="small text-muted">{label}</div><div className="fs-4 fw-bold">{value}</div></div></div>)}
      </div>
      <div className="row g-3 mt-1">
        <div className="col-lg-8"><div className="card p-3"><h6>Doanh thu 7 ngày gần nhất</h6><div className="bars">
          {days.map((day) => <div className="bar" key={day.date}><div className="b" style={{ height: `${Math.max(day.revenue ? 3 : 0, (day.revenue / maxRevenue) * 100)}%` }} title={money(day.revenue)}></div><span>{day.date.slice(8)}/{day.date.slice(5, 7)}</span></div>)}
        </div></div></div>
        <div className="col-lg-4"><div className="card p-3"><h6>Món bán chạy</h6><ul className="list-unstyled mb-0">
          {dashboard.top_products.map((product) => <li key={product.id} className="d-flex justify-content-between gap-2 py-2 border-bottom"><span>{product.name}</span><b>{product.quantity}</b></li>)}
          {!dashboard.top_products.length && <li className="text-muted small py-2">Chưa có dữ liệu bán hàng.</li>}
        </ul></div></div>
        <div className="col-12"><div className="card p-3"><div className="d-flex justify-content-between"><h6>Đơn hàng mới</h6><Link href="/admin/orders" className="small">Xem tất cả</Link></div><div className="table-responsive"><table className="table mb-0"><thead><tr><th>Mã</th><th>Khách hàng</th><th>Ngày đặt</th><th>Tổng tiền</th><th>Trạng thái</th></tr></thead><tbody>
          {dashboard.recent_orders.map((order) => <tr key={order.id}><td>#{String(order.id).padStart(4, "0")}</td><td>{order.name}</td><td>{order.created_at ? new Date(order.created_at).toLocaleDateString("vi-VN") : "—"}</td><td>{money(order.total_amount)}</td><td><StatusBadge status={order.status} /></td></tr>)}
          {!dashboard.recent_orders.length && <tr><td colSpan={5} className="text-center text-muted">Chưa có đơn hàng.</td></tr>}
        </tbody></table></div></div></div>
      </div>
    </>}
  </>;
}
