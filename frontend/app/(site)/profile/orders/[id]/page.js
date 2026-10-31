import ProfileOrderDetail from "@/components/site/ProfileOrderDetail";

export const metadata = { title: "Chi tiết đơn hàng | Cơm Gia Đình" };

export default async function ProfileOrderPage({ params }) {
  const { id } = await params;
  return <ProfileOrderDetail orderId={id} />;
}
