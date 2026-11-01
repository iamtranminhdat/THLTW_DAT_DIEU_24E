import Link from "next/link";
import { notFound } from "next/navigation";
import Img from "@/components/Img";
import { Crumb } from "@/components/site/Cards";
import { siteBannerService } from "@/services/siteContentService";

export async function generateMetadata({ params }) {
  const { id } = await params;
  try {
    const banner = await siteBannerService.getById(id);
    return { title: `${banner.title} | Cơm Gia Đình` };
  } catch {
    return { title: "Banner | Cơm Gia Đình" };
  }
}

export default async function BannerDetailPage({ params }) {
  const { id } = await params;
  let banner;
  try {
    banner = await siteBannerService.getById(id);
  } catch {
    notFound();
  }

  const destination = banner.link === "/san-pham"
    ? "/products"
    : banner.link === "/danh-muc/combo-com-gia-dinh"
      ? "/products?category_id=6"
      : banner.link?.startsWith("/") && !banner.link.startsWith("//")
        ? banner.link
        : "/products";

  return <>
    <Crumb items={[["Banner", "/"], [banner.title]]} />
    <section className="container py-4">
      <article className="banner-detail card p-3 p-md-4">
        <Img src={banner.image} alt={banner.title} className="banner-detail-image" />
        <div className="pt-4 px-md-2">
          <h1 className="h3 mb-3">{banner.title}</h1>
          {banner.description && <p className="text-muted mb-4">{banner.description}</p>}
          <div className="d-flex flex-wrap gap-2">
            <Link href={destination} className="btn btn-brand">Xem ưu đãi</Link>
            <Link href="/" className="btn btn-outline-secondary">Về trang chủ</Link>
          </div>
        </div>
      </article>
    </section>
  </>;
}
