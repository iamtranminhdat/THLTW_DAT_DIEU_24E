"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fmt, ORDER_STATUS } from "@/lib/data";
import { getErrorMessage } from "@/lib/axios";
import orderService from "@/services/orderServices";

const dateText = (value) => value ? new Date(value).toLocaleString("vi-VN") : "—";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    orderService.getMyOrders({ page })
      .then(({ data }) => {
        if (ignore) return;
        setOrders(data.data ?? []);
        setPagination({ current_page: data.current_page ?? page, last_page: data.last_page ?? 1, total: data.total ?? 0 });
      })
      .catch((requestError) => {
        if (!ignore) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => { ignore = true; };
  }, [page]);

  return (
    <section className="card p-3 p-md-4">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <div>
          <h2 className="h5 mb-1">Đơn hàng của tôi</h2>
          <p className="text-muted small mb-0">Theo dõi các món đã đặt và trạng thái giao hàng.</p>
        </div>
        {!loading && !error && <span className="badge rounded-pill text-bg-light">{pagination.total} đơn hàng</span>}
      </div>

      {loading && <div className="text-muted py-4 text-center"><span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />Đang tải đơn hàng...</div>}
      {error && <div className="alert alert-danger mb-0" role="alert">{error}</div>}
      {!loading && !error && orders.length === 0 && (
        <div className="text-center py-4">
          <i className="bi bi-receipt display-6 text-muted" aria-hidden="true" />
          <p className="text-muted mt-2 mb-3">Bạn chưa có đơn hàng nào.</p>
          <Link className="btn btn-brand btn-sm" href="/products">Khám phá món ăn</Link>
        </div>
      )}

      {!loading && !error && orders.length > 0 && <>
        <div className="d-flex flex-column gap-3">
          {orders.map((order) => {
            const status = ORDER_STATUS[order.status] ?? { label: "Không xác định", color: "secondary" };
            const subtotal = Number(order.total_amount ?? 0);
            const total = Number(order.grand_total ?? subtotal - Number(order.discount_amount ?? 0) + Number(order.shipping_fee ?? 0));
            return (
              <article className="border rounded-3 p-3" key={order.id}>
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 border-bottom pb-2 mb-2">
                  <div>
                    <Link className="fw-semibold text-decoration-none" href={`/profile/orders/${order.id}`}>
                      Đơn hàng #{String(order.id).padStart(4, "0")} <span aria-hidden="true">›</span>
                    </Link>
                    <div className="small text-muted">Đặt lúc {dateText(order.created_at)}</div>
                  </div>
                  <span className={`badge text-bg-${status.color}`}>{status.label}</span>
                </div>
                <div className="d-flex flex-column gap-2">
                  {(order.details ?? []).map((item) => (
                    <div className="d-flex justify-content-between gap-3 small" key={item.id}>
                      <span>{item.product?.name ?? `Món #${item.product_id}`} <span className="text-muted">× {item.qty}</span></span>
                      <span className="text-nowrap">{fmt(Number(item.amount ?? item.price * item.qty))}</span>
                    </div>
                  ))}
                </div>
                <div className="d-flex justify-content-between align-items-end border-top mt-2 pt-2 gap-3">
                  <div className="small text-muted">
                    <div>Thanh toán: {order.payment_status === "paid" ? "Đã thanh toán" : order.payment_status === "pending_confirmation" ? "Chờ xác nhận" : "Chưa thanh toán"}</div>
                    {order.note && <div className="text-truncate" style={{ maxWidth: 320 }}>Ghi chú: {order.note}</div>}
                  </div>
                  <div className="text-end text-nowrap"><span className="small text-muted me-2">Tổng cộng</span><strong className="text-brand">{fmt(total)}</strong></div>
                </div>
              </article>
            );
          })}
        </div>
        {pagination.last_page > 1 && (
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className="small text-muted">Trang {pagination.current_page}/{pagination.last_page}</span>
            <div className="d-flex gap-2">
              <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setPage((current) => current - 1)} disabled={page <= 1}>Trước</button>
              <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setPage((current) => current + 1)} disabled={page >= pagination.last_page}>Sau</button>
            </div>
          </div>
        )}
      </>}
    </section>
  );
}
