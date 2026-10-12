"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import { getCategories } from "@/services/categoryService";
import {
  deleteProduct,
  getProductsPaged,
  toggleProductStatus,
} from "@/services/productService";

const PER_PAGE = 10;
const money = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0,
});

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
        <button
          className="page-link"
          type="button"
          disabled={current === 1}
          onClick={() => onChange(current - 1)}
          aria-label="Trang trước"
        >
          &laquo;
        </button>
      </li>
      {pages.map((page, index) =>
        page === "…" ? (
          <li className="page-item disabled" key={`dots-${index}`}>
            <span className="page-link">…</span>
          </li>
        ) : (
          <li
            className={`page-item ${page === current ? "active" : ""}`}
            key={page}
          >
            <button
              className="page-link"
              type="button"
              onClick={() => onChange(page)}
            >
              {page}
            </button>
          </li>
        ),
      )}
      <li className={`page-item ${current === last ? "disabled" : ""}`}>
        <button
          className="page-link"
          type="button"
          disabled={current === last}
          onClick={() => onChange(current + 1)}
          aria-label="Trang sau"
        >
          &raquo;
        </button>
      </li>
    </ul>
  );
}

export default function AdminProductsPage() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);
  const requestId = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(keyword.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [keyword]);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    setError("");
    try {
      const result = await getProductsPaged({
        page,
        perPage: PER_PAGE,
        keyword: search,
        status,
        categoryId,
      });
      if (id !== requestId.current) return;
      if (result.items.length === 0 && result.meta.current_page > 1) {
        setPage(result.meta.last_page || 1);
        return;
      }
      setItems(result.items);
      setMeta(result.meta);
    } catch (err) {
      if (id !== requestId.current) return;
      setItems([]);
      setMeta(null);
      setError(err.message);
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [page, search, status, categoryId]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const handleDelete = async (product) => {
    if (!window.confirm(`Chuyển món “${product.name}” vào thùng rác?`)) return;
    try {
      await deleteProduct(product.id);
      setNotice({
        type: "success",
        text: `Đã chuyển “${product.name}” vào thùng rác.`,
      });
      await load();
    } catch (err) {
      setNotice({ type: "danger", text: err.message });
    }
  };

  const handleToggle = async (product) => {
    try {
      await toggleProductStatus(product.id);
      await load();
    } catch (err) {
      setNotice({ type: "danger", text: err.message });
    }
  };

  const startIndex = meta?.from ? meta.from - 1 : 0;

  return (
    <>
      <PageTitle
        title="Món ăn"
        action={{ href: "/admin/products/create", label: "Thêm món" }}
      />
      {notice && (
        <div
          className={`alert alert-${notice.type} d-flex justify-content-between align-items-center py-2`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            className="btn-close"
            aria-label="Đóng"
            onClick={() => setNotice(null)}
          />
        </div>
      )}

      <div className="card p-3">
        <div className="d-flex flex-wrap gap-2 justify-content-between mb-3">
          <div className="d-flex flex-wrap gap-2">
            <input
              className="form-control"
              style={{ width: 260 }}
              placeholder="Từ khóa..."
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
            <select
              className="form-select"
              style={{ width: 190 }}
              value={categoryId}
              onChange={(event) => {
                setCategoryId(event.target.value);
                setPage(1);
              }}
            >
              <option value="">Tất cả danh mục</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <select
              className="form-select"
              style={{ width: 190 }}
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="1">Hiển thị</option>
              <option value="0">Ẩn</option>
            </select>
          </div>
          <Link
            href="/admin/products/trash"
            className="btn btn-outline-secondary"
          >
            Thùng rác
          </Link>
        </div>

        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Ảnh</th>
                <th>Tên món</th>
                <th>Danh mục</th>
                <th>Giá vốn</th>
                <th>Giá bán</th>
                <th>Kho</th>
                <th>Trạng thái</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={9} className="text-center text-muted py-4">
                    Đang tải...
                  </td>
                </tr>
              )}
              {!loading && error && (
                <tr>
                  <td colSpan={9} className="text-center py-4">
                    <div className="text-danger mb-2">{error}</div>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm"
                      onClick={load}
                    >
                      Thử lại
                    </button>
                  </td>
                </tr>
              )}
              {!loading && !error && items.length === 0 && (
                <tr>
                  <td colSpan={9} className="text-center text-muted py-4">
                    Không có món ăn nào
                  </td>
                </tr>
              )}
              {!loading &&
                !error &&
                items.map((product, index) => (
                  <tr key={product.id}>
                    <td>{startIndex + index + 1}</td>
                    <td>
                      {product.image ? (
                        <Img
                          src={product.image}
                          alt={product.name}
                          className="thumb sm"
                        />
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td>{product.name}</td>
                    <td>{product.categoryName}</td>
                    <td>{money.format(product.price_buy)}</td>
                    <td>
                      {product.price_sale
                        ? money.format(product.price_sale)
                        : "—"}
                    </td>
                    <td>{product.qty}</td>
                    <td>
                      <div className="d-inline-flex align-items-center gap-2">
                        <div className="form-check form-switch mb-0">
                          <input
                            type="checkbox"
                            role="switch"
                            className="form-check-input category-toggle"
                            checked={product.status}
                            aria-label={`${product.status ? "Ẩn" : "Hiển thị"} món ${product.name}`}
                            onChange={() => handleToggle(product)}
                          />
                        </div>
                        <span className={product.status ? "text-success" : "text-muted"}>
                          {product.status ? "Hiển thị" : "Đã ẩn"}
                        </span>
                      </div>
                    </td>
                    <td className="text-end text-nowrap">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="btn btn-outline-primary btn-sm me-1"
                        aria-label={`Sửa ${product.name}`}
                        title="Sửa"
                      >
                        <i className="bi bi-pencil" />
                      </Link>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        aria-label={`Xóa ${product.name}`}
                        title="Chuyển vào thùng rác"
                        onClick={() => handleDelete(product)}
                      >
                        <i className="bi bi-trash" />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {!error && meta?.total > 0 && (
          <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 gap-2">
            <small className="text-muted">
              Hiển thị {meta.from}–{meta.to} / {meta.total} món ăn
            </small>
            <Pagination meta={meta} onChange={setPage} />
          </div>
        )}
      </div>
    </>
  );
}
