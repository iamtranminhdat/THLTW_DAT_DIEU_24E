import Link from "next/link";
import Img from "@/components/Img";
import Hero from "@/components/site/Hero";
import { ProductGrid, PostGrid, Section } from "@/components/site/Cards";
import { banners, categories, products, posts, findProduct } from "@/lib/data";

const PERKS = [
  ["bi-truck", "Giao nóng 30-45 phút", "Nội thành TP.HCM"],
  ["bi-basket2", "Nguyên liệu tươi", "Đi chợ mỗi sáng"],
  ["bi-gift", "Miễn phí giao từ 150.000đ", "Áp dụng mọi món"],
  ["bi-people", "Cơm văn phòng", "Đặt theo tuần, ưu đãi"],
];

export default function HomePage() {
  const slides = banners.filter((b) => b.position === "Slideshow");
  return (
    <>
      <div className="container mt-3"><Hero slides={slides} /></div>
      <div className="container mt-4">
        <div className="row g-3">
          {PERKS.map(([icon, title, sub]) => (
            <div className="col-6 col-md-3" key={title}>
              <div className="perk"><i className={`bi ${icon}`}></i><div><b>{title}</b><div className="small text-muted">{sub}</div></div></div>
            </div>
          ))}
        </div>
      </div>

      <Section title="Danh mục món ăn" more="/products">
        <div className="row g-3">
          {categories.slice(0, 6).map((c) => (
            <div className="col-6 col-md-3 col-lg-2" key={c.id}>
              <Link href="/products" className="cat-tile"><Img src={c.image} alt={c.name} /><span>{c.name}</span></Link>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Món được gọi nhiều" more="/products"><ProductGrid items={products.slice(0, 8)} /></Section>

      <section className="container mt-5">
        <div className="combo-band">
          <div>
            <h2>Combo gia đình 3-4 người</h2>
            <p>Cơm, 3 món mặn, canh và rau cho cả nhà. Tiết kiệm đến 20%.</p>
            <Link href="/products" className="btn btn-light">Xem combo</Link>
          </div>
          <Img src="/images/products/combo-4.jpg" />
        </div>
      </section>

      <Section title="Món chay & thanh đạm"><ProductGrid items={[14, 15, 12, 19].map(findProduct)} /></Section>
      <Section title="Góc bếp nhà" more="/articles"><PostGrid items={posts.slice(0, 3)} /></Section>
    </>
  );
}
