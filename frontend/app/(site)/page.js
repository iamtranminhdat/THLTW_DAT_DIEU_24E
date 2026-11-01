import Link from "next/link";
import Img from "@/components/Img";
import Hero from "@/components/site/Hero";
import { ProductGrid, PostGrid, Section } from "@/components/site/Cards";
import { categories, posts, findProduct } from "@/lib/data";
import { siteBannerService } from "@/services/siteContentService";

const PERKS = [
  ["bi-truck", "Giao nóng 30-45 phút", "Nội thành TP.HCM"],
  ["bi-basket2", "Nguyên liệu tươi", "Đi chợ mỗi sáng"],
  ["bi-gift", "Miễn phí giao từ 150.000đ", "Áp dụng mọi món"],
  ["bi-people", "Cơm văn phòng", "Đặt theo tuần, ưu đãi"],
];

async function getHomeProducts() {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/home`, { cache: "no-store" });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function toCardProduct(product) {
  const imagePath = product.image || "";
  const fileName = imagePath.split("/").pop();
  const isUploaded = /-\d{10,}\.[^/.]+$/.test(fileName);

  return {
    ...product,
    image: !imagePath
      ? null
      : isUploaded
        ? imagePath
        : /^https?:\/\//i.test(imagePath) && !/\/(?:brand|images\/product)\//i.test(imagePath)
          ? imagePath
          : `/images/products/${fileName}`,
    categoryId: Number(product.category_id),
    priceBuy: Number(product.price_buy),
    priceSale: Number(product.price_sale),
    isSale: Boolean(product.is_sale),
  };
}

export default async function HomePage() {
  const [slides, homeProducts] = await Promise.all([
    siteBannerService.getAll().catch(() => []),
    getHomeProducts(),
  ]);
  const newProducts = homeProducts?.new_products?.map(toCardProduct) ?? [];
  const saleProducts = homeProducts?.sale_products?.map(toCardProduct) ?? [];
  const bestSellers = homeProducts?.best_sellers?.map(toCardProduct) ?? [];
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
              <Link href={`/products?category_id=${c.id}`} className="cat-tile"><Img src={c.image} alt={c.name} /><span>{c.name}</span></Link>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Sản phẩm mới" more="/products?section=new">
        {homeProducts === null
          ? <p className="text-muted">Chưa tải được sản phẩm. Vui lòng kiểm tra kết nối API.</p>
          : newProducts.length ? <ProductGrid items={newProducts} /> : <p className="text-muted">Chưa có sản phẩm mới.</p>}
      </Section>

      <Section title="Giá sale hấp dẫn" more="/products?section=sale">
        {homeProducts === null
          ? <p className="text-muted">Chưa tải được sản phẩm sale. Vui lòng kiểm tra kết nối API.</p>
          : saleProducts.length ? <ProductGrid items={saleProducts} /> : <p className="text-muted">Hiện chưa có sản phẩm giảm giá.</p>}
      </Section>

      <Section title="Sản phẩm hot · Best seller" more="/products?section=best_seller">
        {homeProducts === null
          ? <p className="text-muted">Chưa tải được sản phẩm bán chạy. Vui lòng kiểm tra kết nối API.</p>
          : bestSellers.length ? <ProductGrid items={bestSellers} /> : <p className="text-muted">Chưa có đơn hoàn thành để xếp hạng bán chạy.</p>}
      </Section>

      <section className="container mt-5">
        <div className="combo-band">
          <div>
            <h2>Combo gia đình 3-4 người</h2>
            <p>Cơm, 3 món mặn, canh và rau cho cả nhà. Tiết kiệm đến 20%.</p>
            <Link href="/products?category_id=6" className="btn btn-light">Xem combo</Link>
          </div>
          <Img src="/images/products/combo-4.jpg" />
        </div>
      </section>

      <Section title="Món chay & thanh đạm"><ProductGrid items={[14, 15, 12, 19].map(findProduct)} /></Section>
      <Section title="Góc bếp nhà" more="/articles"><PostGrid items={posts.slice(0, 3)} /></Section>
    </>
  );
}
