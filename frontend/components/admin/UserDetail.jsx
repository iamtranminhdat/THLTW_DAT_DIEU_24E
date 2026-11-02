"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import userService from "@/services/userService";
import { getErrorMessage } from "@/lib/axios";
import { ORDER_STATUS, fmt } from "@/lib/data";

const dateText = (value) => value ? new Date(value).toLocaleString("vi-VN") : "—";

export default function UserDetail({ userId }) {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await userService.getById(userId, { page });
      setUser(res.data.user);
      setOrders(res.data.orders?.data ?? []);
      setPagination(res.data.orders ?? null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [userId, page]);

  useEffect(() => { void load(); }, [load]);

  if (loading && !user) return <p className="text-muted">Đang tải thông tin khách hàng...</p>;
  if (error) return <div className="alert alert-danger">{error} <button className="btn btn-sm btn-outline-danger ms-2" onClick={load}>Thử lại</button></div>;
  if (!user) return null;

  return <div className="d-flex flex-column gap-3">
    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
      <h1 className="h4 mb-0">Chi tiết người dùng</h1>
      <Link href="/admin/users" className="btn btn-outline-secondary d-inline-flex align-items-center gap-2"><ArrowLeft size={16} />Quay lại</Link>
    </div>
    <div className="card p-3">
      <div className="d-flex align-items-center gap-3 mb-3">
        <span className="avatar" style={{ width: 48, height: 48 }}>{user.name?.charAt(0)?.toUpperCase() || "?"}</span>
        <div><h2 className="h5 mb-1">{user.name}</h2><span className={`badge text-bg-${Number(user.status) === 1 ? "success" : "secondary"}`}>{Number(user.status) === 1 ? "Hoạt động" : "Đã khóa"}</span></div>
      </div>
      <div className="row g-3">
        <div className="col-md-4"><small className="text-muted d-block">Email</small>{user.email || "—"}</div>
        <div className="col-md-4"><small className="text-muted d-block">Điện thoại</small>{user.phone || "—"}</div>
        <div className="col-md-4"><small className="text-muted d-block">Tên đăng nhập</small>{user.username || "—"}</div>
        <div className="col-md-8"><small className="text-muted d-block">Địa chỉ</small>{user.address || "—"}</div>
        <div className="col-md-4"><small className="text-muted d-block">Ngày tham gia</small>{dateText(user.created_at)}</div>
      </div>
    </div>
    <div className="card p-3">
      <div className="d-flex justify-content-between align-items-center mb-3"><h2 className="h5 mb-0">Đơn hàng của người dùng</h2><span className="text-muted small">{pagination?.total ?? 0} đơn</span></div>
      <div className="table-responsive">
        <table className="table align-middle table-hover mb-0">
          <thead><tr><th>Mã đơn</th><th>Ngày đặt</th><th className="text-end">Tổng tiền</th><th>Trạng thái</th><th className="text-end">Chi tiết</th></tr></thead>
          <tbody>
            {orders.length === 0 && <tr><td colSpan={5} className="text-center text-muted py-4">Người dùng chưa có đơn hàng.</td></tr>}
            {orders.map((order) => {
              const status = ORDER_STATUS[order.status] ?? { label: `Trạng thái ${order.status}`, color: "secondary" };
              return <tr key={order.id}>
                <td className="fw-semibold">#{String(order.id).padStart(4, "0")}</td>
                <td>{dateText(order.created_at)}</td>
                <td className="text-end">{fmt(Number(order.grand_total ?? (Number(order.total_amount ?? 0) - Number(order.discount_amount ?? 0) + Number(order.shipping_fee ?? 0))))}</td>
                <td><span className={`badge text-bg-${status.color}`}>{status.label}</span></td>
                <td className="text-end"><Link className="btn btn-sm btn-outline-primary" href={`/admin/orders/${order.id}`}>Xem đơn</Link></td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
      {pagination?.last_page > 1 && <div className="d-flex justify-content-between align-items-center mt-3">
        <small className="text-muted">Hiển thị {pagination.from}–{pagination.to} / {pagination.total} đơn</small>
        <div className="btn-group btn-group-sm"><button className="btn btn-outline-secondary" disabled={page <= 1 || loading} onClick={() => setPage(page - 1)}>Trước</button><span className="btn btn-outline-secondary disabled">{page} / {pagination.last_page}</span><button className="btn btn-outline-secondary" disabled={page >= pagination.last_page || loading} onClick={() => setPage(page + 1)}>Sau</button></div>
      </div>}
    </div>
  </div>;
}
