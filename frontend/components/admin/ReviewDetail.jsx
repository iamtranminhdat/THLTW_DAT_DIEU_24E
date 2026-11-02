"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { PageTitle } from "@/components/admin/ui";
import { reviewService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function ReviewDetail({ reviewId }) {
  const [review, setReview] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let ignore = false;
    reviewService.getById(reviewId)
      .then((result) => { if (!ignore) setReview(result.data.data); })
      .catch((err) => { if (!ignore) setError(getErrorMessage(err)); });
    return () => { ignore = true; };
  }, [reviewId]);

  const toggleVisibility = async () => {
    setSaving(true);
    setNotice("");
    try {
      const result = await reviewService.toggleVisibility(review.id);
      setReview(result.data.data);
      setNotice(result.data.message);
    } catch (err) {
      setNotice(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (error) return <div className="alert alert-danger">{error}<div className="mt-3"><Link href="/admin/reviews" className="btn btn-outline-secondary">Quay lại danh sách</Link></div></div>;
  if (!review) return <p className="text-muted">Đang tải đánh giá...</p>;

  return <>
    <PageTitle title="Chi tiết đánh giá" />
    {notice && <div className="alert alert-info py-2" role="status">{notice}</div>}
    <div className="card p-4" style={{ maxWidth: 900 }}>
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
        <div><h2 className="h5 mb-1">{review.product?.name ?? "Món ăn đã xóa"}</h2><div className="text-muted">Gửi lúc {review.created_at ? new Date(review.created_at).toLocaleString("vi-VN") : "—"}</div></div>
        <span className={`badge text-bg-${review.is_visible ? "success" : "secondary"}`}>{review.is_visible ? "Đang hiển thị" : "Đã ẩn"}</span>
      </div>
      <hr />
      <dl className="row mb-3"><dt className="col-sm-3">Khách hàng</dt><dd className="col-sm-9">{review.user?.name ?? "Tài khoản đã xóa"}</dd><dt className="col-sm-3">Email</dt><dd className="col-sm-9">{review.user?.email ?? "—"}</dd><dt className="col-sm-3">Điện thoại</dt><dd className="col-sm-9">{review.user?.phone ?? "—"}</dd><dt className="col-sm-3">Số sao</dt><dd className="col-sm-9"><span className="text-warning" aria-label={`${review.rating} trên 5 sao`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span> ({review.rating}/5)</dd></dl>
      <h3 className="h6">Nội dung đánh giá</h3><p className="p-3 rounded-3 bg-light mb-4" style={{ whiteSpace: "pre-wrap" }}>{review.comment}</p>
      <div className="d-flex justify-content-between flex-wrap gap-2"><Link href="/admin/reviews" className="btn btn-outline-secondary">Quay lại danh sách</Link><button type="button" className={`btn ${review.is_visible ? "btn-outline-danger" : "btn-brand"}`} disabled={saving} onClick={toggleVisibility}>{review.is_visible ? <><EyeOff size={16} className="me-1" />Ẩn đánh giá</> : <><Eye size={16} className="me-1" />Hiện đánh giá</>}</button></div>
    </div>
  </>;
}
