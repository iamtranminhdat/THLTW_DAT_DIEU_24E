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
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

  if (loading) return <p className="text-muted small mb-0">Đang tải chi tiết đơn hàng...</p>;
  if (error) return <div className="alert alert-danger mb-0">{error}</div>;
  if (!order) return null;

  const total = order.details.reduce((sum, item) => sum + Number(item.amount ?? item.price * item.qty), 0);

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
                <tfoot><tr><td colSpan={3} className="text-end fw-bold">Tổng cộng</td><td className="text-end fw-bold">{fmt(total)}</td></tr></tfoot>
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
        </div>
      </div>
    </div>
  );
}
