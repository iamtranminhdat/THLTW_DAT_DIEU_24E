import Link from "next/link";
import { ProductGrid, Crumb, Pager } from "@/components/site/Cards";
import { products, categories, brands } from "@/lib/data";

export const metadata = { title: "Thực đơn | Cơm Gia Đình" };

export default function MenuPage() {
  return (
    <>
      <Crumb items={[["Thực đơn"]]} />
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-3">
            <div className="side card p-3">
              <h6>Danh mục</h6>
              <div className="list-group list-group-flush">
                {categories.map((c, i) => (
                  <Link key={c.id} href="/san-pham" className={`list-group-item list-group-item-action d-flex justify-content-between ${i === 0 ? "active" : ""}`}>
                    {c.name}<span className="small">{products.filter((p) => p.categoryId === c.id).length}</span>
                  </Link>
                ))}
              </div>
              <h6 className="mt-4">Khoảng giá</h6>
              {["Dưới 30.000đ", "30.000đ - 50.000đ", "Trên 50.000đ"].map((t, i) => (
                <div className="form-check" key={t}><input className="form-check-input" type="checkbox" id={`g${i}`} /><label className="form-check-label" htmlFor={`g${i}`}>{t}</label></div>
              ))}
              <h6 className="mt-4">Bếp nấu</h6>
              {brands.map((b) => (
                <div className="form-check" key={b.id}><input className="form-check-input" type="checkbox" id={`b${b.id}`} /><label className="form-check-label" htmlFor={`b${b.id}`}>{b.name}</label></div>
              ))}
            </div>
          </div>
          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h1 className="h4 mb-0">Tất cả món ăn <span className="text-muted fs-6">({products.length} món)</span></h1>
              <select className="form-select w-auto"><option>Mới nhất</option><option>Giá tăng dần</option><option>Giá giảm dần</option></select>
            </div>
            <ProductGrid items={products.slice(0, 12)} />
            <Pager />
          </div>
        </div>
      </div>
    </>
  );
}
