"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import { createCategory, getCategories, getCategory, updateCategory } from "@/services/categoryService";
import { toSlug } from "@/lib/format";

const EMPTY_FORM = { name: "", slug: "", description: "", order: 0, status: true, parent_id: null };

export default function CategoryForm({ categoryId }) {
  const router = useRouter();
  const isEdit = Boolean(categoryId);
  const [form, setForm] = useState(EMPTY_FORM);
  const [parents, setParents] = useState([]);
  const [hasChildren, setHasChildren] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getCategories(), isEdit ? getCategory(categoryId) : Promise.resolve(null)])
      .then(([all, current]) => {
        if (cancelled) return;
        setParents(all.filter((item) => !item.parent_id && item.id !== Number(categoryId)));
        if (current) {
          setForm({ name: current.name, slug: current.slug, description: current.description ?? "", order: current.order, status: current.status, parent_id: current.parent_id || null });
          setHasChildren(all.some((item) => Number(item.parent_id) === Number(current.id)));
          setPreview(current.image ?? "");
        }
      })
      .catch((error) => { if (!cancelled) setErrors({ form: error.status === 404 ? "Không tìm thấy danh mục này." : error.message }); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [categoryId, isEdit]);

  const set = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const handleName = (name) => setForm((current) => ({ ...current, name, slug: slugTouched ? current.slug : toSlug(name) }));
  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return setErrors((current) => ({ ...current, image: "Chỉ chấp nhận file ảnh." }));
    if (file.size > 2 * 1024 * 1024) return setErrors((current) => ({ ...current, image: "Ảnh tối đa 2MB." }));
    setErrors((current) => ({ ...current, image: "" }));
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Vui lòng nhập tên danh mục.";
    if (!form.slug.trim()) nextErrors.slug = "Vui lòng nhập đường dẫn.";
    if (!Number.isInteger(Number(form.order)) || Number(form.order) < 0) nextErrors.order = "Thứ tự phải là số nguyên không âm.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    try {
      const payload = { ...form, name: form.name.trim(), slug: form.slug.trim(), description: form.description.trim(), order: Number(form.order), imageFile };
      if (isEdit) await updateCategory(categoryId, payload);
      else await createCategory(payload);
      router.push(`/admin/categories?success=${isEdit ? "updated" : "created"}`);
    } catch (error) {
      setErrors(error.errors && Object.keys(error.errors).length ? error.errors : { form: error.message });
      setSaving(false);
    }
  };

  if (loading) return <p className="text-muted">Đang tải dữ liệu...</p>;

  return <>
    <PageTitle title={isEdit ? "Sửa danh mục" : "Thêm danh mục"} />
    <form className="card p-3" style={{ maxWidth: 800 }} onSubmit={submit} noValidate>
      {errors.form && <div className="alert alert-danger py-2">{errors.form}</div>}
      <div className="row g-3">
        <div className="col-md-8"><label className="form-label">Tên danh mục <span className="text-danger">*</span></label><input className={`form-control ${errors.name ? "is-invalid" : ""}`} value={form.name} onChange={(event) => handleName(event.target.value)} autoFocus />{errors.name && <div className="invalid-feedback">{errors.name}</div>}</div>
        <div className="col-md-4"><label className="form-label">Thứ tự</label><input type="number" min="0" className={`form-control ${errors.order ? "is-invalid" : ""}`} value={form.order} onChange={(event) => set("order", event.target.value)} />{errors.order && <div className="invalid-feedback">{errors.order}</div>}</div>
        <div className="col-12"><label className="form-label">Đường dẫn (slug) <span className="text-danger">*</span></label><input className={`form-control ${errors.slug ? "is-invalid" : ""}`} value={form.slug} onChange={(event) => { setSlugTouched(true); set("slug", toSlug(event.target.value)); }} />{errors.slug && <div className="invalid-feedback">{errors.slug}</div>}</div>
        <div className="col-12"><label className="form-label">Danh mục cha</label><select className="form-select" value={form.parent_id ?? ""} disabled={hasChildren} onChange={(event) => set("parent_id", event.target.value ? Number(event.target.value) : null)}><option value="">Không có (danh mục cấp 1)</option>{parents.map((parent) => <option key={parent.id} value={parent.id}>{parent.name}</option>)}</select>{hasChildren && <div className="form-text">Danh mục có danh mục con nên phải giữ ở cấp 1.</div>}</div>
        <div className="col-12"><label className="form-label">Mô tả</label><textarea className={`form-control ${errors.description ? "is-invalid" : ""}`} rows={3} value={form.description} onChange={(event) => set("description", event.target.value)} />{errors.description && <div className="invalid-feedback">{errors.description}</div>}</div>
        <div className="col-md-8"><label className="form-label">Ảnh</label><input type="file" accept="image/*" className={`form-control ${errors.image ? "is-invalid" : ""}`} onChange={handleImage} />{errors.image && <div className="invalid-feedback">{errors.image}</div>}</div>
        <div className="col-md-4 d-flex align-items-end">{preview && <Img src={preview} alt={form.name} className="thumb" />}</div>
        <div className="col-12"><div className="form-check form-switch"><input id="category-status" type="checkbox" className="form-check-input" checked={form.status} onChange={(event) => set("status", event.target.checked)} /><label htmlFor="category-status" className="form-check-label">Hiển thị trên website</label></div></div>
      </div>
      <div className="d-flex justify-content-end gap-2 mt-4"><Link href="/admin/categories" className="btn btn-outline-secondary">Hủy</Link><button type="submit" className="btn btn-brand" disabled={saving}>{saving ? "Đang lưu..." : isEdit ? "Lưu thay đổi" : "Thêm mới"}</button></div>
    </form>
  </>;
}
