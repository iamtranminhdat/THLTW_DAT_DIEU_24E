import Link from "next/link";

export const metadata = { title: "Hướng dẫn mua hàng | Cơm Gia Đình" };

const steps = [
  ["Chọn món", "Mở Thực đơn, chọn món và số lượng bạn muốn, sau đó thêm vào giỏ hàng."],
  ["Kiểm tra giỏ hàng", "Xem lại món, số lượng, tạm tính và phí giao hàng trước khi thanh toán."],
  ["Nhập thông tin nhận hàng", "Đăng nhập tài khoản khách hàng, điền tên, số điện thoại, địa chỉ giao món và ghi chú nếu cần."],
  ["Chọn cách thanh toán", "Website hỗ trợ thanh toán khi nhận hàng (COD), chuyển khoản ngân hàng hoặc MoMo sandbox."],
  ["Xác nhận đơn", "Kiểm tra tổng tiền và thông tin đặt hàng rồi bấm Đặt hàng. Với MoMo sandbox, bạn sẽ được chuyển sang môi trường thanh toán thử."],
  ["Theo dõi đơn hàng", "Sau khi đặt, xem trạng thái và chi tiết đơn tại Hồ sơ → Đơn hàng của tôi. Với đơn chuyển khoản, cửa hàng sẽ liên hệ hướng dẫn thanh toán."],
];

export default function PurchaseGuidePage() {
  return (
    <section className="container py-5" style={{ maxWidth: 900 }}>
      <div className="mb-4">
        <span className="text-uppercase small fw-bold text-danger">Hỗ trợ khách hàng</span>
        <h1 className="h2 mt-2">Hướng dẫn mua hàng</h1>
        <p className="text-muted">Đặt món trên Cơm Gia Đình qua các bước đơn giản sau.</p>
      </div>
      <div className="d-grid gap-3">
        {steps.map(([title, description], index) => (
          <article className="card p-3 p-md-4" key={title}>
            <div className="d-flex gap-3 align-items-start">
              <span className="badge rounded-pill text-bg-danger fs-6">{index + 1}</span>
              <div><h2 className="h5 mb-2">{title}</h2><p className="mb-0 text-muted">{description}</p></div>
            </div>
          </article>
        ))}
      </div>
      <div className="alert alert-light border mt-4 mb-0">
        Cần hỗ trợ đặt món? <Link href="/contact">Liên hệ với cửa hàng</Link> hoặc xem <Link href="/return-policy">chính sách đổi trả và hoàn tiền</Link>.
      </div>
    </section>
  );
}
