"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Crumb, ProductCard } from "@/components/site/Cards";
import { getErrorMessage } from "@/lib/axios";
import { getMenuOptions, getMenuProducts } from "@/services/productService";

const EMPTY_FILTERS = { keyword: "", category_id: "", brand_id: "", min_price: "", max_price: "", sort: "newest", section: "" };

const SECTION_TITLES = {
  new: "Sản phẩm mới",
  sale: "Giá sale hấp dẫn",
  best_seller: "Sản phẩm hot · Best seller",
};

function toCardProduct(product) {
  return {
    ...product,
    categoryId: Number(product.category_id),
    priceBuy: Number(product.price_buy),
    priceSale: Number(product.price_sale),
    isSale: Boolean(product.is_sale),
  };
}

export default function MenuPage({ initialSection = "", initialCategoryId = "" }) {
  const router = useRouter();
  const [options, setOptions] = useState({ categories: [], brands: [] });
  const [draft, setDraft] = useState({ ...EMPTY_FILTERS, section: initialSection, category_id: initialCategoryId });
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS, section: initialSection, category_id: initialCategoryId });
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft({ ...EMPTY_FILTERS, section: initialSection, category_id: initialCategoryId });
    setFilters({ ...EMPTY_FILTERS, section: initialSection, category_id: initialCategoryId });
    setPage(1);
  }, [initialSection, initialCategoryId]);

  useEffect(() => {
    let ignore = false;
    getMenuOptions()
      .then((result) => { if (!ignore) setOptions(result); })
      .catch((err) => { if (!ignore) setError(getErrorMessage(err)); });
    return () => { ignore = true; };
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getMenuProducts({ ...filters, page, per_page: 12 });
      setProducts(result.items);
      setMeta(result.meta);
    } catch (err) {
      setError(getErrorMessage(err));
      setProducts([]);
      setMeta(null);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadProducts(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadProducts]);

  const setDraftField = (field, value) => setDraft((current) => ({ ...current, [field]: value }));
  const applyFilters = (event) => {
    event.preventDefault();
    setPage(1);
    setFilters({ ...draft });
  };
  const clearFilters = () => {
    setDraft({ ...EMPTY_FILTERS });
    setFilters({ ...EMPTY_FILTERS });
    setPage(1);
    router.replace("/products");
  };
  const total = meta?.total ?? 0;

  return <>
    <Crumb items={[["Thực đơn"]]} />
    <div className="container my-4">
      <div className="row">
        <main className="col-12">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <h1 className="h4 mb-0">{SECTION_TITLES[filters.section] || (filters.category_id ? options.categories.find((item) => String(item.id) === filters.category_id)?.name ?? "Món ăn" : "Tất cả món ăn")} <span className="text-muted fs-6">({total} món)</span></h1>
            <select className="form-select w-auto" value={draft.sort} onChange={(event) => { const sort = event.target.value; setDraftField("sort", sort); setPage(1); setFilters((current) => ({ ...current, sort })); }} aria-label="Sắp xếp món ăn">
              <option value="newest">Mới nhất</option><option value="price_asc">Giá tăng dần</option><option value="price_desc">Giá giảm dần</option><option value="name_asc">Tên A–Z</option>
            </select>
          </div>

          <form className="card p-3 mb-3" onSubmit={applyFilters}>
            <div className="row g-2 align-items-end">
              <div className="col-md-6"><label className="form-label small mb-1" htmlFor="menu-search">Tìm kiếm</label><input id="menu-search" className="form-control" placeholder="Tên món ăn..." value={draft.keyword} onChange={(event) => setDraftField("keyword", event.target.value)} /></div>
              <div className="col-md-6"><label className="form-label small mb-1" htmlFor="menu-category">Danh mục món ăn</label><select id="menu-category" className="form-select" value={draft.category_id} onChange={(event) => setDraftField("category_id", event.target.value)}><option value="">Tất cả danh mục</option>{options.categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></div>
              <div className="col-md-6"><label className="form-label small mb-1" htmlFor="menu-brand">Thương hiệu</label><select id="menu-brand" className="form-select" value={draft.brand_id} onChange={(event) => setDraftField("brand_id", event.target.value)}><option value="">Tất cả thương hiệu</option>{options.brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}</select></div>
              <div className="col-md-4"><label className="form-label small mb-1" htmlFor="menu-category">Danh mục</label><select id="menu-category" className="form-select" value={draft.category_id} onChange={(event) => setDraftField("category_id", event.target.value)}><option value="">Tất cả danh mục</option>{options.categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></div>
              <div className="col-md-3"><label className="form-label small mb-1" htmlFor="menu-min-price">Giá từ</label><input id="menu-min-price" type="number" min="0" className="form-control" placeholder="0" value={draft.min_price} onChange={(event) => setDraftField("min_price", event.target.value)} /></div>
              <div className="col-md-3"><label className="form-label small mb-1" htmlFor="menu-max-price">Đến giá</label><input id="menu-max-price" type="number" min="0" className="form-control" placeholder="Không giới hạn" value={draft.max_price} onChange={(event) => setDraftField("max_price", event.target.value)} /></div>
              <div className="col-md-2 d-grid gap-2"><button type="submit" className="btn btn-brand">Lọc món</button><button type="button" className="btn btn-outline-secondary" onClick={clearFilters}>Bỏ hết lọc</button></div>
            </div>
          </form>

          {error && <div className="alert alert-danger">{error}<button type="button" className="btn btn-sm btn-outline-danger ms-3" onClick={loadProducts}>Thử lại</button></div>}
          {loading ? <p className="text-muted">Đang tải thực đơn...</p> : !error && products.length === 0 ? <div className="card p-4 text-center text-muted">Không tìm thấy món ăn phù hợp.</div> : (
            <div className="row g-3">
              {products.map((product) => <ProductCard key={product.id} p={toCardProduct(product)} />)}
            </div>
          )}

          {meta?.last_page > 1 && <nav className="mt-4" aria-label="Phân trang thực đơn"><ul className="pagination justify-content-center">
            <li className={`page-item ${page <= 1 ? "disabled" : ""}`}><button className="page-link" disabled={page <= 1 || loading} onClick={() => setPage(page - 1)}>Trước</button></li>
            <li className="page-item disabled"><span className="page-link">Trang {meta.current_page} / {meta.last_page}</span></li>
            <li className={`page-item ${page >= meta.last_page ? "disabled" : ""}`}><button className="page-link" disabled={page >= meta.last_page || loading} onClick={() => setPage(page + 1)}>Sau</button></li>
          </ul></nav>}
        </main>
      </div>
    </div>
  </>;
}
