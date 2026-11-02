"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartContext";
import { useAuth } from "@/components/AuthContext";
import { Field } from "@/components/site/Cards";
import { OrderSummary, productPrice } from "@/components/site/CartTable";
import api, { getErrorMessage, getFieldErrors } from "@/lib/axios";
import orderService from "@/services/orderServices";

const PAYMENT_OPTIONS = [
  ["cod", "Thanh toán khi nhận hàng (COD)"],
  ["bank_transfer", "Chuyển khoản ngân hàng"],
  ["momo", "Ví MoMo"],
];

export default function CheckoutForm() {
  const { items, ready: cartReady, clear } = useCart();
  const { user, ready: authReady } = useAuth();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", note: "", payment_method: "cod", coupon_code: "" });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [coupons, setCoupons] = useState([]);
  const [couponLoading, setCouponLoading] = useState(true);
  const [couponError, setCouponError] = useState("");
  const sum = items.reduce((total, item) => total + productPrice(item) * item.qty, 0);
  const selectedCoupon = coupons.find((coupon) => coupon.code === form.coupon_code);
  const discountEstimate = selectedCoupon ? Math.floor(sum * Number(selectedCoupon.discount_percent) / 100) : 0;

  useEffect(() => {
    if (!authReady || user?.role !== "customer") return;
    api.get("/user/coupons")
      .then(({ data }) => setCoupons((data.data ?? []).filter((coupon) => !coupon.used_at && new Date(coupon.expires_at) > new Date())))
      .catch((requestError) => setCouponError(getErrorMessage(requestError)))
      .finally(() => setCouponLoading(false));
  }, [authReady, user]);

  const value = (key) => touched[key] ? form[key] : form[key] || user?.[key] || "";
  const update = (event) => {
    const { name, value: nextValue } = event.target;
    setForm((current) => ({ ...current, [name]: nextValue }));
    setTouched((current) => ({ ...current, [name]: true }));
  };
  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setErrors({});
    try {
      const response = await orderService.create({
        ...form,
        name: value("name"),
        phone: value("phone"),
        email: value("email").trim() || user?.email || "",
        address: value("address"),
        coupon_code: form.coupon_code || undefined,
        items: items.map((item) => ({ product_id: Number(item.id), qty: Number(item.qty) })),
      });
      if (form.payment_method === "momo" && response.data.payment_url) {
        clear();
        window.location.assign(response.data.payment_url);
        return;
      }
      setCompletedOrder(response.data.data);
      clear();
    } catch (requestError) {
      setErrors(getFieldErrors(requestError));
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  if (!cartReady || !authReady) return <div className="container py-5 text-muted">Đang tải thông tin đặt hàng...</div>;
  if (!user || user.role !== "customer") return <div className="container py-4"><div className="alert alert-warning">Vui lòng đăng nhập tài khoản khách hàng để đặt món.</div><Link href="/login?next=%2Fcheckout" className="btn btn-brand">Đăng nhập để tiếp tục</Link></div>;
  if (completedOrder) {
    const isCod = completedOrder.payment_method === "cod";
    return <div className="container py-5"><div className="card p-4 p-md-5 text-center mx-auto" style={{ maxWidth: 720 }}><i className="bi bi-check-circle-fill text-success fs-1" /><h1 className="h3 mt-3">Đặt hàng thành công</h1><p className="mb-2">Mã đơn hàng <strong>#{String(completedOrder.id).padStart(4, "0")}</strong></p><p className="text-muted">{isCod ? "Cửa hàng sẽ liên hệ xác nhận đơn. Bạn thanh toán khi nhận món." : "Đơn hàng đang chờ xác nhận thanh toán. Cửa hàng sẽ liên hệ bạn để gửi thông tin chuyển khoản/thanh toán."}</p><div className="d-flex justify-content-center gap-2 flex-wrap"><Link href="/products" className="btn btn-brand">Tiếp tục chọn món</Link><Link href="/" className="btn btn-outline-dark">Về trang chủ</Link></div></div></div>;
  }
  if (items.length === 0) return <div className="container py-4"><div className="alert alert-info">Giỏ hàng của bạn đang trống.</div><Link href="/products" className="btn btn-brand">Chọn món ăn</Link></div>;

  return <div className="container"><div className="row g-4"><div className="col-lg-8"><h1 className="h4 mb-3">Thông tin giao hàng</h1>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    {errors.items && <div className="alert alert-warning" role="alert">{errors.items}</div>}
    <form className="row g-3" onSubmit={submit}>
      <Field label="Họ và tên" name="name" placeholder="Nguyễn Thị Lan" cols="col-md-6" value={value("name")} onChange={update} required error={errors.name} />
      <Field label="Số điện thoại" name="phone" type="tel" placeholder="0901 234 567" cols="col-md-6" value={value("phone")} onChange={update} required error={errors.phone} />
      <Field label="Email" name="email" type="email" placeholder="ban@email.com" value={value("email")} onChange={update} error={errors.email} />
      <Field label="Địa chỉ giao hàng" name="address" placeholder="Số nhà, đường, phường, quận" value={value("address")} onChange={update} required error={errors.address} />
      <div className="col-12"><label className="form-label" htmlFor="checkout-note">Ghi chú</label><textarea id="checkout-note" name="note" className="form-control" rows="3" maxLength={2000} placeholder="Ví dụ: ít cay, giao trước 12h" value={form.note} onChange={update} /></div>
      <div className="col-12"><label className="form-label" htmlFor="checkout-coupon">Chọn mã khuyến mãi</label><select id="checkout-coupon" name="coupon_code" className={`form-select ${errors.coupon_code ? "is-invalid" : ""}`} value={form.coupon_code} onChange={update} disabled={couponLoading || coupons.length === 0}><option value="">{couponLoading ? "Đang tải mã của bạn..." : coupons.length ? "Không sử dụng mã" : "Bạn chưa có mã còn hiệu lực"}</option>{coupons.map((coupon) => <option key={coupon.id} value={coupon.code}>{coupon.code} · Giảm {coupon.discount_percent}% · {coupon.occasion}</option>)}</select>{errors.coupon_code && <div className="invalid-feedback">{errors.coupon_code}</div>}{couponError ? <div className="form-text text-danger">Không tải được danh sách mã: {couponError}</div> : <div className="form-text">Chọn một mã để áp dụng vào đơn hàng. <Link href="/profile">Xem tất cả mã của tôi</Link></div>}</div>
      <fieldset className="col-12"><legend className="form-label">Phương thức thanh toán</legend>{PAYMENT_OPTIONS.map(([value, label]) => <div className="form-check" key={value}><input className="form-check-input" type="radio" name="payment_method" id={`pay-${value}`} value={value} checked={form.payment_method === value} onChange={update} /><label className="form-check-label" htmlFor={`pay-${value}`}>{label}</label></div>)}
        {form.payment_method === "momo" && <p className="small text-muted mt-2 mb-0">Bạn sẽ được chuyển đến MoMo sandbox để thanh toán thử. Giao dịch thử nghiệm không trừ tiền thật.</p>}
        {form.payment_method === "bank_transfer" && <p className="small text-muted mt-2 mb-0">Đơn sẽ ở trạng thái chờ xác nhận. Cửa hàng sẽ liên hệ gửi hướng dẫn chuyển khoản.</p>}
      </fieldset>
      <div className="col-12"><button type="submit" className="btn btn-brand w-100" disabled={submitting}>{submitting ? <><span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />Đang tạo đơn...</> : "Đặt hàng"}</button></div>
    </form>
  </div><div className="col-lg-4"><OrderSummary sum={sum} discount={discountEstimate} action={<Link href="/cart" className="btn btn-outline-dark w-100">Quay lại giỏ hàng</Link>} /></div></div></div>;
}
