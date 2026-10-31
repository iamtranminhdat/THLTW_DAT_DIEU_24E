export default function RatingStars({ rating = 0, count = 0, compact = false }) {
  const value = Number(rating) || 0;
  const fullStars = Math.floor(value);
  const showHalf = value - fullStars >= 0.25 && fullStars < 5;

  return <span className={`d-inline-flex align-items-center gap-1 ${compact ? "small" : ""}`} aria-label={count ? `Được đánh giá ${value} trên 5 sao từ ${count} nhận xét` : "Chưa có đánh giá"}>
    {count > 0 ? <>
      <span className="text-warning d-inline-flex" aria-hidden="true">{[1, 2, 3, 4, 5].map((star) => <i key={star} className={`bi ${star <= fullStars ? "bi-star-fill" : showHalf && star === fullStars + 1 ? "bi-star-half" : "bi-star"}`} />)}</span>
      <span className="text-muted">{value.toFixed(1)} ({count})</span>
    </> : <span className="text-muted">Chưa có đánh giá</span>}
  </span>;
}
