import { Crumb, Field } from "@/components/site/Cards";

export const metadata = { title: "Liên hệ | Cơm Gia Đình" };

export default function ContactPage() {
  return (
    <>
      <Crumb items={[["Liên hệ"]]} />
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <h1 className="h4">Liên hệ với quán</h1>
            <p className="text-muted">Đặt cơm cho công ty, góp ý món ăn hay hỏi về món chay, quán sẽ trả lời trong ngày.</p>
            <p><i className="bi bi-geo-alt"></i> 12 Nguyễn Huệ, Quận 1, TP.HCM</p>
            <p><i className="bi bi-telephone"></i> 0901 234 567</p>
            <p><i className="bi bi-clock"></i> 7:00 - 21:00 mỗi ngày</p>
            <div className="map-box">Bản đồ</div>
          </div>
          <div className="col-lg-7">
            <div className="card p-4">
              <div className="row g-3">
                <Field label="Họ và tên" cols="col-md-6" />
                <Field label="Số điện thoại" cols="col-md-6" />
                <Field label="Email" type="email" />
                <Field label="Tiêu đề" />
                <div className="col-12"><label className="form-label">Nội dung</label><textarea className="form-control" rows="5" /></div>
              </div>
              <button className="btn btn-brand mt-3 align-self-start">Gửi liên hệ</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
