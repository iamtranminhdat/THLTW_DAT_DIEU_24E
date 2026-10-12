"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import brandService from "@/services/brandServices";
import { getErrorMessage, getFieldErrors } from "@/lib/axios";
import { toSlug } from "@/lib/format";

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  sort_order: 0,
  status: 1,
};

const inputClass = "form-control";

function Field({ label, error, hint, children }) {
  return (
    <label className="d-block">
      <span className="form-label d-block mb-1">{label}</span>
      {children}

      {hint && !error && (
        <span className="form-text d-block">{hint}</span>
      )}

      {error && (
        <span className="text-danger small d-block mt-1">{error}</span>
      )}
    </label>
  );
}

function getImageUrl(image) {
  if (!image) return "";

  // Giữ nguyên URL đầy đủ hoặc đường dẫn bắt đầu bằng "/".
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/")) {
    return image;
  }

  // Database chỉ lưu tên file, ví dụ: logo.png
  return `/images/brands/${image}`;
}

export default function BrandForm({ brandId }) {
  const isEdit = Boolean(brandId);
  const router = useRouter();

  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [existingImage, setExistingImage] = useState("");

  const [loading, setLoading] = useState(isEdit);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEdit) return;

    let ignore = false;

    brandService
      .getById(brandId)
      .then((res) => {
        if (ignore) return;

        // Hỗ trợ các dạng response phổ biến:
        // { data: brand }
        // { data: { data: brand } }
        const responseData = res.data;
        const brand =
          responseData?.data?.data ??
          responseData?.data ??
          responseData;

        if (!brand || typeof brand !== "object" || !brand.name) {
          throw new Error(
            "API đã phản hồi nhưng dữ liệu thương hiệu không đúng cấu trúc."
          );
        }

        setForm({
          name: brand.name ?? "",
          slug: brand.slug ?? "",
          description: brand.description ?? "",
          sort_order: brand.sort_order ?? 0,
          status: brand.status ?? 1,
        });

        setExistingImage(brand.image ?? "");
      })
      .catch((err) => {
        if (!ignore) {
          if (err.response?.status === 404) {
            setMessage("Không tìm thấy thương hiệu.");
          } else if (err.response) {
            setMessage(getErrorMessage(err));
          } else {
            // Hiện lỗi JavaScript/API response thực tế, tránh báo nhầm lỗi kết nối.
            setMessage(
              err.message || "Có lỗi khi đọc dữ liệu thương hiệu."
            );
          }
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [isEdit, brandId]);

  // Tự tạo slug khi gõ tên thương hiệu.
  const handleNameChange = (e) => {
    const name = e.target.value;

    setForm((current) => ({
      ...current,
      name,
      slug: toSlug(name),
    }));

    setErrors((current) => ({
      ...current,
      name: "",
      slug: "",
    }));
  };

  // Cho phép sửa slug thủ công.
  const handleSlugChange = (e) => {
    const slug = e.target.value;

    setForm((current) => ({
      ...current,
      slug,
    }));

    setErrors((current) => ({
      ...current,
      slug: "",
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: "",
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0] ?? null;

    setImageFile(file);
    setImagePreview("");

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImagePreview(reader.result);
        }
      };

      reader.readAsDataURL(file);
    }

    if (errors.image) {
      setErrors((current) => ({
        ...current,
        image: "",
      }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Vui lòng nhập tên thương hiệu";
    } else if (form.name.trim().length > 150) {
      nextErrors.name = "Tên thương hiệu tối đa 150 ký tự";
    }

    if (form.slug && !/^[a-z0-9-]+$/.test(form.slug)) {
      nextErrors.slug = "Slug chỉ gồm chữ thường không dấu, số và dấu -";
    }

    if (imageFile) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

      if (!allowedTypes.includes(imageFile.type)) {
        nextErrors.image = "Ảnh phải có định dạng JPG, PNG hoặc WEBP";
      } else if (imageFile.size > 2 * 1024 * 1024) {
        nextErrors.image = "Ảnh không được lớn hơn 2 MB";
      }
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);
    setMessage("");

    if (Object.keys(validationErrors).length > 0) return;

    const data = new FormData();
    data.append("name", form.name.trim());
    data.append("slug", form.slug.trim());
    data.append("description", form.description.trim());
    data.append("sort_order", String(Number(form.sort_order)));
    data.append("status", String(Number(form.status)));

    if (imageFile) {
      data.append("image", imageFile);
    }

    setSubmitting(true);

    try {
      if (isEdit) {
        await brandService.update(brandId, data);
        router.push("/admin/brands?success=updated");
      } else {
        await brandService.create(data);
        router.push("/admin/brands?success=created");
      }
    } catch (err) {
      setErrors(getFieldErrors(err));

      if (err.response) {
        setMessage(getErrorMessage(err));
      } else {
        setMessage(
          err.message || "Có lỗi khi gửi dữ liệu thương hiệu."
        );
      }

      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <p className="text-muted small mb-0">
        Đang tải dữ liệu...
      </p>
    );
  }

  const displayedImage = imagePreview || getImageUrl(existingImage);

  return (
    <form
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className="card border-0 p-4 p-md-5 shadow-sm"
    >
      {message && (
        <div className="alert alert-danger mb-4" role="alert">
          {message}
        </div>
      )}

      <div className="d-flex flex-column gap-4">
        <Field label="Tên thương hiệu *" error={errors.name}>
          <input
            name="name"
            value={form.name}
            onChange={handleNameChange}
            className={inputClass}
          />
        </Field>

        <Field
          label="Slug"
          error={errors.slug}
          hint="Slug tự tạo theo tên; bạn vẫn có thể sửa thủ công"
        >
          <input
            name="slug"
            value={form.slug}
            onChange={handleSlugChange}
            placeholder={toSlug(form.name) || "vd: samsung"}
            className={inputClass}
          />
        </Field>

        <Field label="Mô tả" error={errors.description}>
          <textarea
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            className={inputClass}
          />
        </Field>

        <Field
          label="Ảnh thương hiệu"
          error={errors.image}
          hint="Chấp nhận JPG, PNG hoặc WEBP; dung lượng tối đa 2 MB"
        >
          <input
            type="file"
            name="image"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
            className={inputClass}
          />
        </Field>

        {displayedImage && (
          <div className="d-flex align-items-center gap-3 rounded-3 border bg-light p-3">
            <img
              src={displayedImage}
              alt={`Ảnh thương hiệu ${form.name}`}
              className="img-thumbnail object-fit-contain"
              style={{ width: 112, height: 112 }}
            />

            <div>
              <p className="fw-semibold mb-1">
                {imagePreview ? "Ảnh đã chọn" : "Ảnh hiện tại"}
              </p>
              <span className="text-muted small">
                Ảnh xem trước thương hiệu
              </span>
            </div>
          </div>
        )}

        <div className="row g-3">
          <div className="col-sm-6">
            <Field label="Thứ tự" error={errors.sort_order}>
              <input
                type="number"
                name="sort_order"
                value={form.sort_order}
                onChange={handleChange}
                className={inputClass}
              />
            </Field>
          </div>

          <div className="col-sm-6">
            <Field label="Trạng thái" error={errors.status}>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="form-select"
              >
                <option value={1}>Hiện</option>
                <option value={0}>Ẩn</option>
              </select>
            </Field>
          </div>
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 pt-4">
        <button
          type="submit"
          disabled={submitting}
          className="btn btn-brand"
        >
          {submitting
            ? "Đang lưu..."
            : isEdit
              ? "Cập nhật"
              : "Thêm mới"}
        </button>

        <Link href="/admin/brands" className="btn btn-outline-dark">
          Hủy
        </Link>
      </div>
    </form>
  );
}