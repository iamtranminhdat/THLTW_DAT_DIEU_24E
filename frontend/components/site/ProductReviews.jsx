"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthContext";
import { getErrorMessage } from "@/lib/axios";
import customerProductService from "@/services/customerProductService";
import RatingStars from "@/components/site/RatingStars";

export default function ProductReviews({ productId }) {
  const { user, ready } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState({ average: 0, count: 0 });
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let ignore = false;
    const requests = [customerProductService.getReviews(productId)];
    if (ready && user?.role === "customer") requests.push(customerProductService.getMyReview(productId));
    Promise.all(requests)
      .then(([{ data }, myReviewResponse]) => {
        if (ignore) return;
        setReviews(data.reviews ?? []);
        setSummary({ average: Number(data.average_rating ?? 0), count: Number(data.review_count ?? 0) });
        if (myReviewResponse?.data.review) {
          setRating(Number(myReviewResponse.data.review.rating));
          setComment(myReviewResponse.data.review.comment ?? "");
        }
      })
      .catch((requestError) => { if (!ignore) setError(getErrorMessage(requestError)); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [productId, ready, user]);

  const submit = async (event) => {
    event.preventDefault();
    if (!user || user.role !== "customer") return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await customerProductService.saveReview(productId, { rating, comment: comment.trim() });
      const { data } = await customerProductService.getReviews(productId);
      setReviews(data.reviews ?? []);
      setSummary({ average: Number(data.average_rating ?? 0), count: Number(data.review_count ?? 0) });
      setNotice("Đánh giá của bạn đã được lưu.");
    } catch (requestError) {
      setError(requestError.response?.data?.errors?.comment?.[0] || requestError.response?.data?.errors?.rating?.[0] || getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  return <section className="container mt-5" aria-labelledby="product-reviews-title">
    <div className="d-flex align-items-end justify-content-between flex-wrap gap-2 mb-3">
      <div><h2 className="h4 mb-1" id="product-reviews-title">Đánh giá món ăn</h2><RatingStars rating={summary.average} count={summary.count} compact /></div>
    </div>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    {notice && <div className="alert alert-success" role="status">{notice}</div>}

    {ready && user?.role === "customer" ? <form className="card p-3 p-md-4 mb-4" onSubmit={submit}>
      <h3 className="h6 mb-2">{comment ? "Cập nhật đánh giá của bạn" : "Chia sẻ cảm nhận của bạn"}</h3>
      <div className="d-flex gap-1 mb-3" role="radiogroup" aria-label="Số sao đánh giá">
        {[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" className="btn btn-link p-0 text-decoration-none" onClick={() => setRating(value)} role="radio" aria-checked={rating === value} aria-label={`${value} sao`}><span className={`fs-3 ${value <= rating ? "text-warning" : "text-secondary opacity-50"}`}>★</span></button>)}
      </div>
      <label className="form-label" htmlFor={`review-${productId}`}>Nhận xét</label>
      <textarea id={`review-${productId}`} className="form-control mb-3" rows={3} minLength={3} maxLength={2000} required value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Món ăn có hợp khẩu vị của bạn không?" />
      <button className="btn btn-brand align-self-start" type="submit" disabled={saving}>{saving ? "Đang lưu..." : comment ? "Cập nhật đánh giá" : "Gửi đánh giá"}</button>
    </form> : ready && <p className="small text-muted">Vui lòng <Link href={`/login?next=${encodeURIComponent(`/products`)}`}>đăng nhập tài khoản khách hàng</Link> để đánh giá món ăn.</p>}

    {loading ? <p className="text-muted">Đang tải nhận xét...</p> : reviews.length === 0 ? <div className="card p-4 text-center text-muted">Hãy là người đầu tiên nhận xét món ăn này.</div> : <div className="d-flex flex-column gap-3">{reviews.map((review) => <article className="card p-3" key={review.id}>
      <div className="d-flex justify-content-between flex-wrap gap-2"><div className="fw-semibold">{review.user?.name ?? "Khách hàng"}</div><time className="small text-muted" dateTime={review.created_at}>{review.created_at ? new Date(review.created_at).toLocaleDateString("vi-VN") : ""}</time></div>
      <div className="text-warning" aria-label={`${review.rating} trên 5 sao`}>{"★".repeat(Number(review.rating))}{"☆".repeat(5 - Number(review.rating))}</div>
      <p className="mb-0 mt-1" style={{ whiteSpace: "pre-wrap" }}>{review.comment}</p>
    </article>)}</div>}
  </section>;
}
