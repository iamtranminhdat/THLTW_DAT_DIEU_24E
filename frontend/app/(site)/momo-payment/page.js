import { notFound } from "next/navigation";
import MomoMockCheckout from "@/components/site/MomoMockCheckout";

export const metadata = { title: "Thanh toán MoMo | Cơm Gia Đình" };

export default async function MomoPaymentPage({ searchParams }) {
  const params = await searchParams;
  if (!/^\d+$/.test(params.order_id || "") || !/^\d+$/.test(params.amount || "")) {
    notFound();
  }

  return <MomoMockCheckout orderId={params.order_id} amount={params.amount} />;
}
