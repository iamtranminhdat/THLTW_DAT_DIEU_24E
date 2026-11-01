"use client";

import { useEffect, useState } from "react";
import { Field } from "@/components/site/Cards";
import { useAuth } from "@/components/AuthContext";
import api, { getErrorMessage, getFieldErrors } from "@/lib/axios";

const EMPTY_FORM = { name: "", phone: "", email: "", title: "", content: "" };

export default function ContactForm() {
  const { user } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm((current) => ({
      ...current,
      name: user.name ?? current.name,
      phone: user.phone ?? current.phone,
      email: user.email ?? current.email,
    }));
  }, [user]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    setErrors({});

    try {
      const response = await api.post("/contacts", {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        title: form.title.trim(),
        content: form.content.trim(),
      });
      setSuccess(response.data.message || "Đã gửi liên hệ thành công.");
      setForm((current) => ({ ...current, title: "", content: "" }));
    } catch (requestError) {
      setError(requestError.response?.data?.message || getErrorMessage(requestError));
      setErrors(getFieldErrors(requestError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card p-4" onSubmit={submit} noValidate>
      {success && <div className="alert alert-success" role="status">{success}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <div className="row g-3">
        <Field label="Họ và tên" name="name" value={form.name} onChange={updateField} error={errors.name} cols="col-md-6" required />
        <Field label="Số điện thoại" name="phone" value={form.phone} onChange={updateField} error={errors.phone} cols="col-md-6" required />
        <Field label="Email" name="email" type="email" value={form.email} onChange={updateField} error={errors.email} required />
        <Field label="Tiêu đề" name="title" value={form.title} onChange={updateField} error={errors.title} required />
        <div className="col-12">
          <label className="form-label" htmlFor="field-content">Nội dung</label>
          <textarea
            id="field-content"
            name="content"
            className={`form-control ${errors.content ? "is-invalid" : ""}`}
            rows="5"
            maxLength={10000}
            required
            value={form.content}
            onChange={updateField}
            aria-invalid={Boolean(errors.content)}
            aria-describedby={errors.content ? "field-content-error" : undefined}
          />
          {errors.content && <div id="field-content-error" className="invalid-feedback">{errors.content}</div>}
        </div>
      </div>
      <button type="submit" className="btn btn-brand mt-3 align-self-start" disabled={saving}>
        {saving ? "Đang gửi..." : "Gửi liên hệ"}
      </button>
    </form>
  );
}
