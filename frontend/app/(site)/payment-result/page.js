import Link from "next/link";

export const metadata = { title: "Kết quả thanh toán | Cơm Gia Đình" };

export default async function PaymentResultPage({ searchParams }) {
  const params = await searchParams;
  const isPaid = params.status === "success";
  const orderId = /^\d+$/.test(params.order_id || "") ? params.order_id : null;

  return <div className="container py-5"><div className="card p-4 p-md-5 text-center mx-auto" style={{ maxWidth: 720 }}>
    <i className={`bi ${isPaid ? "bi-check-circle-fill text-success" : "bi-x-circle-fill text-danger"} fs-1`} aria-hidden="true" />
    <h1 className="h3 mt-3">{isPaid ? "Thanh toán MoMo thành công" : "Thanh toán chưa hoàn tất"}</h1>
    {orderId && <p className="mb-2">Mã đơn hàng <strong>#{orderId.padStart(4, "0")}</strong></p>}
    <p className="text-muted">{isPaid ? "Giao dịch đã hoàn tất. Cửa hàng sẽ chuẩn bị đơn hàng của bạn." : "Giao dịch chưa hoàn tất hoặc đã bị hủy. Bạn có thể thử thanh toán lại hoặc liên hệ cửa hàng để được hỗ trợ."}</p>
    <div className="d-flex justify-content-center gap-2 flex-wrap"><Link href="/products" className="btn btn-brand">Tiếp tục chọn món</Link><Link href="/" className="btn btn-outline-dark">Về trang chủ</Link></div>
  </div></div>;
}
