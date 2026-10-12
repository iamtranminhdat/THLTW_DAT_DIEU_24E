"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import {
  deleteCategory,
  getCategoriesPaged,
  toggleCategoryStatus,
} from "@/services/categoryService";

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

export default function CategoryTable({ initialNotice = "" }) {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("");
  const [filters, setFilters] = useState({ keyword: "", status: "" });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(
    initialNotice ? { type: "success", text: initialNotice } : null,
  );
  const [reloadKey, setReloadKey] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getCategoriesPaged({ ...filters, page });
      setItems(result.items);
      setMeta(result.meta);
      if (result.items.length === 0 && page > 1 && result.meta.last_page < page) {
        setPage(result.meta.last_page);
      }
    } catch (err) {
      setError(err.message || "Không tải được danh mục.");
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
    setFilters({ keyword: keyword.trim(), status });
    setPage(1);
  };

  const handleDelete = async (category) => {
    if (!window.confirm(`Chuyển danh mục "${category.name}" vào thùng rác?`)) return;

    try {
      await deleteCategory(category.id);
      setNotice({ type: "success", text: `Đã chuyển "${category.name}" vào thùng rác.` });
      setReloadKey((key) => key + 1);
    } catch (err) {
      setNotice({ type: "danger", text: err.message || "Không thể xóa danh mục." });
    }
  };

  const handleToggleStatus = async (category) => {
    try {
      const updated = await toggleCategoryStatus(category.id);
      setItems((current) => current.map((item) => item.id === updated.id ? updated : item));
      setNotice({ type: "success", text: `Đã cập nhật trạng thái "${category.name}".` });
    } catch (err) {
      setNotice({ type: "danger", text: err.message || "Không thể cập nhật trạng thái." });
    }
  };

  const startIndex = meta?.from ? meta.from - 1 : 0;

  return (
    <>
      <PageTitle title="Danh mục" />

      {notice && (
        <div className={`alert alert-${notice.type} d-flex justify-content-between align-items-center py-2`}>
          <span>{notice.text}</span>
          <button type="button" className="btn-close" aria-label="Đóng" onClick={() => setNotice(null)} />
        </div>
      )}

      <div className="card p-3">
        <form className="d-flex flex-wrap gap-2 justify-content-between mb-3" onSubmit={applyFilters}>
          <div className="d-flex flex-wrap gap-2">
            <input
              className="form-control"
              style={{ width: 240 }}
              placeholder="Từ khóa..."
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
            <select
              className="form-select"
              style={{ width: 200 }}
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="1">Hiển thị</option>
              <option value="0">Ẩn</option>
            </select>
            <button type="submit" className="btn btn-outline-secondary">Lọc</button>
          </div>
          <div className="d-flex gap-2">
            <Link href="/admin/categories/trash" className="btn btn-outline-secondary">Thùng rác</Link>
            <Link href="/admin/categories/create" className="btn btn-brand">+ Thêm danh mục</Link>
          </div>
        </form>

        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr><th>#</th><th>Ảnh</th><th>Tên danh mục</th><th>Đường dẫn</th><th>Số món</th><th>Thứ tự</th><th>Trạng thái</th><th /></tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={8} className="text-center text-muted py-4">Đang tải...</td></tr>}
              {!loading && error && (
                <tr><td colSpan={8} className="text-center py-4">
                  <div className="text-danger mb-2">{error}</div>
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setReloadKey((key) => key + 1)}>Thử lại</button>
                </td></tr>
              )}
              {!loading && !error && items.length === 0 && <tr><td colSpan={8} className="text-center text-muted py-4">Không có danh mục nào</td></tr>}
              {!loading && !error && items.map((category, index) => (
                <tr key={category.id}>
                  <td>{startIndex + index + 1}</td>
                  <td>{category.image ? <Img src={category.image} alt={category.name} className="thumb" /> : <span className="text-muted">—</span>}</td>
                  <td>
                    {category.parent_id ? (
                      <span className="d-inline-flex align-items-center gap-2 ps-3" title={`Danh mục con của ${category.parent?.name ?? "danh mục cha"}`}>
                        <span className="text-muted" aria-hidden="true">↳</span>{category.name}
                      </span>
                    ) : <strong>{category.name}</strong>}
                  </td>
                  <td>{category.slug}</td>
                  <td>{category.productCount}</td>
                  <td>{category.order}</td>
                  <td>
                    <div className="d-inline-flex align-items-center gap-2">
                      <div className="form-check form-switch mb-0">
                        <input
                          type="checkbox"
                          role="switch"
                          className="form-check-input category-toggle"
                          checked={category.status}
                          aria-label={`${category.status ? "Ẩn" : "Hiển thị"} danh mục ${category.name}`}
                          onChange={() => handleToggleStatus(category)}
                        />
                      </div>
                      <span className={`category-status ${category.status ? "text-success" : "text-muted"}`}>
                        {category.status ? "Hiển thị" : "Đã ẩn"}
                      </span>
                    </div>
                  </td>
                  <td className="text-end text-nowrap">
                    <Link href={`/admin/categories/${category.id}/edit`} className="btn btn-outline-primary btn-sm me-1">Sửa</Link>
                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(category)}>Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!error && meta?.total > 0 && (
          <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 gap-2">
            <small className="text-muted">Hiển thị {meta.from}–{meta.to} / {meta.total} danh mục</small>
            <Pagination meta={meta} onChange={setPage} />
          </div>
        )}
      </div>
    </>
  );
}
