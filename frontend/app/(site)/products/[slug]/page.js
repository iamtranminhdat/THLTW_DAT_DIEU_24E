import { notFound } from "next/navigation";
import Img from "@/components/Img";
import QtyAdd from "@/components/site/QtyAdd";
import { ProductGrid, Crumb, Section } from "@/components/site/Cards";
import { products, fmt, categoryName, brandName } from "@/lib/data";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = products
    .filter((x) => x.id !== p.id && x.categoryId === p.categoryId)
    .concat(products.filter((x) => x.id !== p.id && x.categoryId !== p.categoryId))
    .slice(0, 4);
  return (
    <>
      <Crumb items={[["Thực đơn", "/products"], [categoryName(p.categoryId)], [p.name]]} />
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6"><Img src={p.image} alt={p.name} className="img-fluid rounded" /></div>
          <div className="col-md-6">
            <div className="text-muted small">{categoryName(p.categoryId)} - {brandName(p.brandId)}</div>
            <h1 className="h3">{p.name}</h1>
            <div className="price fs-3 my-2">{fmt(p.priceSale)}</div>
            <p>{p.detail}</p>
            <ul className="list-unstyled small text-muted">
              <li><i className="bi bi-check2-circle text-success"></i> Còn hàng ({p.qty} phần)</li>
              <li><i className="bi bi-check2-circle text-success"></i> Giao nóng trong 30-45 phút</li>
            </ul>
            <QtyAdd />
            <textarea className="form-control" rows="2" placeholder="Ghi chú cho bếp: ít cay, không hành..." />
          </div>
        </div>
      </div>
      <Section title="Món liên quan"><ProductGrid items={related} /></Section>
    </>
  );
}
