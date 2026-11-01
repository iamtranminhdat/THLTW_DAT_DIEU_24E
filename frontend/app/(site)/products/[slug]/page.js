import { notFound } from "next/navigation";
import Img from "@/components/Img";
import QtyAdd from "@/components/site/QtyAdd";
import FavoriteButton from "@/components/site/FavoriteButton";
import ProductReviews from "@/components/site/ProductReviews";
import RatingStars from "@/components/site/RatingStars";
import { ProductGrid, Crumb, Section } from "@/components/site/Cards";
import { products, fmt, categoryName, brandName } from "@/lib/data";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

async function getProductDetails(productId) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return null;

  try {
    const response = await fetch(`${apiUrl}/product/${productId}`, { cache: "no-store" });
    if (!response.ok) return null;
    const result = await response.json();
    return result.data ?? result;
  } catch {
    return null;
  }
}

function productImageUrl(image, fallbackImage) {
  const source = image || fallbackImage;
  if (typeof source !== "string" || !source) return null;

  const filename = source.split(/[?#]/)[0].split("/").filter(Boolean).pop();
  if (!filename) return null;

  // Database products use stable filenames served from the frontend's public assets.
  // Timestamped filenames are uploads stored by Laravel, so keep their API URL.
  if (/-\d{10,}\.[^/.]+$/.test(filename)) return source;
  return `/images/products/${filename}`;
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const fallbackProduct = products.find((x) => x.slug === slug);
  if (!fallbackProduct) notFound();
  const apiProduct = await getProductDetails(fallbackProduct.id);
  const p = apiProduct ? {
    ...fallbackProduct,
    ...apiProduct,
    image: productImageUrl(apiProduct.image, fallbackProduct.image),
    categoryId: Number(apiProduct.category_id ?? fallbackProduct.categoryId),
    brandId: Number(apiProduct.brand_id ?? fallbackProduct.brandId),
    priceBuy: Number(apiProduct.price_buy ?? fallbackProduct.priceBuy),
    priceSale: Number(apiProduct.price_sale ?? fallbackProduct.priceSale),
    isSale: Boolean(apiProduct.is_sale),
  } : fallbackProduct;
  const hasSale = Boolean(p.isSale ?? p.is_sale)
    && Number(p.priceSale ?? p.price_sale) > 0
    && Number(p.priceSale ?? p.price_sale) < Number(p.priceBuy ?? p.price_buy);
  const currentPrice = hasSale ? (p.priceSale ?? p.price_sale) : (p.priceBuy ?? p.price_buy);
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
            <div className="mb-2"><RatingStars rating={p.reviews_avg_rating} count={p.reviews_count} /></div>
            <div className="mb-2"><FavoriteButton productId={p.id} /></div>
            <div className="my-2">
              <span className="price fs-3">{fmt(currentPrice)}</span>
              {hasSale && <del className="text-muted ms-2">{fmt(p.priceBuy ?? p.price_buy)}</del>}
            </div>
            <p>{p.detail}</p>
            <ul className="list-unstyled small text-muted">
              <li><i className="bi bi-check2-circle text-success"></i> Còn hàng ({p.qty} phần)</li>
              <li><i className="bi bi-check2-circle text-success"></i> Giao nóng trong 30-45 phút</li>
            </ul>
            <QtyAdd product={p} />
            <textarea className="form-control" rows="2" placeholder="Ghi chú cho bếp: ít cay, không hành..." />
          </div>
        </div>
      </div>
      <ProductReviews productId={p.id} />
      <Section title="Món liên quan"><ProductGrid items={related} /></Section>
    </>
  );
}
