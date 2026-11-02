"use client";

import { useState } from "react";
import Link from "next/link";
import api, { getErrorMessage, getFieldErrors } from "@/lib/axios";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");
    try {
      const response = await api.post("/auth/forgot-password", { email });
      setMessage(response.data.message);
    } catch (requestError) {
      setError(getFieldErrors(requestError).email || getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="auth card p-4 mx-auto my-5">
      <h1 className="h4 mb-2">Quên mật khẩu</h1>
      <p className="text-muted">Nhập email đã đăng ký. Nếu email tồn tại, chúng tôi sẽ gửi liên kết đặt lại mật khẩu.</p>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {message && <div className="alert alert-success" role="status">{message}</div>}
      <label className="form-label" htmlFor="email">Email</label>
      <input id="email" type="email" autoComplete="email" required className="form-control" value={email} onChange={(event) => setEmail(event.target.value)} />
      <button disabled={submitting} className="btn btn-brand w-100 mt-4">{submitting ? "Đang gửi..." : "Gửi liên kết đặt lại"}</button>
      <div className="small text-center mt-3"><Link href="/login">Quay lại đăng nhập</Link></div>
    </form>
  );
}
