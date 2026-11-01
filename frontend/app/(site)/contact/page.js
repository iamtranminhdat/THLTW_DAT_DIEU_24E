import { Crumb } from "@/components/site/Cards";
import ContactForm from "@/components/site/ContactForm";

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
            <div className="map-box">
              <iframe
                title="Bản đồ 12 Nguyễn Huệ, Quận 1, TP.HCM"
                src="https://maps.google.com/maps?q=12%20Nguyen%20Hue%2C%20District%201%2C%20Ho%20Chi%20Minh%20City%2C%20Vietnam&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="col-lg-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
