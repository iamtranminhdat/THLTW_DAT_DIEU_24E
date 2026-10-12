"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import {
  getTrashedCategories,
  restoreCategory,
  forceDeleteCategory,
} from "@/services/categoryService";

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date(value));
}

export default function TrashedCategoriesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null); // { type, text }

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setItems(await getTrashedCategories());
    } catch (err) {
      setItems([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleRestore = async (c) => {
    try {
      await restoreCategory(c.id);
      setNotice({ type: "success", text: `Đã khôi phục "${c.name}"` });
      load();
    } catch (err) {
      setNotice({ type: "danger", text: err.message });
    }
  };

  const handleForceDelete = async (c) => {
    if (
      !window.confirm(
        `Xóa vĩnh viễn "${c.name}"? Hành động này không thể hoàn tác.`,
      )
    )
      return;

    try {
      await forceDeleteCategory(c.id);
      setNotice({ type: "success", text: `Đã xóa vĩnh viễn "${c.name}"` });
      load();
    } catch (err) {
      setNotice({ type: "danger", text: err.message });
    }
  };

  return (
    <>
      <PageTitle title="Thùng rác danh mục" />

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
        <div className="mb-3">
          <Link href="/admin/categories" className="btn btn-outline-secondary">
            ← Quay lại danh mục
          </Link>
        </div>

        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Ảnh</th>
                <th>Tên danh mục</th>
                <th>Đường dẫn</th>
                <th>Ngày xóa</th>
                <th />
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-4">
                    Đang tải...
                  </td>
                </tr>
              )}

              {!loading && error && (
                <tr>
                  <td colSpan={6} className="text-center py-4">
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
                  <td colSpan={6} className="text-center text-muted py-4">
                    Thùng rác trống
                  </td>
                </tr>
              )}

              {!loading &&
                !error &&
                items.map((c, i) => (
                  <tr key={c.id}>
                    <td>{i + 1}</td>
                    <td>
                      {c.image ? (
                        <Img src={c.image} className="thumb" />
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td>{c.name}</td>
                    <td>{c.slug}</td>
                    <td>{formatDate(c.deleted_at)}</td>
                    <td className="text-end text-nowrap">
                      <button
                        type="button"
                        className="btn btn-outline-success btn-sm me-1"
                        onClick={() => handleRestore(c)}
                      >
                        Khôi phục
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleForceDelete(c)}
                      >
                        Xóa vĩnh viễn
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
