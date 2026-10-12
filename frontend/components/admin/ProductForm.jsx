"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import { toSlug } from "@/lib/format";
import {
  createProduct,
  getProduct,
  getProductOptions,
  updateProduct,
} from "@/services/productService";

const EMPTY_FORM = {
  category_id: "",
  brand_id: "",
  name: "",
  slug: "",
  price_buy: "",
  price_sale: "",
  is_sale: false,
  qty: "0",
  detail: "",
  description: "",
  status: true,
};

export default function ProductForm({ productId }) {
  const router = useRouter();
  const isEdit = Boolean(productId);
  const [form, setForm] = useState(EMPTY_FORM);
  const [options, setOptions] = useState({ categories: [], brands: [] });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getProductOptions(), isEdit ? getProduct(productId) : Promise.resolve(null)])
      .then(([productOptions, product]) => {
        if (cancelled) return;
        setOptions(productOptions);
        if (product) {
          setForm({
            category_id: String(product.category_id),
            brand_id: String(product.brand_id),
            name: product.name,
            slug: product.slug,
            price_buy: String(product.price_buy),
            price_sale: product.price_sale == null ? "" : String(product.price_sale),
            is_sale: Boolean(product.is_sale),
            qty: String(product.qty),
            detail: product.detail ?? "",
            description: product.description ?? "",
            status: product.status,
          });
          setPreview(product.image ?? "");
        }
      })
      .catch((error) => {
        if (!cancelled) setErrors({ form: error.status === 404 ? "Không tìm thấy món ăn này." : error.message });
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [isEdit, productId]);

  const set = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((current) => ({ ...current, image: "Vui lòng chọn file ảnh." }));
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((current) => ({ ...current, image: "Ảnh tối đa 2MB." }));
      return;
    }
    setErrors((current) => ({ ...current, image: undefined }));
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.category_id) nextErrors.category_id = "Hãy chọn danh mục.";
    if (!form.brand_id) nextErrors.brand_id = "Hãy chọn bếp nấu.";
    if (!form.name.trim()) nextErrors.name = "Hãy nhập tên món ăn.";
    if (!form.slug.trim()) nextErrors.slug = "Hãy nhập đường dẫn.";
    if (form.price_buy === "" || !Number.isFinite(Number(form.price_buy)) || Number(form.price_buy) < 0) {
      nextErrors.price_buy = "Giá bán phải lớn hơn hoặc bằng 0.";
    }
    if (form.is_sale) {
      if (form.price_sale === "" || !Number.isFinite(Number(form.price_sale))) {
        nextErrors.price_sale = "Vui lòng nhập giá sale.";
      } else if (Number(form.price_sale) >= Number(form.price_buy)) {
        nextErrors.price_sale = "Giá sale phải nhỏ hơn giá bán.";
      }
    }
    if (!Number.isInteger(Number(form.qty)) || Number(form.qty) < 0) {
      nextErrors.qty = "Số lượng phải là số nguyên từ 0 trở lên.";
    }
    if (!form.detail.trim()) nextErrors.detail = "Hãy nhập chi tiết món ăn.";
    if (!isEdit && !imageFile) nextErrors.image = "Hãy chọn ảnh món ăn.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSaving(true);
    setErrors({});
    const payload = {
      ...form,
      name: form.name.trim(),
      slug: form.slug.trim(),
      price_buy: Number(form.price_buy),
      price_sale: form.price_sale === "" ? null : Number(form.price_sale),
      is_sale: form.is_sale,
      qty: Number(form.qty),
      detail: form.detail.trim(),
      description: form.description.trim(),
      imageFile,
    };
    try {
      if (isEdit) await updateProduct(productId, payload);
      else await createProduct(payload);
      router.push(`/admin/products?success=${isEdit ? "updated" : "created"}`);
    } catch (error) {
      setErrors(error.errors && Object.keys(error.errors).length ? error.errors : { form: error.message });
      setSaving(false);
    }
  };

  const inputClass = (field) => `form-control${errors[field] ? " is-invalid" : ""}`;

  if (loading) {
    return <><PageTitle title="Sửa món ăn" /><p className="text-muted">Đang tải dữ liệu...</p></>;
  }

  return (
    <>
      <PageTitle title={isEdit ? "Sửa món ăn" : "Thêm món ăn"} />
      <form className="card p-3" style={{ maxWidth: 1000 }} onSubmit={submit} noValidate>
        {errors.form && <div className="alert alert-danger py-2">{errors.form}</div>}

        <div className="row g-3">
          <div className="col-md-8">
            <label className="form-label">Tên món <span className="text-danger">*</span></label>
            <input autoFocus className={inputClass("name")} value={form.name} onChange={(event) => {
              const name = event.target.value;
              setForm((current) => ({
                ...current,
                name,
                slug: current.slug === toSlug(current.name) || !current.slug ? toSlug(name) : current.slug,
              }));
            }} />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label">Đường dẫn (slug) <span className="text-danger">*</span></label>
            <input className={inputClass("slug")} value={form.slug} onChange={(event) => set("slug", toSlug(event.target.value))} />
            {errors.slug && <div className="invalid-feedback">{errors.slug}</div>}
          </div>

          <div className="col-md-6">
            <label className="form-label">Danh mục <span className="text-danger">*</span></label>
            <select className={`form-select${errors.category_id ? " is-invalid" : ""}`} value={form.category_id} onChange={(event) => set("category_id", event.target.value)}>
              <option value="">-- Chọn danh mục --</option>
              {options.categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
            {errors.category_id && <div className="invalid-feedback">{errors.category_id}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Bếp nấu / thương hiệu <span className="text-danger">*</span></label>
            <select className={`form-select${errors.brand_id ? " is-invalid" : ""}`} value={form.brand_id} onChange={(event) => set("brand_id", event.target.value)}>
              <option value="">-- Chọn bếp nấu --</option>
              {options.brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}
            </select>
            {errors.brand_id && <div className="invalid-feedback">{errors.brand_id}</div>}
          </div>

          <div className="col-md-4">
            <label className="form-label">Giá bán (₫) <span className="text-danger">*</span></label>
            <input type="number" min="0" step="1" className={inputClass("price_buy")} value={form.price_buy} onChange={(event) => set("price_buy", event.target.value)} />
            {errors.price_buy && <div className="invalid-feedback">{errors.price_buy}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label">Số lượng trong kho <span className="text-danger">*</span></label>
            <input type="number" min="0" step="1" className={inputClass("qty")} value={form.qty} onChange={(event) => set("qty", event.target.value)} />
            {errors.qty && <div className="invalid-feedback">{errors.qty}</div>}
          </div>

          <div className="col-12">
            <label className="form-label">Mô tả ngắn</label>
            <input className={inputClass("description")} value={form.description} onChange={(event) => set("description", event.target.value)} />
          </div>
          <div className="col-12">
            <label className="form-label">Chi tiết món <span className="text-danger">*</span></label>
            <textarea rows={4} className={inputClass("detail")} value={form.detail} onChange={(event) => set("detail", event.target.value)} />
            {errors.detail && <div className="invalid-feedback">{errors.detail}</div>}
          </div>

          <div className="col-md-8">
            <label className="form-label">Ảnh món {!isEdit && <span className="text-danger">*</span>}</label>
            <input type="file" accept="image/*" className={inputClass("image")} onChange={handleFile} />
            {errors.image && <div className="invalid-feedback">{errors.image}</div>}
            {isEdit && <div className="form-text">Không chọn ảnh mới thì giữ ảnh hiện tại. Tối đa 2MB.</div>}
          </div>
          <div className="col-md-4 d-flex align-items-end">{preview && <Img src={preview} alt={form.name} className="thumb" />}</div>

          <div className="col-12">
            <div className="form-check form-switch">
              <input id="product-sale" type="checkbox" className="form-check-input" checked={form.is_sale} onChange={(event) => set("is_sale", event.target.checked)} />
              <label htmlFor="product-sale" className="form-check-label">Đang giảm giá</label>
            </div>
            <div className="form-text">Tắt mục này để bán theo giá gốc và giữ nguyên giá đã nhập. Bật lên để nhập giá sale.</div>
          </div>

          {form.is_sale && <div className="col-md-4">
            <label className="form-label">Giá sale (₫) <span className="text-danger">*</span></label>
            <input type="number" min="0" max={form.price_buy === "" ? undefined : Math.max(0, Number(form.price_buy) - 1)} step="1" className={inputClass("price_sale")} value={form.price_sale} onChange={(event) => set("price_sale", event.target.value)} />
            {errors.price_sale && <div className="invalid-feedback">{errors.price_sale}</div>}
          </div>}

          <div className="col-12">
            <div className="form-check form-switch">
              <input id="product-status" type="checkbox" className="form-check-input" checked={form.status} onChange={(event) => set("status", event.target.checked)} />
              <label htmlFor="product-status" className="form-check-label">Hiển thị trên website</label>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-end gap-2 mt-4">
          <Link href="/admin/products" className="btn btn-outline-secondary">Hủy</Link>
          <button type="submit" className="btn btn-brand" disabled={saving}>
            {saving ? "Đang lưu..." : isEdit ? "Lưu thay đổi" : "Thêm món"}
          </button>
        </div>
      </form>
    </>
  );
}
