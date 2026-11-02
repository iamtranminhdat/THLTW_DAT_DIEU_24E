import Link from "next/link";

export const metadata = { title: "Chính sách đổi trả và hoàn tiền | Cơm Gia Đình" };

const cases = [
  ["Giao sai món hoặc thiếu món", "Vui lòng giữ lại thông tin đơn hàng và liên hệ cửa hàng để được kiểm tra, bổ sung món hoặc đề xuất hướng xử lý phù hợp."],
  ["Món ăn bị đổ, hư hỏng hoặc có vấn đề chất lượng", "Ngừng sử dụng món nếu bạn thấy không an toàn. Ghi lại mã đơn và hình ảnh tình trạng món/bao bì để cửa hàng xác minh."],
  ["Đơn hàng bị hủy hoặc không thể giao", "Cửa hàng sẽ thông báo tình trạng đơn và trao đổi với bạn về phương án tiếp theo, bao gồm hoàn lại khoản đã thanh toán nếu phù hợp."],
];

export default function ReturnPolicyPage() {
  return (
    <section className="container py-5" style={{ maxWidth: 900 }}>
      <div className="mb-4">
        <span className="text-uppercase small fw-bold text-danger">Hỗ trợ khách hàng</span>
        <h1 className="h2 mt-2">Chính sách đổi trả và hoàn tiền</h1>
        <p className="text-muted">Vì món ăn được chuẩn bị theo đơn và cần đảm bảo an toàn thực phẩm, cửa hàng xem xét hỗ trợ theo tình trạng cụ thể của từng đơn.</p>
      </div>

      <div className="alert alert-warning" role="note">
        Cửa hàng không nhận đổi trả món ăn chỉ vì thay đổi ý định sau khi món đã được chuẩn bị hoặc giao. Nếu đơn có vấn đề, hãy liên hệ cửa hàng để được kiểm tra.
      </div>

      <h2 className="h4 mt-4 mb-3">Trường hợp cần báo với cửa hàng</h2>
      <div className="d-grid gap-3">
        {cases.map(([title, description]) => (
          <article className="card p-3 p-md-4" key={title}>
            <h3 className="h5">{title}</h3>
            <p className="mb-0 text-muted">{description}</p>
          </article>
        ))}
      </div>

      <h2 className="h4 mt-4 mb-3">Cách yêu cầu hỗ trợ</h2>
      <ol className="text-muted">
        <li>Liên hệ cửa hàng ngay khi phát hiện vấn đề, cung cấp mã đơn hàng và số điện thoại đặt món.</li>
        <li>Mô tả tình trạng; gửi hình ảnh món ăn hoặc bao bì nếu vấn đề có thể ghi nhận bằng ảnh.</li>
        <li>Cửa hàng kiểm tra thông tin và trao đổi phương án phù hợp như giao bù, đổi món hoặc hoàn tiền.</li>
      </ol>
      <p className="text-muted">Phương thức và thời gian hoàn tiền (nếu có) sẽ được cửa hàng xác nhận trực tiếp với khách hàng sau khi kiểm tra đơn.</p>
      <div className="alert alert-light border mb-0">
        Gửi yêu cầu qua trang <Link href="/contact">Liên hệ</Link> hoặc gọi <a href="tel:0901234567">0901 234 567</a>. Vui lòng cung cấp đầy đủ thông tin đơn để cửa hàng hỗ trợ nhanh hơn.
      </div>
    </section>
  );
}
