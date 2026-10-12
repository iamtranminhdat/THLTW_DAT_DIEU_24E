"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import {
  forceDeleteProduct,
  getTrashedProducts,
  restoreProduct,
} from "@/services/productService";

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date(value));
}

export default function TrashedProductsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setItems(await getTrashedProducts());
    } catch (err) {
      setItems([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const restore = async (product) => {
    try {
      await restoreProduct(product.id);
      setNotice({ type: "success", text: `Đã khôi phục “${product.name}”.` });
      await load();
    } catch (err) {
      setNotice({ type: "danger", text: err.message });
    }
  };

  const permanentlyDelete = async (product) => {
    if (
      !window.confirm(
        `Xóa vĩnh viễn “${product.name}”? Thao tác này không thể hoàn tác.`,
      )
    )
      return;
    try {
      await forceDeleteProduct(product.id);
      setNotice({
        type: "success",
        text: `Đã xóa vĩnh viễn “${product.name}”.`,
      });
      await load();
    } catch (err) {
      setNotice({ type: "danger", text: err.message });
    }
  };

  return (
    <>
      <PageTitle title="Thùng rác món ăn" />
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
          <Link href="/admin/products" className="btn btn-outline-secondary">
            ← Quay lại món ăn
          </Link>
        </div>
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Ảnh</th>
                <th>Tên món</th>
                <th>Danh mục</th>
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
                items.map((product, index) => (
                  <tr key={product.id}>
                    <td>{index + 1}</td>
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
                    <td>{formatDate(product.deleted_at)}</td>
                    <td className="text-end text-nowrap">
                      <button
                        type="button"
                        className="btn btn-outline-success btn-sm me-1"
                        onClick={() => restore(product)}
                      >
                        Khôi phục
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => permanentlyDelete(product)}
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
