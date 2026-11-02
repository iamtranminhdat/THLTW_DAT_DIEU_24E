"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import api, { getErrorMessage, getFieldErrors } from "@/lib/axios";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";
  const [credentials, setCredentials] = useState({ password: "", password_confirmation: "" });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");
    try {
      const response = await api.post("/auth/reset-password", { ...credentials, token, email });
      setMessage(response.data.message);
      window.setTimeout(() => router.replace("/login"), 1500);
    } catch (requestError) {
      const errors = getFieldErrors(requestError);
      setError(errors.password || errors.email || errors.token || getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="auth card p-4 mx-auto my-5">
      <h1 className="h4 mb-2">Đặt mật khẩu mới</h1>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {message && <div className="alert alert-success" role="status">{message} Đang chuyển đến trang đăng nhập...</div>}
      <label className="form-label" htmlFor="email">Email</label>
      <input id="email" type="email" autoComplete="email" required className="form-control mb-3" value={email} readOnly />
      <label className="form-label" htmlFor="password">Mật khẩu mới</label>
      <input id="password" type="password" autoComplete="new-password" minLength={8} required className="form-control mb-3" value={credentials.password} onChange={(event) => setCredentials({ ...credentials, password: event.target.value })} />
      <label className="form-label" htmlFor="password_confirmation">Nhập lại mật khẩu mới</label>
      <input id="password_confirmation" type="password" autoComplete="new-password" minLength={8} required className="form-control" value={credentials.password_confirmation} onChange={(event) => setCredentials({ ...credentials, password_confirmation: event.target.value })} />
      <button disabled={submitting || !token || !email} className="btn btn-brand w-100 mt-4">{submitting ? "Đang cập nhật..." : "Đổi mật khẩu"}</button>
      {(!token || !email) && <p className="text-danger small mt-2 mb-0">Liên kết không hợp lệ hoặc thiếu mã xác nhận.</p>}
      <div className="small text-center mt-3"><Link href="/forgot-password">Gửi liên kết mới</Link></div>
    </form>
  );
}
