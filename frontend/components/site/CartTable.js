"use client";
import Link from "next/link";
import Img from "../Img";
import Qty from "./Qty";
import { useCart } from "../CartContext";
import { fmt, findProduct, categoryName } from "@/lib/data";
import { calculateShippingFee } from "@/lib/shipping";
export const productPrice = (product) => {
  const sale = product?.isSale ?? product?.is_sale;
  const salePrice = product?.priceSale ?? product?.price_sale;
  const basePrice = product?.priceBuy ?? product?.price_buy;
  const regularPrice = Number(basePrice) || Number(salePrice) || 0;
  return sale === true && Number(salePrice) > 0 && Number(salePrice) < regularPrice
    ? Number(salePrice)
    : Number(salePrice) > regularPrice ? Number(salePrice) : regularPrice;
};

export default function CartTable() {
  const { items, setQty, remove, ready } = useCart();
  const sum = items.reduce((total, item) => total + productPrice(item) * item.qty, 0);

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        {!ready ? <div className="text-center py-5 text-muted">Đang tải giỏ hàng...</div> : items.length === 0 ? (
          <div className="text-center py-5 text-muted">Giỏ hàng đang trống. Chọn vài món để bắt đầu.</div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead><tr><th>Món</th><th>Đơn giá</th><th>Số lượng</th><th>Thành tiền</th><th></th></tr></thead>
              <tbody>
                {items.map((item) => {
                  const fallback = findProduct(Number(item.id));
                  const p = { ...fallback, ...item };
                  const price = productPrice(p);
                  const category = p.category?.name || categoryName(p.categoryId ?? p.category_id);
                  return (
                    <tr key={item.id}>
                      <td><div className="d-flex gap-3 align-items-center"><Img src={p.image || "/images/products/combo-4.jpg"} alt={p.name || "Món ăn"} className="thumb" /><div><Link href={p.slug ? `/products/${p.slug}` : "/products"} className="dish-name">{p.name || `Món #${item.id}`}</Link>{category && <div className="small text-muted">{category}</div>}</div></div></td>
                      <td>{fmt(price)}</td>
                      <td><Qty small value={item.qty} onChange={(qty) => setQty(item.id, qty)} /></td>
                      <td className="fw-semibold">{fmt(price * item.qty)}</td>
                      <td><button type="button" aria-label={`Xóa ${p.name || "món ăn"}`} className="btn btn-sm btn-outline-danger" onClick={() => remove(item.id)}><i className="bi bi-trash" /></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <Link href="/products" className="btn btn-outline-dark"><i className="bi bi-arrow-left" /> Tiếp tục chọn món</Link>
      </div>
      <div className="col-lg-4"><OrderSummary sum={sum} action={<Link aria-disabled={!ready || items.length === 0} className={`btn btn-brand w-100 ${!ready || items.length === 0 ? "disabled" : ""}`} href={items.length ? "/checkout" : "/cart"}>Tiến hành đặt hàng</Link>} /></div>
    </div>
  );
}

export function OrderSummary({ sum, discount = 0, action }) {
  const shippingFee = calculateShippingFee(sum);
  return <div className="card p-3 side"><h6>Tóm tắt đơn</h6><div className="d-flex justify-content-between"><span>Tạm tính</span><b>{fmt(sum)}</b></div>{discount > 0 && <div className="d-flex justify-content-between text-success"><span>Khuyến mãi (ước tính)</span><span>-{fmt(discount)}</span></div>}<div className="d-flex justify-content-between"><span>Phí giao hàng</span><span>{fmt(shippingFee)}</span></div><hr /><div className="d-flex justify-content-between fs-5"><b>Tổng cộng</b><b className="price">{fmt(sum - discount + shippingFee)}</b></div>{action}</div>;
}
