import CartTable from "@/components/site/CartTable";
import { Crumb } from "@/components/site/Cards";

export const metadata = { title: "Giỏ hàng | Cơm Gia Đình" };

export default function CartPage() {
  return (
    <>
      <Crumb items={[["Giỏ hàng"]]} />
      <div className="container">
        <h1 className="h4 mb-3">Giỏ hàng của bạn</h1>
        <CartTable />
      </div>
    </>
  );
}
