"use client";

import { useEffect, useState } from "react";
import api, { getErrorMessage } from "@/lib/axios";

const moneyDate = (value) => new Date(value).toLocaleString("vi-VN");

export default function MyCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/user/coupons")
      .then(({ data }) => setCoupons(data.data ?? []))
      .catch((requestError) => setError(getErrorMessage(requestError)));
  }, []);

  return <section className="card p-3 p-md-4 mb-4">
    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3"><div><h2 className="h5 mb-1">Mã khuyến mãi của tôi</h2><p className="text-muted small mb-0">Mã được tặng vào các dịp đặc biệt, mỗi mã dùng một lần.</p></div><span className="badge text-bg-warning">{coupons.filter((coupon) => !coupon.used_at && new Date(coupon.expires_at) > new Date()).length} mã còn hạn</span></div>
    {error && <div className="alert alert-danger mb-0">{error}</div>}
    {!error && coupons.length === 0 && <div className="text-muted py-3">Bạn chưa có mã khuyến mãi nào.</div>}
    <div className="row g-3">{coupons.map((coupon) => {
      const expired = new Date(coupon.expires_at) <= new Date();
      const used = Boolean(coupon.used_at);
      return <div className="col-md-6 col-xl-4" key={coupon.id}><article className={`border rounded-3 p-3 h-100 ${used || expired ? "bg-light text-muted" : "border-warning"}`}>
        <div className="d-flex justify-content-between gap-2"><div><div className="small text-muted">{coupon.occasion}</div><strong className="fs-4 text-danger">-{coupon.discount_percent}%</strong></div><span className={`badge align-self-start ${used ? "text-bg-secondary" : expired ? "text-bg-dark" : "text-bg-success"}`}>{used ? "Đã sử dụng" : expired ? "Hết hạn" : "Còn hiệu lực"}</span></div>
        <div className="mt-2"><span className="font-monospace fw-bold">{coupon.code}</span></div><div className="small mt-2">Hạn dùng: {moneyDate(coupon.expires_at)}</div>
      </article></div>;
    })}</div>
  </section>;
}
