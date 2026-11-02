import ReviewDetail from "@/components/admin/ReviewDetail";

export const metadata = { title: "Chi tiết đánh giá" };

export default async function AdminReviewDetailPage({ params }) {
  const { id } = await params;
  return <ReviewDetail reviewId={id} />;
}
