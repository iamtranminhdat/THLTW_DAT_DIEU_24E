"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthContext";
import { getErrorMessage, getFieldErrors } from "@/lib/axios";

const initialForm = { name: "", email: "", phone: "", username: "", password: "", password_confirmation: "" };

export default function RegisterForm() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const set = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setMessage("");

    try {
      await register(form);
      router.replace("/");
    } catch (error) {
      setErrors(getFieldErrors(error));
      setMessage(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const fields = [
    ["name", "Họ và tên", "text", "name"],
    ["email", "Email", "email", "email"],
    ["phone", "Số điện thoại", "tel", "tel"],
    ["username", "Tên đăng nhập", "text", "username"],
    ["password", "Mật khẩu", "password", "new-password"],
    ["password_confirmation", "Nhập lại mật khẩu", "password", "new-password"],
  ];

  return (
    <form onSubmit={submit} className="auth card p-4 mx-auto my-5">
      <h1 className="h4 mb-3">Đăng ký</h1>
      {message && <div className="alert alert-danger" role="alert">{message}</div>}
      {fields.map(([name, label, type, autoComplete]) => (
        <div className="mb-3" key={name}>
          <label className="form-label" htmlFor={name}>{label}</label>
          <input id={name} name={name} type={type} autoComplete={autoComplete} required className={`form-control ${errors[name] ? "is-invalid" : ""}`} value={form[name]} onChange={(event) => set(name, event.target.value)} />
          {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
        </div>
      ))}
      <button disabled={submitting} className="btn btn-brand w-100 mt-2">
        {submitting ? "Đang tạo tài khoản..." : "Tạo tài khoản"}
      </button>
      <div className="small text-center mt-3">Đã có tài khoản? <Link href="/login">Đăng nhập</Link></div>
    </form>
  );
}
