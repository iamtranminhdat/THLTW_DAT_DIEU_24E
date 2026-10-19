"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import { ORDER_STATUS, fmt } from "@/lib/data";
import { getErrorMessage } from "@/lib/axios";
import orderService from "@/services/orderServices";

const dateText = (value) =>
  value ? new Date(value).toLocaleString("vi-VN") : "—";

export default function OrderTable() {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [statusInput, setStatusInput] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "" });
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, from: 0, to: 0, total: 0 });
  const [deletingId, setDeletingId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    orderService
      .getAll({ ...filters, page })
      .then((res) => {
        if (!ignore) {
          setOrders(res.data.data);
          setTotal(res.data.total ?? res.data.data.length);
          setPagination({
            current_page: res.data.current_page ?? page,
            last_page: res.data.last_page ?? 1,
            from: res.data.from ?? 0,
            to: res.data.to ?? 0,
            total: res.data.total ?? res.data.data.length,
          });
        }
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [filters, page, reloadKey]);

  const handleFilter = (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setFilters({ search: searchInput.trim(), status: statusInput });
    setPage(1);
  };

  const handlePageChange = (nextPage) => {
    setLoading(true);
    setError("");
    setPage(nextPage);
  };

  const handleDelete = async (order) => {
    if (!window.confirm(`Chuyển đơn hàng #${order.id} vào thùng rác?`)) return;

    try {
      setDeletingId(order.id);
      const res = await orderService.remove(order.id);
      setNotice({ type: "success", text: res.data.message });
      setLoading(true);
      setError("");
      if (orders.length === 1 && page > 1) setPage((current) => current - 1);
      setReloadKey((key) => key + 1);
    } catch (err) {
      setNotice({ type: "error", text: getErrorMessage(err) });
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <p className="text-muted small mb-0">Đang tải đơn hàng...</p>;
  if (error) return <div className="alert alert-danger mb-0">{error}</div>;

  return (
    <div className="d-flex flex-column gap-3">
      {notice && (
        <div className={`alert ${notice.type === "success" ? "alert-success" : "alert-danger"} d-flex justify-content-between align-items-center mb-0`} role="status">
          <span>{notice.text}</span>
          <button type="button" className="btn-close" onClick={() => setNotice(null)} aria-label="Đóng" />
        </div>
      )}

      <div className="card p-3">
        <form onSubmit={handleFilter} className="d-flex gap-2 mb-3 flex-wrap">
          <input
            className="form-control w-auto"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Tìm mã đơn, khách hàng, điện thoại..."
            aria-label="Tìm đơn hàng"
          />
          <select className="form-select w-auto" value={statusInput} onChange={(event) => setStatusInput(event.target.value)} aria-label="Lọc trạng thái đơn hàng">
            <option value="">Tất cả trạng thái</option>
            {Object.entries(ORDER_STATUS).map(([value, status]) => (
              <option key={value} value={value}>{status.label}</option>
            ))}
          </select>
          <button type="submit" className="btn btn-outline-dark">Lọc</button>
        </form>

        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Điện thoại</th>
                <th>Ngày đặt</th>
                <th className="text-end">Tổng tiền</th>
                <th>Trạng thái</th>
                <th className="text-end">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const status = ORDER_STATUS[order.status];
                return (
                  <tr key={order.id}>
                    <td className="fw-semibold">#{String(order.id).padStart(4, "0")}</td>
                    <td>{order.name}</td>
                    <td>{order.phone}</td>
                    <td>{dateText(order.created_at)}</td>
                    <td className="text-end">{fmt(Number(order.grand_total ?? order.total_amount ?? 0))}</td>
                    <td><span className={`badge text-bg-${status.color}`}>{status.label}</span></td>
                    <td className="text-end text-nowrap">
                      <div className="d-inline-flex gap-2">
                        <Link href={`/admin/orders/${order.id}`} className="btn btn-sm btn-outline-primary" aria-label={`Xem đơn hàng ${order.id}`}>
                          <Eye size={16} aria-hidden="true" />
                        </Link>
                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(order)} disabled={deletingId === order.id} aria-label={`Chuyển đơn hàng ${order.id} vào thùng rác`}>
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {orders.length === 0 && <p className="text-muted text-center py-4 mb-0">Không tìm thấy đơn hàng.</p>}
      </div>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <p className="text-muted small mb-0">
          Hiển thị {pagination.from}-{pagination.to} trên {total} đơn hàng
        </p>
        {pagination.last_page > 1 && (
          <nav aria-label="Phân trang đơn hàng">
            <ul className="pagination pagination-sm mb-0">
              <li className={`page-item ${page <= 1 ? "disabled" : ""}`}>
                <button type="button" className="page-link" onClick={() => handlePageChange(1)} disabled={page <= 1} aria-label="Trang đầu">«</button>
              </li>
              <li className={`page-item ${page <= 1 ? "disabled" : ""}`}>
                <button type="button" className="page-link" onClick={() => handlePageChange(Math.max(1, page - 1))} disabled={page <= 1}>Trước</button>
              </li>
              {Array.from({ length: Math.min(5, pagination.last_page) }, (_, index) => {
                const start = Math.max(1, Math.min(page - 2, pagination.last_page - 4));
                const pageNumber = start + index;
                return (
                  <li key={pageNumber} className={`page-item ${pageNumber === page ? "active" : ""}`}>
                    <button type="button" className="page-link" onClick={() => handlePageChange(pageNumber)} aria-current={pageNumber === page ? "page" : undefined}>{pageNumber}</button>
                  </li>
                );
              })}
              <li className={`page-item ${page >= pagination.last_page ? "disabled" : ""}`}>
                <button type="button" className="page-link" onClick={() => handlePageChange(Math.min(pagination.last_page, page + 1))} disabled={page >= pagination.last_page}>Sau</button>
              </li>
              <li className={`page-item ${page >= pagination.last_page ? "disabled" : ""}`}>
                <button type="button" className="page-link" onClick={() => handlePageChange(pagination.last_page)} disabled={page >= pagination.last_page} aria-label="Trang cuối">»</button>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}
