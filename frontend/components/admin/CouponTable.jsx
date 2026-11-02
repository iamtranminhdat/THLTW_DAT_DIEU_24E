"use client";

import { useCallback, useEffect, useState } from "react";
import api, { getErrorMessage, getFieldErrors } from "@/lib/axios";

const defaultExpiry = () => {
  const date = new Date(Date.now() + 7 * 86400000);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
};

export default function CouponTable() {
  const [coupons, setCoupons] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ user_id: "", occasion: "Sinh nhật", discount_percent: "", expires_at: defaultExpiry() });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/admin/coupons");
      setCoupons(data.data?.data ?? []);
      setCustomers(data.customers ?? []);
      setError("");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    api.get("/admin/coupons")
      .then(({ data }) => {
        setCoupons(data.data?.data ?? []);
        setCustomers(data.customers ?? []);
        setError("");
      })
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, []);

  const create = async (event) => {
    event.preventDefault();
    setSaving(true);
    setErrors({});
    setNotice("");
    try {
      const { data } = await api.post("/admin/coupons", form);
      setNotice(`Đã tạo mã ${data.data.code} cho ${data.data.user?.name}.`);
      setForm((current) => ({ ...current, occasion: "", expires_at: defaultExpiry() }));
      await load();
    } catch (requestError) {
      setErrors(getFieldErrors(requestError));
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const remove = async (coupon) => {
    if (!window.confirm(`Xóa mã ${coupon.code}?`)) return;
    try {
      await api.delete(`/admin/coupons/${coupon.id}`);
      setNotice(`Đã xóa mã ${coupon.code}.`);
      await load();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  return <div className="d-flex flex-column gap-3">
    <div><h1 className="h4 mb-1">Mã khuyến mãi</h1><p className="text-muted mb-0">Tặng mã riêng cho khách hàng vào dịp đặc biệt.</p></div>
    {notice && <div className="alert alert-success mb-0" role="status">{notice}</div>}
    {error && <div className="alert alert-danger mb-0" role="alert">{error}</div>}
    <section className="card p-3 p-md-4"><h2 className="h5">Tạo mã cho khách hàng</h2><form className="row g-3" onSubmit={create}>
      <div className="col-md-6"><label className="form-label" htmlFor="coupon-customer">Khách hàng</label><select id="coupon-customer" className={`form-select ${errors.user_id ? "is-invalid" : ""}`} value={form.user_id} onChange={(event) => setForm({ ...form, user_id: event.target.value })} required><option value="">Chọn khách hàng</option>{customers.map((customer) => <option key={customer.id} value={customer.id}>{customer.name} · {customer.email}</option>)}</select>{errors.user_id && <div className="invalid-feedback">{errors.user_id}</div>}</div>
      <div className="col-md-6"><label className="form-label" htmlFor="coupon-occasion">Dịp tặng</label><input id="coupon-occasion" className={`form-control ${errors.occasion ? "is-invalid" : ""}`} value={form.occasion} onChange={(event) => setForm({ ...form, occasion: event.target.value })} placeholder="Sinh nhật, lễ Tết..." maxLength={120} required />{errors.occasion && <div className="invalid-feedback">{errors.occasion}</div>}</div>
      <div className="col-md-6"><label className="form-label" htmlFor="coupon-percent">Mức giảm</label><select id="coupon-percent" className="form-select" value={form.discount_percent} onChange={(event) => setForm({ ...form, discount_percent: event.target.value })}><option value="">Chọn ngẫu nhiên 5%, 10%, 15% hoặc 30%</option>{[5, 10, 15, 30].map((percent) => <option key={percent} value={percent}>{percent}%</option>)}</select><div className="form-text">Để trống để hệ thống chọn ngẫu nhiên.</div></div>
      <div className="col-md-6"><label className="form-label" htmlFor="coupon-expiry">Hạn sử dụng</label><input id="coupon-expiry" type="datetime-local" className={`form-control ${errors.expires_at ? "is-invalid" : ""}`} value={form.expires_at} onChange={(event) => setForm({ ...form, expires_at: event.target.value })} required />{errors.expires_at && <div className="invalid-feedback">{errors.expires_at}</div>}</div>
      <div className="col-12"><button className="btn btn-brand" type="submit" disabled={saving || customers.length === 0}>{saving ? "Đang tạo..." : "Tạo mã ngẫu nhiên"}</button></div>
    </form></section>
    <section className="card p-3"><h2 className="h5">Danh sách mã đã cấp</h2><div className="table-responsive"><table className="table align-middle table-hover mb-0"><thead><tr><th>Mã</th><th>Khách hàng</th><th>Dịp</th><th>Giảm</th><th>Hạn dùng</th><th>Trạng thái</th><th /></tr></thead><tbody>
      {loading && <tr><td colSpan={7} className="text-center text-muted py-4">Đang tải...</td></tr>}
      {!loading && coupons.length === 0 && <tr><td colSpan={7} className="text-center text-muted py-4">Chưa có mã khuyến mãi.</td></tr>}
      {coupons.map((coupon) => { const expired = new Date(coupon.expires_at) <= new Date(); const used = Boolean(coupon.used_at); return <tr key={coupon.id}><td className="font-monospace fw-bold">{coupon.code}</td><td>{coupon.user?.name}<div className="small text-muted">{coupon.user?.email}</div></td><td>{coupon.occasion}</td><td>{coupon.discount_percent}%</td><td>{new Date(coupon.expires_at).toLocaleString("vi-VN")}</td><td><span className={`badge text-bg-${used ? "secondary" : expired ? "dark" : "success"}`}>{used ? "Đã dùng" : expired ? "Hết hạn" : "Còn hạn"}</span></td><td>{!used && <button className="btn btn-sm btn-outline-danger" onClick={() => remove(coupon)}>Xóa</button>}</td></tr>; })}
    </tbody></table></div></section>
  </div>;
}
