"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import { postService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";
import { toSlug } from "@/lib/format";

export default function PostForm({ postId }) {
  const router = useRouter(); const editing = Boolean(postId);
  const [form, setForm] = useState({ title: "", slug: "", topic_id: "", post_type: "post", description: "", detail: "", status: true });
  const [topics, setTopics] = useState([]); const [imageFile, setImageFile] = useState(null); const [preview, setPreview] = useState(""); const [loading, setLoading] = useState(editing); const [saving, setSaving] = useState(false); const [error, setError] = useState("");
  useEffect(() => {
    let ignore = false;
    const timer = window.setTimeout(() => {
      Promise.all([postService.getOptions(), editing ? postService.getById(postId) : Promise.resolve(null)])
        .then(([options, post]) => { if (ignore) return; setTopics(options.topics ?? []); if (post) { setForm({ title: post.title ?? "", slug: post.slug ?? "", topic_id: post.topic_id ?? "", post_type: post.post_type ?? "post", description: post.description ?? "", detail: post.detail ?? "", status: Boolean(post.status) }); setPreview(post.image ?? ""); } })
        .catch((err) => { if (!ignore) setError(getErrorMessage(err)); })
        .finally(() => { if (!ignore) setLoading(false); });
    }, 0);
    return () => { ignore = true; window.clearTimeout(timer); };
  }, [editing, postId]);
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event) => {
    event.preventDefault(); setSaving(true); setError("");
    const payload = new FormData(); Object.entries(form).forEach(([key, value]) => payload.append(key, value === true ? "1" : value === false ? "0" : value ?? "")); if (imageFile) payload.append("image", imageFile);
    try { if (editing) await postService.update(postId, payload); else await postService.create(payload); router.push("/admin/articles"); }
    catch (err) { const validation = err.response?.data?.errors; setError(validation ? Object.values(validation).flat().join(" ") : getErrorMessage(err)); setSaving(false); }
  };
  if (loading) return <p className="text-muted">Đang tải bài viết...</p>;
  return <><PageTitle title={editing ? "Sửa bài viết" : "Viết bài mới"} /><form className="card p-3" style={{ maxWidth: 1000 }} onSubmit={submit}>
    {error && <div className="alert alert-danger">{error}</div>}
    <div className="row g-3">
      <div className="col-md-8"><label className="form-label">Tiêu đề *</label><input className="form-control" required value={form.title} onChange={(e) => setForm((current) => ({ ...current, title: e.target.value, slug: current.slug === toSlug(current.title) || !current.slug ? toSlug(e.target.value) : current.slug }))} /></div>
      <div className="col-md-4"><label className="form-label">Loại</label><select className="form-select" value={form.post_type} onChange={(e) => set("post_type", e.target.value)}><option value="post">Bài viết</option><option value="page">Trang</option></select></div>
      <div className="col-md-8"><label className="form-label">Slug *</label><input className="form-control" required value={form.slug} onChange={(e) => set("slug", toSlug(e.target.value))} /></div>
      <div className="col-md-4"><label className="form-label">Chủ đề</label><select className="form-select" value={form.topic_id} onChange={(e) => set("topic_id", e.target.value)}><option value="">Không chọn</option>{topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.name}</option>)}</select></div>
      <div className="col-md-8"><label className="form-label">Ảnh đại diện</label><input type="file" accept="image/*" className="form-control" onChange={(e) => { const file = e.target.files?.[0]; if (file) { setImageFile(file); setPreview(URL.createObjectURL(file)); } }} /></div>
      <div className="col-md-4 d-flex align-items-end">{preview && <Img src={preview} alt={form.title} className="thumb" />}</div>
      <div className="col-12"><label className="form-label">Mô tả ngắn</label><textarea className="form-control" rows={2} value={form.description} onChange={(e) => set("description", e.target.value)} /></div>
      <div className="col-12"><label className="form-label">Nội dung *</label><textarea className="form-control" rows={10} required value={form.detail} onChange={(e) => set("detail", e.target.value)} /></div>
      <div className="col-12"><div className="form-check form-switch"><input id="post-status" type="checkbox" className="form-check-input" checked={form.status} onChange={(e) => set("status", e.target.checked)} /><label className="form-check-label" htmlFor="post-status">Đăng bài</label></div></div>
    </div>
    <div className="d-flex justify-content-end gap-2 mt-4"><Link href="/admin/articles" className="btn btn-outline-secondary">Hủy</Link><button className="btn btn-brand" disabled={saving}>{saving ? "Đang lưu..." : "Lưu bài viết"}</button></div>
  </form></>;
}
