"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import {
  deleteProduct,
  getProductOptions,
  getProductsPaged,
  toggleProductSale,
  toggleProductStatus,
} from "@/services/productService";

function Pagination({ meta, onChange }) {
  if (!meta || meta.last_page <= 1) return null;

  const current = meta.current_page;
  const last = meta.last_page;
  const pages = [];
  for (let page = 1; page <= last; page += 1) {
    if (page === 1 || page === last || Math.abs(page - current) <= 1) {
      pages.push(page);
    } else if (pages[pages.length - 1] !== "…") {
      pages.push("…");
    }
  }

  return (
    <ul className="pagination mb-0">
      <li className={`page-item ${current === 1 ? "disabled" : ""}`}>
        <button type="button" className="page-link" disabled={current === 1} onClick={() => onChange(current - 1)} aria-label="Trang trước">&laquo;</button>
      </li>
      {pages.map((page, index) => page === "…" ? (
        <li key={`dots-${index}`} className="page-item disabled"><span className="page-link">…</span></li>
      ) : (
        <li key={page} className={`page-item ${page === current ? "active" : ""}`}>
          <button type="button" className="page-link" onClick={() => onChange(page)}>{page}</button>
        </li>
      ))}
      <li className={`page-item ${current === last ? "disabled" : ""}`}>
        <button type="button" className="page-link" disabled={current === last} onClick={() => onChange(current + 1)} aria-label="Trang sau">&raquo;</button>
      </li>
    </ul>
  );
}

function formatPrice(value) {
  return value == null ? "—" : `${Number(value).toLocaleString("vi-VN")} ₫`;
}

export default function ProductTable({ initialNotice = "" }) {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [filters, setFilters] = useState({ keyword: "", status: "", categoryId: "", brandId: "" });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [optionsError, setOptionsError] = useState("");
  const [notice, setNotice] = useState(initialNotice ? { type: "success", text: initialNotice } : null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    getProductOptions()
      .then((options) => {
        if (!cancelled) {
          setCategories(options.categories ?? []);
          setBrands(options.brands ?? []);
        }
      })
      .catch((err) => { if (!cancelled) setOptionsError(err.message); });
    return () => { cancelled = true; };
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getProductsPaged({ ...filters, page });
      setItems(result.items);
      setMeta(result.meta);
      if (result.items.length === 0 && page > 1 && result.meta.last_page < page) {
        setPage(result.meta.last_page);
      }
    } catch (err) {
      setError(err.message || "Không tải được danh sách món ăn.");
    } finally {
      setLoading(false);
    }
  }, [filters, page, reloadKey]);

  useEffect(() => {
    load();
  }, [load]);

  const applyFilters = (event) => {
    event.preventDefault();
    setLoading(true);
    setFilters({ keyword: keyword.trim(), status, categoryId, brandId });
    setPage(1);
  };

  const changeCategory = (event) => {
    const nextCategoryId = event.target.value;
    setCategoryId(nextCategoryId);
    setFilters({ keyword: keyword.trim(), status, categoryId: nextCategoryId, brandId });
    setPage(1);
  };

  const changeBrand = (event) => {
    const nextBrandId = event.target.value;
    setBrandId(nextBrandId);
    setFilters({ keyword: keyword.trim(), status, categoryId, brandId: nextBrandId });
    setPage(1);
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Chuyển món "${product.name}" vào thùng rác?`)) return;
    try {
      await deleteProduct(product.id);
      setNotice({ type: "success", text: `Đã chuyển "${product.name}" vào thùng rác.` });
      setReloadKey((key) => key + 1);
    } catch (err) {
      setNotice({ type: "danger", text: err.message || "Không thể xóa món ăn." });
    }
  };

  const handleToggleStatus = async (product) => {
    try {
      const updated = await toggleProductStatus(product.id);
      setItems((current) => current.map((item) => item.id === updated.id ? updated : item));
      setNotice({ type: "success", text: `Đã cập nhật trạng thái "${product.name}".` });
    } catch (err) {
      setNotice({ type: "danger", text: err.message || "Không thể cập nhật trạng thái." });
    }
  };

  const handleToggleSale = async (product) => {
    try {
      const updated = await toggleProductSale(product.id);
      setItems((current) => current.map((item) => item.id === updated.id ? updated : item));
      setNotice({ type: "success", text: updated.is_sale ? `Đã bật sale cho "${product.name}".` : `Đã tắt sale cho "${product.name}".` });
    } catch (err) {
      setNotice({ type: "danger", text: err.message || "Không thể cập nhật trạng thái sale." });
    }
  };

  const startIndex = meta?.from ? meta.from - 1 : 0;

  return (
    <>
      <PageTitle title="Món ăn" />
      {notice && (
        <div className={`alert alert-${notice.type} d-flex justify-content-between align-items-center py-2`}>
          <span>{notice.text}</span>
          <button type="button" className="btn-close" aria-label="Đóng" onClick={() => setNotice(null)} />
        </div>
      )}
      {optionsError && <div className="alert alert-warning py-2">Không tải được danh mục lọc: {optionsError}</div>}

      <div className="card p-3">
        <form className="product-toolbar mb-3" onSubmit={applyFilters}>
          <div className="product-filters">
            <input className="form-control product-filter-keyword" placeholder="Từ khóa..." value={keyword} onChange={(event) => setKeyword(event.target.value)} />
            <select className="form-select product-filter-category" value={categoryId} onChange={changeCategory} aria-label="Lọc theo danh mục">
              <option value="">Tất cả danh mục</option>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
            <select className="form-select product-filter-brand" value={brandId} onChange={changeBrand} aria-label="Lọc theo bếp nấu hoặc thương hiệu">
              <option value="">Tất cả bếp nấu</option>
              {brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}
            </select>
            <select className="form-select product-filter-status" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Lọc theo trạng thái">
              <option value="">Tất cả trạng thái</option>
              <option value="1">Hiển thị</option>
              <option value="0">Ẩn</option>
            </select>
            <button type="submit" className="btn btn-outline-secondary product-filter-submit"><i className="bi bi-funnel me-1" aria-hidden="true" />Lọc</button>
          </div>
          <div className="product-toolbar-actions">
            <Link href="/admin/products/trash" className="btn btn-outline-secondary">Thùng rác</Link>
            <Link href="/admin/products/create" className="btn btn-brand">+ Thêm món</Link>
          </div>
        </form>

        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead><tr><th>#</th><th>Ảnh</th><th>Tên món</th><th>Danh mục</th><th>Bếp nấu</th><th>Giá bán</th><th>Giá sale</th><th>Khuyến mãi</th><th>Kho</th><th>Trạng thái</th><th /></tr></thead>
            <tbody>
              {loading && <tr><td colSpan={11} className="text-center text-muted py-4">Đang tải...</td></tr>}
              {!loading && error && <tr><td colSpan={11} className="text-center py-4"><div className="text-danger mb-2">{error}</div><button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setReloadKey((key) => key + 1)}>Thử lại</button></td></tr>}
              {!loading && !error && items.length === 0 && <tr><td colSpan={11} className="text-center text-muted py-4">Không có món ăn nào</td></tr>}
              {!loading && !error && items.map((product, index) => (
                <tr key={product.id}>
                  <td>{startIndex + index + 1}</td>
                  <td>{product.image ? <Img src={product.image} alt={product.name} className="thumb" /> : <span className="text-muted">—</span>}</td>
                  <td><strong>{product.name}</strong><div className="small text-muted">{product.slug}</div></td>
                  <td>{product.categoryName}</td>
                  <td>{product.brandName}</td>
                  <td>{formatPrice(product.price_buy)}</td>
                  <td>{product.is_sale ? formatPrice(product.price_sale) : "—"}</td>
                  <td>
                    <div className="d-inline-flex align-items-center gap-2">
                      <div className="form-check form-switch mb-0">
                        <input
                          type="checkbox"
                          role="switch"
                          className="form-check-input category-toggle"
                          checked={product.is_sale}
                          aria-label={`${product.is_sale ? "Tắt" : "Bật"} sale cho ${product.name}`}
                          onChange={() => handleToggleSale(product)}
                        />
                      </div>
                      <span className={product.is_sale ? "text-danger fw-semibold" : "text-muted"}>{product.is_sale ? "Đang sale" : "Tắt"}</span>
                    </div>
                  </td>
                  <td>{product.qty}</td>
                  <td>
                    <div className="d-inline-flex align-items-center gap-2">
                      <div className="form-check form-switch mb-0"><input type="checkbox" role="switch" className="form-check-input category-toggle" checked={product.status} aria-label={`${product.status ? "Ẩn" : "Hiển thị"} món ${product.name}`} onChange={() => handleToggleStatus(product)} /></div>
                      <span className={`category-status ${product.status ? "text-success" : "text-muted"}`}>{product.status ? "Hiển thị" : "Đã ẩn"}</span>
                    </div>
                  </td>
                  <td className="text-end text-nowrap">
                    <Link href={`/admin/products/${product.id}/edit`} className="btn btn-outline-primary btn-sm me-1">Sửa</Link>
                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(product)}>Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!error && meta?.total > 0 && <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 gap-2"><small className="text-muted">Hiển thị {meta.from}–{meta.to} / {meta.total} món ăn</small><Pagination meta={meta} onChange={setPage} /></div>}
      </div>
    </>
  );
}
