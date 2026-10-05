import { Crumb, Field } from "@/components/site/Cards";
import { OrderSummary } from "@/components/site/CartTable";
import { findProduct } from "@/lib/data";

export const metadata = { title: "Đặt hàng | Cơm Gia Đình" };

const PAY = ["Thanh toán khi nhận hàng (COD)", "Chuyển khoản ngân hàng", "Ví MoMo"];
const sum = [[1, 2], [19, 1], [21, 2]].reduce((s, [id, q]) => s + findProduct(id).priceSale * q, 0);

export default function CheckoutPage() {
  return (
    <>
      <Crumb items={[["Giỏ hàng", "/gio-hang"], ["Đặt hàng"]]} />
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-8">
            <h1 className="h4 mb-3">Thông tin giao hàng</h1>
            <div className="row g-3">
              <Field label="Họ và tên" placeholder="Nguyễn Thị Lan" cols="col-md-6" />
              <Field label="Số điện thoại" type="tel" placeholder="0901 234 567" cols="col-md-6" />
              <Field label="Email" type="email" placeholder="ban@email.com" />
              <Field label="Địa chỉ giao hàng" placeholder="Số nhà, đường, phường, quận" />
              <div className="col-12"><label className="form-label">Ghi chú</label><textarea className="form-control" rows="3" placeholder="Ví dụ: ít cay, giao trước 12h" /></div>
              <div className="col-12">
                <label className="form-label">Phương thức thanh toán</label>
                {PAY.map((t, i) => (
                  <div className="form-check" key={t}><input className="form-check-input" type="radio" name="pay" id={`p${i}`} defaultChecked={i === 0} /><label className="form-check-label" htmlFor={`p${i}`}>{t}</label></div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-4"><OrderSummary sum={sum} action={<button className="btn btn-brand w-100">Đặt hàng</button>} /></div>
        </div>
      </div>
    </>
  );
}
