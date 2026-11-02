import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-5 pt-5 pb-3">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="logo text-white mb-2"><i className="bi bi-bowl-rice"></i> Cơm Gia Đình</div>
            <p className="small">Cơm nhà nấu với nguyên liệu tươi mỗi ngày, giao nóng trong 30-45 phút.</p>
          </div>
          <div className="col-6 col-md-2">
            <h6>Khám phá</h6>
            <ul className="list-unstyled small">
              <li><Link href="/products">Thực đơn</Link></li><li><Link href="/articles">Bài viết</Link></li><li><Link href="/contact">Liên hệ</Link></li>
            </ul>
          </div>
          <div className="col-6 col-md-3">
            <h6>Hỗ trợ</h6>
            <ul className="list-unstyled small">
              <li><Link href="/purchase-guide">Hướng dẫn mua hàng</Link></li>
              <li><Link href="/return-policy">Chính sách đổi trả</Link></li>
              <li><Link href="/contact">Liên hệ hỗ trợ</Link></li>
            </ul>
          </div>
          <div className="col-md-3 small">
            <h6>Liên hệ</h6>
            <p className="mb-1"><i className="bi bi-geo-alt"></i> 12 Nguyễn Huệ, Quận 1, TP.HCM</p>
            <p className="mb-1"><i className="bi bi-telephone"></i> 0901 234 567</p>
            <p><i className="bi bi-envelope"></i> admin@comgiadinh.vn</p>
          </div>
        </div>
        <hr />
        <div className="small text-center opacity-75">© 2026 Cơm Gia Đình</div>
      </div>
    </footer>
  );
}
