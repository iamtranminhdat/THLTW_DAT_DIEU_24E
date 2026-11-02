"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthContext";
import MyOrders from "@/components/site/MyOrders";
import MyFavorites from "@/components/site/MyFavorites";
import MyCoupons from "@/components/site/MyCoupons";
import api, { getErrorMessage, getFieldErrors } from "@/lib/axios";

const EMPTY_PROFILE = { name: "", email: "", phone: "", address: "" };

export default function ProfileForm() {
  const { user, ready: authReady, updateUser } = useAuth();
  const [form, setForm] = useState(EMPTY_PROFILE);
  const [passwordForm, setPasswordForm] = useState({ current_password: "", password: "", password_confirmation: "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm({
      name: user.name ?? "",
      email: user.email ?? "",
      phone: user.phone ?? "",
      address: user.address ?? "",
    });
  }, [user]);

  const updateProfileField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const updatePasswordField = (event) => {
    const { name, value } = event.target;
    setPasswordForm((current) => ({ ...current, [name]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    setErrors({});

    const payload = { ...form, address: form.address.trim() || null };
    if (passwordForm.password || passwordForm.current_password || passwordForm.password_confirmation) {
      Object.assign(payload, passwordForm);
    }

    try {
      const { data } = await api.patch("/user/profile", payload);
      updateUser(data.user);
      setPasswordForm({ current_password: "", password: "", password_confirmation: "" });
      setSuccess(data.message || "Cập nhật hồ sơ thành công.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setErrors(getFieldErrors(requestError));
    } finally {
      setSaving(false);
    }
  };

  if (!authReady) return <div className="container py-5 text-muted">Đang tải hồ sơ...</div>;
  if (!user || user.role !== "customer") {
    return <div className="container py-5"><div className="card p-4 text-center"><h1 className="h4">Hồ sơ khách hàng</h1><p className="text-muted">Vui lòng đăng nhập tài khoản khách hàng để xem và cập nhật hồ sơ.</p><Link href="/login?next=%2Fprofile" className="btn btn-brand align-self-center">Đăng nhập</Link></div></div>;
  }

  return <div className="container py-4">
    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
      <div><p className="text-muted mb-1">Tài khoản của bạn</p><h1 className="h3 mb-0">Hồ sơ cá nhân</h1></div>
      <Link href="/" className="btn btn-outline-dark"><i className="bi bi-house me-2" />Về trang chủ</Link>
    </div>

    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    {success && <div className="alert alert-success" role="status">{success}</div>}

    <form onSubmit={submit}>
      <section className="card p-3 p-md-4 mb-4">
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="avatar" style={{ width: 56, height: 56, fontSize: 22 }}>{user.name?.charAt(0)?.toUpperCase() || "?"}</div>
          <div><h2 className="h5 mb-1">{user.name}</h2><span className="text-muted small">Thông tin liên hệ và giao hàng</span></div>
        </div>
        <div className="row g-3">
          <div className="col-md-6"><label className="form-label" htmlFor="profile-name">Họ và tên</label><input id="profile-name" className={`form-control ${errors.name ? "is-invalid" : ""}`} name="name" value={form.name} onChange={updateProfileField} maxLength={255} required />{errors.name && <div className="invalid-feedback">{errors.name}</div>}</div>
          <div className="col-md-6"><label className="form-label" htmlFor="profile-email">Email</label><input id="profile-email" type="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} name="email" value={form.email} onChange={updateProfileField} maxLength={255} required />{errors.email && <div className="invalid-feedback">{errors.email}</div>}</div>
          <div className="col-md-6"><label className="form-label" htmlFor="profile-phone">Số điện thoại</label><input id="profile-phone" type="tel" className={`form-control ${errors.phone ? "is-invalid" : ""}`} name="phone" value={form.phone} onChange={updateProfileField} maxLength={30} required />{errors.phone && <div className="invalid-feedback">{errors.phone}</div>}</div>
          <div className="col-md-6"><label className="form-label" htmlFor="profile-username">Tên đăng nhập</label><input id="profile-username" className="form-control" value={user.username ?? ""} readOnly /><div className="form-text">Tên đăng nhập không thể thay đổi.</div></div>
          <div className="col-12"><label className="form-label" htmlFor="profile-address">Địa chỉ giao hàng</label><textarea id="profile-address" className={`form-control ${errors.address ? "is-invalid" : ""}`} name="address" rows={2} value={form.address} onChange={updateProfileField} maxLength={255} />{errors.address && <div className="invalid-feedback">{errors.address}</div>}</div>
        </div>
      </section>

      <section className="card p-3 p-md-4 mb-4">
        <h2 className="h5 mb-1">Đổi mật khẩu</h2>
        <p className="text-muted small mb-3">Để trống nếu bạn không muốn đổi mật khẩu.</p>
        <div className="row g-3">
          <div className="col-md-4"><label className="form-label" htmlFor="current-password">Mật khẩu hiện tại</label><input id="current-password" type="password" autoComplete="current-password" className={`form-control ${errors.current_password ? "is-invalid" : ""}`} name="current_password" value={passwordForm.current_password} onChange={updatePasswordField} />{errors.current_password && <div className="invalid-feedback">{errors.current_password}</div>}</div>
          <div className="col-md-4"><label className="form-label" htmlFor="new-password">Mật khẩu mới</label><input id="new-password" type="password" autoComplete="new-password" className={`form-control ${errors.password ? "is-invalid" : ""}`} name="password" value={passwordForm.password} onChange={updatePasswordField} minLength={6} />{errors.password && <div className="invalid-feedback">{errors.password}</div>}</div>
          <div className="col-md-4"><label className="form-label" htmlFor="password-confirmation">Xác nhận mật khẩu mới</label><input id="password-confirmation" type="password" autoComplete="new-password" className={`form-control ${errors.password_confirmation ? "is-invalid" : ""}`} name="password_confirmation" value={passwordForm.password_confirmation} onChange={updatePasswordField} minLength={6} />{errors.password_confirmation && <div className="invalid-feedback">{errors.password_confirmation}</div>}</div>
        </div>
      </section>

      <div className="d-flex justify-content-end mb-4"><button className="btn btn-brand px-4" type="submit" disabled={saving}>{saving ? <><span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />Đang lưu...</> : "Lưu thay đổi"}</button></div>
    </form>
    <MyCoupons />
    <MyFavorites />
    <MyOrders />
  </div>;
}
