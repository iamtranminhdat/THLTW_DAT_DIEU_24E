import OrderDetail from "@/components/admin/OrderDetail";

export const metadata = { title: "Chi tiết đơn hàng" };

export default async function OrderDetailPage({ params }) {
  const { id } = await params;
  return <OrderDetail orderId={id} />;
}
