import { Crumb } from "@/components/site/Cards";
import CheckoutForm from "@/components/site/CheckoutForm";

export const metadata = { title: "Đặt hàng | Cơm Gia Đình" };

export default function CheckoutPage() {
  return <><Crumb items={[["Giỏ hàng", "/cart"], ["Đặt hàng"]]} /><CheckoutForm /></>;
}
