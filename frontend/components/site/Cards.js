import Link from "next/link";
import Img from "../Img";
import AddButton from "./AddButton";
import FavoriteButton from "./FavoriteButton";
import RatingStars from "./RatingStars";
import { fmt, categoryName } from "@/lib/data";

export function ProductCard({ p }) {
  const hasSale = Boolean(p.isSale) && Number(p.priceSale) > 0 && Number(p.priceSale) < Number(p.priceBuy);
  const regularPrice = Number(p.priceBuy) || Number(p.priceSale) || 0;
  const listedPrice = Number(p.priceSale) > regularPrice ? Number(p.priceSale) : regularPrice;
  const discountPercent = hasSale ? Math.round((1 - Number(p.priceSale) / Number(p.priceBuy)) * 100) : 0;
  return (
    <div className="col-6 col-md-4 col-lg-3">
      <div className="card dish h-100">
        <Link href={`/products/${p.slug}`} className="dish-image-link">
          <Img src={p.image} alt={p.name} className="card-img-top" />
          {hasSale && <span className="dish-sale-sticker">SALE -{discountPercent}%</span>}
        </Link>
        <div className="card-body d-flex flex-column">
          <div className="small text-muted">{p.category?.name || categoryName(p.categoryId)}</div>
          <div className="d-flex justify-content-between align-items-start gap-2">
            <Link className="dish-name" href={`/products/${p.slug}`}>{p.name}</Link>
            <FavoriteButton productId={p.id} compact />
          </div>
          <div className="mt-1"><RatingStars rating={p.reviews_avg_rating} count={p.reviews_count} compact /></div>
          <div className="mt-auto d-flex justify-content-between align-items-center pt-2">
            <div className="d-flex flex-column">
              <span className="price">{fmt(hasSale ? p.priceSale : listedPrice)}</span>
              {hasSale && <del className="small text-muted">{fmt(p.priceBuy)}</del>}
            </div>
            <AddButton product={p} />
          </div>
        </div>
      </div>
    </div>
  );
}

export const ProductGrid = ({ items }) => (
  <div className="row g-3">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
);

export const PostGrid = ({ items }) => (
  <div className="row g-3">
    {items.map((p) => (
      <div className="col-md-4" key={p.id}>
        <div className="card h-100">
          <Link href={`/articles/${p.slug}`}><Img src={p.image} alt={p.title} className="card-img-top" /></Link>
          <div className="card-body">
            <Link href={`/articles/${p.slug}`} className="dish-name">{p.title}</Link>
            <p className="small text-muted mt-2 mb-0">{p.description}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const Section = ({ title, more, children }) => (
  <section className="container mt-5">
    <div className="d-flex justify-content-between align-items-end mb-3">
      <h2 className="sec-title">{title}</h2>
      {more && <Link href={more} className="small">Xem tất cả</Link>}
    </div>
    {children}
  </section>
);

export const Crumb = ({ items = [] }) => (
  <nav className="container mt-3">
    <ol className="breadcrumb small">
      <li className="breadcrumb-item"><Link href="/">Trang chủ</Link></li>
      {items.map(([label, href]) => (
        <li className="breadcrumb-item" key={label}>{href ? <Link href={href}>{label}</Link> : label}</li>
      ))}
    </ol>
  </nav>
);

export const Pager = () => (
  <nav className="mt-4">
    <ul className="pagination justify-content-center">
      <li className="page-item disabled"><a className="page-link">Trước</a></li>
      <li className="page-item active"><a className="page-link">1</a></li>
      <li className="page-item"><a className="page-link" href="#">2</a></li>
      <li className="page-item"><a className="page-link" href="#">3</a></li>
      <li className="page-item"><a className="page-link" href="#">Sau</a></li>
    </ul>
  </nav>
);

export const Field = ({ label, type = "text", placeholder = "", cols = "col-12", required = false, name, value, onChange, error }) => {
  const id = `field-${(name || label).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return <div className={cols}><label className="form-label" htmlFor={id}>{label}</label><input id={id} name={name} type={type} className={`form-control ${error ? "is-invalid" : ""}`} placeholder={placeholder} required={required} value={value} onChange={onChange} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />{error && <div id={`${id}-error`} className="invalid-feedback">{error}</div>}</div>;
};
