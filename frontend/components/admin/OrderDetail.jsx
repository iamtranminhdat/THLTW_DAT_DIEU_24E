"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { ORDER_STATUS, fmt } from "@/lib/data";
import { getErrorMessage } from "@/lib/axios";
import orderService from "@/services/orderServices";

export default function OrderDetail({ orderId }) {
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingPayment, setSavingPayment] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    let ignore = false;
    orderService
      .getById(orderId)
      .then((res) => {
        if (!ignore) {
          setOrder(res.data.data);
          setStatus(String(res.data.data.status));
          setPaymentStatus(res.data.data.payment_status || "unpaid");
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
  }, [orderId]);

  const handleSave = async (event) => {
    event.preventDefault();
    try {
      setSaving(true);
      const res = await orderService.updateStatus(orderId, Number(status));
      setOrder((current) => ({ ...current, ...res.data.data }));
      setNotice({ type: "success", text: res.data.message });
    } catch (err) {
      setNotice({ type: "error", text: getErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  };

  const handlePaymentSave = async (event) => {
    event.preventDefault();
    try {
      setSavingPayment(true);
      const res = await orderService.updatePaymentStatus(orderId, paymentStatus);
      setOrder((current) => ({ ...current, ...res.data.data }));
      setNotice({ type: "success", text: res.data.message });
    } catch (err) {
      setNotice({ type: "error", text: getErrorMessage(err) });
    } finally {
      setSavingPayment(false);
    }
  };

  if (loading) return <p className="text-muted small mb-0">Đang tải chi tiết đơn hàng...</p>;
  if (error) return <div className="alert alert-danger mb-0">{error}</div>;
  if (!order) return null;

  const subtotal = order.details.reduce((sum, item) => sum + Number(item.amount ?? item.price * item.qty), 0);
  const shippingFee = Number(order.shipping_fee ?? 0);
  const discountAmount = Number(order.discount_amount ?? 0);
  const total = subtotal - discountAmount + shippingFee;

  return (
    <div className="d-flex flex-column gap-3">
      <div className="d-flex align-items-center justify-content-between">
        <h1 className="h4 mb-0">Đơn hàng #{String(order.id).padStart(4, "0")}</h1>
        <Link href="/admin/orders" className="btn btn-outline-secondary d-inline-flex align-items-center gap-2">
          <ArrowLeft size={16} />Quay lại danh sách
        </Link>
      </div>
      {notice && (
        <div className={`alert ${notice.type === "success" ? "alert-success" : "alert-danger"} d-flex justify-content-between align-items-center mb-0`} role="status">
          <span>{notice.text}</span>
          <button type="button" className="btn-close" onClick={() => setNotice(null)} aria-label="Đóng" />
        </div>
      )}

      <div className="row g-3">
        <div className="col-lg-8">
          <div className="card p-3">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead><tr><th>Món</th><th className="text-end">Đơn giá</th><th className="text-end">Số lượng</th><th className="text-end">Thành tiền</th></tr></thead>
                <tbody>
                  {order.details.map((item) => {
                    const product = item.product;
                    const image = product?.image
                      ? product.image.startsWith("/") ? product.image : `/images/products/${product.image}`
                      : null;
                    return (
                      <tr key={item.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            {image ? <img src={image} alt={product?.name ?? "Ảnh món ăn"} width={48} height={48} className="rounded border bg-white p-1" style={{ objectFit: "contain" }} /> : null}
                            <span>{product?.name ?? `Món #${item.product_id}`}</span>
                          </div>
                        </td>
                        <td className="text-end">{fmt(Number(item.price))}</td>
                        <td className="text-end">{item.qty}</td>
                        <td className="text-end">{fmt(Number(item.amount ?? item.price * item.qty))}</td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr><td colSpan={3} className="text-end">Tạm tính</td><td className="text-end">{fmt(subtotal)}</td></tr>
                  {discountAmount > 0 && <tr><td colSpan={3} className="text-end">Khuyến mãi {order.coupon_code ? `(${order.coupon_code})` : ""}</td><td className="text-end text-success">-{fmt(discountAmount)}</td></tr>}
                  <tr><td colSpan={3} className="text-end">Phí giao hàng</td><td className="text-end">{fmt(shippingFee)}</td></tr>
                  <tr><td colSpan={3} className="text-end fw-bold">Tổng cộng</td><td className="text-end fw-bold">{fmt(total)}</td></tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card p-3 mb-3">
            <h2 className="h6">Khách hàng</h2>
            <div className="fw-semibold">{order.name}</div>
            <div className="small text-muted">{order.phone}<br />{order.email || "Chưa có email"}<br />{order.address}</div>
            <div className="small mt-2"><b>Ngày đặt:</b> {order.created_at ? new Date(order.created_at).toLocaleString("vi-VN") : "—"}</div>
            <div className="small mt-2"><b>Ghi chú:</b> {order.note || "Không có"}</div>
            <div className="small mt-2"><b>Thanh toán:</b> {({ cod: "COD", bank_transfer: "Chuyển khoản", momo: "MoMo" })[order.payment_method] || "Chưa ghi nhận"}</div>
            <div className="small"><b>Trạng thái thanh toán:</b> {order.payment_status === "pending_confirmation" ? "Chờ xác nhận" : order.payment_status === "paid" ? "Đã thanh toán" : "Chưa thanh toán"}</div>
          </div>
          <form className="card p-3" onSubmit={handleSave}>
            <label htmlFor="order-status" className="form-label fw-semibold">Cập nhật trạng thái</label>
            <select id="order-status" className="form-select mb-3" value={status} onChange={(event) => setStatus(event.target.value)}>
              {Object.entries(ORDER_STATUS).map(([value, item]) => <option key={value} value={value}>{item.label}</option>)}
            </select>
            <button type="submit" className="btn btn-brand" disabled={saving || status === String(order.status)}>
              {saving ? "Đang lưu..." : "Lưu trạng thái"}
            </button>
          </form>
          <form className="card p-3 mt-3" onSubmit={handlePaymentSave}>
            <label htmlFor="payment-status" className="form-label fw-semibold">Cập nhật thanh toán</label>
            <select id="payment-status" className="form-select mb-3" value={paymentStatus} onChange={(event) => setPaymentStatus(event.target.value)}>
              <option value="unpaid">Chưa thanh toán</option>
              <option value="pending_confirmation">Chờ xác nhận</option>
              <option value="paid">Đã thanh toán</option>
            </select>
            <button type="submit" className="btn btn-outline-primary" disabled={savingPayment || paymentStatus === order.payment_status}>
              {savingPayment ? "Đang lưu..." : "Lưu thanh toán"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
