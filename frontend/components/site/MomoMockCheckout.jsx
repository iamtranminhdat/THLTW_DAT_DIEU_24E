"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/axios";
import orderService from "@/services/orderServices";

export default function MomoMockCheckout({ orderId, amount }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const completePayment = async (result) => {
    setSubmitting(true);
    setError("");
    try {
      await orderService.completeMockMomoPayment(orderId, result);
      const status = result === "success" ? "success" : "failed";
      router.push(`/payment-result?status=${status}&order_id=${orderId}`);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setSubmitting(false);
    }
  };

  return <div className="container py-5"><div className="card overflow-hidden mx-auto" style={{ maxWidth: 520 }}>
    <div className="text-white text-center p-4" style={{ background: "linear-gradient(135deg, #a50064, #d41472)" }}>
      <div className="mx-auto mb-2 rounded-circle text-center" style={{ width: 48, height: 48, lineHeight: "48px", background: "#fff", color: "#a50064", fontWeight: 900, fontSize: 21 }}>M</div>
      <div className="fw-bold fs-5">MoMo</div>
      <div className="small opacity-75">Thanh toán đơn hàng</div>
    </div>
    <div className="p-4 p-md-5">
      <div className="text-center mb-4">
        <div className="small text-muted">Đơn vị chấp nhận thanh toán</div>
        <div className="fw-bold">Cơm Gia Đình</div>
        <div className="small text-muted mt-2">Mã đơn hàng #{String(orderId).padStart(4, "0")}</div>
        <div className="display-6 fw-bold mt-3" style={{ color: "#a50064" }}>{Number(amount).toLocaleString("vi-VN")}đ</div>
      </div>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    <div className="d-grid gap-2 mt-3">
      <button type="button" className="btn btn-brand" disabled={submitting} onClick={() => completePayment("success")}>
        {submitting ? "Đang xử lý..." : "Xác nhận thanh toán"}
      </button>
      <button type="button" className="btn btn-outline-dark" disabled={submitting} onClick={() => completePayment("failed")}>
        Hủy giao dịch
      </button>
    </div>
    </div>
  </div></div>;
}
