"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { fmt, ORDER_STATUS } from "@/lib/data";
import { getErrorMessage } from "@/lib/axios";
import orderService from "@/services/orderServices";

const paymentMethod = { cod: "Thanh toán khi nhận hàng", bank_transfer: "Chuyển khoản ngân hàng", momo: "MoMo" };
const paymentStatus = { unpaid: "Chưa thanh toán", pending_confirmation: "Chờ xác nhận", paid: "Đã thanh toán" };

export default function ProfileOrderDetail({ orderId }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    orderService.getMyOrderById(orderId)
      .then(({ data }) => { if (!ignore) setOrder(data.data); })
      .catch((requestError) => { if (!ignore) setError(getErrorMessage(requestError)); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [orderId]);

  if (loading) return <div className="container py-5 text-muted">Đang tải chi tiết đơn hàng...</div>;
  if (error) return <div className="container py-4"><div className="alert alert-danger" role="alert">{error}</div><Link href="/profile" className="btn btn-outline-secondary"><ArrowLeft size={16} className="me-2" />Về hồ sơ</Link></div>;
  if (!order) return null;

  const status = ORDER_STATUS[order.status] ?? { label: "Không xác định", color: "secondary" };
  const subtotal = Number(order.total_amount ?? 0);
  const shippingFee = Number(order.shipping_fee ?? 0);
  const discountAmount = Number(order.discount_amount ?? 0);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div><p className="text-muted mb-1">Thông tin đơn hàng</p><h1 className="h3 mb-0">Đơn hàng #{String(order.id).padStart(4, "0")}</h1></div>
        <Link href="/profile" className="btn btn-outline-dark"><ArrowLeft size={16} className="me-2" />Quay lại hồ sơ</Link>
      </div>

      <div className="row g-3">
        <div className="col-lg-8">
          <section className="card p-3 p-md-4">
            <div className="d-flex justify-content-between align-items-center gap-2 mb-3"><h2 className="h5 mb-0">Món đã đặt</h2><span className={`badge text-bg-${status.color}`}>{status.label}</span></div>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead><tr><th>Món</th><th className="text-end">Đơn giá</th><th className="text-end">SL</th><th className="text-end">Thành tiền</th></tr></thead>
                <tbody>{(order.details ?? []).map((item) => {
                  const image = item.product?.image ? (item.product.image.startsWith("/") ? item.product.image : `/images/products/${item.product.image}`) : null;
                  return <tr key={item.id}><td><div className="d-flex align-items-center gap-2">{image && <img src={image} alt={item.product?.name ?? "Ảnh món ăn"} width={52} height={52} className="rounded border bg-white p-1" style={{ objectFit: "contain" }} />}<span>{item.product?.name ?? `Món #${item.product_id}`}</span></div></td><td className="text-end text-nowrap">{fmt(Number(item.price))}</td><td className="text-end">{item.qty}</td><td className="text-end text-nowrap">{fmt(Number(item.amount ?? item.price * item.qty))}</td></tr>;
                })}</tbody>
                <tfoot>
                  <tr><td colSpan={3} className="text-end">Tạm tính</td><td className="text-end">{fmt(subtotal)}</td></tr>
                  {discountAmount > 0 && <tr><td colSpan={3} className="text-end">Khuyến mãi</td><td className="text-end text-success">-{fmt(discountAmount)}</td></tr>}
                  <tr><td colSpan={3} className="text-end">Phí giao hàng</td><td className="text-end">{fmt(shippingFee)}</td></tr>
                  <tr><td colSpan={3} className="text-end fw-bold">Tổng cộng</td><td className="text-end fw-bold text-brand">{fmt(Number(order.grand_total ?? subtotal - discountAmount + shippingFee))}</td></tr>
                </tfoot>
              </table>
            </div>
          </section>
        </div>
        <div className="col-lg-4">
          <section className="card p-3 p-md-4 h-100">
            <h2 className="h5 mb-3">Giao hàng & thanh toán</h2>
            <dl className="mb-0">
              <dt className="small text-muted">Người nhận</dt><dd>{order.name}</dd>
              <dt className="small text-muted">Điện thoại</dt><dd>{order.phone}</dd>
              <dt className="small text-muted">Email</dt><dd>{order.email || "—"}</dd>
              <dt className="small text-muted">Địa chỉ giao hàng</dt><dd>{order.address}</dd>
              <dt className="small text-muted">Ngày đặt</dt><dd>{order.created_at ? new Date(order.created_at).toLocaleString("vi-VN") : "—"}</dd>
              <dt className="small text-muted">Phương thức thanh toán</dt><dd>{paymentMethod[order.payment_method] ?? "—"}</dd>
              <dt className="small text-muted">Trạng thái thanh toán</dt><dd>{paymentStatus[order.payment_status] ?? "Chưa ghi nhận"}</dd>
              <dt className="small text-muted">Ghi chú</dt><dd className="mb-0">{order.note || "Không có"}</dd>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
