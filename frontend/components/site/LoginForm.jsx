"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthContext";
import { getErrorMessage, getFieldErrors } from "@/lib/axios";

export default function LoginForm({ adminOnly = false }) {
  const router = useRouter();
  const { user, ready, login, logout } = useAuth();
  const [form, setForm] = useState({ login: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submitted = useRef(false);
  const clearingWrongRole = useRef(false);

  useEffect(() => {
    if (!ready || !user || submitted.current) return;
    const expectedRole = adminOnly ? "admin" : "customer";
    if (user.role === expectedRole) {
      router.replace(adminOnly ? "/admin" : "/");
      return;
    }
    if (!clearingWrongRole.current) {
      clearingWrongRole.current = true;
      setMessage(adminOnly
        ? "Phiên khách hàng đã được đăng xuất. Hãy đăng nhập bằng tài khoản quản trị."
        : "Phiên quản trị đã được đăng xuất. Hãy đăng nhập bằng tài khoản khách hàng.");
      logout();
    }
  }, [adminOnly, ready, user, logout, router]);

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    submitted.current = true;
    setErrors({});
    setMessage("");

    try {
      await login(form, adminOnly ? "admin" : "customer");
      const requested = new URLSearchParams(window.location.search).get("next") || "";
      const safeNext = requested.startsWith("/") && !requested.startsWith("//") ? requested : "";
      const destination = adminOnly
        ? (safeNext.startsWith("/admin") ? safeNext : "/admin")
        : (safeNext && !safeNext.startsWith("/admin") ? safeNext : "/");
      router.replace(destination);
    } catch (error) {
      setErrors(getFieldErrors(error));
      setMessage(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="auth card p-4 mx-auto my-5">
      <h1 className="h4 mb-3">{adminOnly ? "Đăng nhập quản trị" : "Đăng nhập"}</h1>
      {message && <div className="alert alert-danger" role="alert">{message}</div>}
      <label className="form-label" htmlFor="login">Email hoặc tên đăng nhập</label>
      <input id="login" name="login" autoComplete="username" required className="form-control mb-3" value={form.login} onChange={(event) => setForm({ ...form, login: event.target.value })} suppressHydrationWarning />
      {errors.login && <div className="text-danger small mb-2">{errors.login}</div>}
      <label className="form-label" htmlFor="password">Mật khẩu</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required className="form-control" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} suppressHydrationWarning />
      {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
      <button disabled={submitting} className="btn btn-brand w-100 mt-4" suppressHydrationWarning>
        {submitting ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
      {!adminOnly && <div className="small text-center mt-3"><Link href="/forgot-password">Quên mật khẩu?</Link></div>}
      {!adminOnly && <div className="small text-center mt-3">Chưa có tài khoản? <Link href="/register">Đăng ký</Link></div>}
      {adminOnly && <div className="small text-center mt-3">Chỉ tài khoản quản trị được phép đăng nhập tại đây.</div>}
    </form>
  );
}
