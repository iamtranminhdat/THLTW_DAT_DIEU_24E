"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import { bannerService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function BannerForm({ bannerId }) {
  const router = useRouter();
  const editing = Boolean(bannerId);
  const [form, setForm] = useState({ name: "", link: "", position: "slideshow", sort_order: 0, description: "", status: true });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editing) return;
    let ignore = false;
    const timer = window.setTimeout(() => bannerService.getById(bannerId).then((banner) => {
      if (ignore) return;
      setForm({ name: banner.name ?? "", link: banner.link ?? "", position: banner.position ?? "slideshow", sort_order: banner.sort_order ?? 0, description: banner.description ?? "", status: Boolean(banner.status) });
      setPreview(banner.image ?? "");
    }).catch((err) => { if (!ignore) setError(getErrorMessage(err)); }).finally(() => { if (!ignore) setLoading(false); }), 0);
    return () => { ignore = true; window.clearTimeout(timer); };
  }, [bannerId, editing]);

  const set = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const submit = async (event) => {
    event.preventDefault(); setSaving(true); setError("");
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value === true ? "1" : value === false ? "0" : value ?? ""));
    if (imageFile) payload.append("image", imageFile);
    try {
      if (editing) await bannerService.update(bannerId, payload); else await bannerService.create(payload);
      router.push("/admin/banners");
    } catch (err) {
      const validation = err.response?.data?.errors;
      setError(validation ? Object.values(validation).flat().join(" ") : err.response?.data?.message || getErrorMessage(err));
      setSaving(false);
    }
  };

  if (loading) return <p className="text-muted">Đang tải banner...</p>;
  return <>
    <PageTitle title={editing ? "Sửa banner" : "Thêm banner"} />
    <form className="card p-3" style={{ maxWidth: 900 }} onSubmit={submit}>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row g-3">
        <div className="col-md-8"><label className="form-label">Tên banner *</label><input className="form-control" required maxLength={255} value={form.name} onChange={(e) => set("name", e.target.value)} /></div>
        <div className="col-md-4"><label className="form-label">Vị trí *</label><select className="form-select" value={form.position} onChange={(e) => set("position", e.target.value)}><option value="slideshow">Slideshow</option><option value="advertise">Quảng cáo</option></select></div>
        <div className="col-md-8"><label className="form-label">Đường dẫn khi bấm</label><input className="form-control" value={form.link} onChange={(e) => set("link", e.target.value)} /></div>
        <div className="col-md-4"><label className="form-label">Thứ tự</label><input type="number" min="0" className="form-control" value={form.sort_order} onChange={(e) => set("sort_order", e.target.value)} /></div>
        <div className="col-md-8"><label className="form-label">Ảnh {editing ? "(để trống nếu giữ ảnh cũ)" : "*"}</label><input type="file" accept="image/*" required={!editing} className="form-control" onChange={(e) => { const file = e.target.files?.[0]; if (file) { setImageFile(file); setPreview(URL.createObjectURL(file)); } }} /></div>
        <div className="col-md-4 d-flex align-items-end">{preview && <Img src={preview} alt={form.name} className="thumb wide" />}</div>
        <div className="col-12"><label className="form-label">Mô tả</label><textarea rows={3} className="form-control" value={form.description} onChange={(e) => set("description", e.target.value)} /></div>
        <div className="col-12"><div className="form-check form-switch"><input id="banner-status" type="checkbox" className="form-check-input" checked={form.status} onChange={(e) => set("status", e.target.checked)} /><label htmlFor="banner-status" className="form-check-label">Đang hiển thị</label></div></div>
      </div>
      <div className="d-flex justify-content-end gap-2 mt-4"><Link href="/admin/banners" className="btn btn-outline-secondary">Hủy</Link><button className="btn btn-brand" disabled={saving}>{saving ? "Đang lưu..." : "Lưu banner"}</button></div>
    </form>
  </>;
}
