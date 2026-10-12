"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

import brandService from "@/services/brandServices";
import { getErrorMessage } from "@/lib/axios";

export default function BrandTable({ initialNotice = "" }) {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [statusInput, setStatusInput] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "" });
  const [total, setTotal] = useState(0);
  const [notice, setNotice] = useState(
    initialNotice ? { type: "success", text: initialNotice } : null
  );
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    brandService
      .getAll(filters)
      .then((res) => {
        if (!ignore) {
          setBrands(res.data.data);
          setTotal(res.data.total ?? res.data.data.length);
        }
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [filters, reloadKey]);

  const handleFilter = (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setFilters({ search: searchInput.trim(), status: statusInput });
  };

  const handleDelete = async (brand) => {
    if (!window.confirm(`Xóa thương hiệu "${brand.name}"?`)) return;

    try {
      setDeletingId(brand.id);
      const res = await brandService.remove(brand.id);
      setNotice({ type: "success", text: res.data.message });
      setLoading(true);
      setError("");
      setReloadKey((k) => k + 1); // tải lại bảng
    } catch (err) {
      setNotice({ type: "error", text: getErrorMessage(err) });
    } finally {
      setDeletingId(null);
    }
  };


  if (loading) {
    return <p className="text-muted small mb-0">Đang tải thương hiệu...</p>;
  }

  if (error) {
    return <div className="alert alert-danger mb-0">{error}</div>;
  }

  return (
    <div className="d-flex flex-column gap-3">
      {notice && (
        <div
          className={`alert ${notice.type === "success" ? "alert-success" : "alert-danger"
            } d-flex justify-content-between align-items-center mb-0`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            className="btn-close"
            onClick={() => setNotice(null)}
            aria-label="Đóng"
          />
        </div>
      )}

      <div className="card p-3">
        <form onSubmit={handleFilter} className="d-flex gap-2 mb-3 flex-wrap">
          <input
            className="form-control w-auto"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Từ khóa..."
            aria-label="Tìm thương hiệu theo tên hoặc slug"
          />
          <select
            className="form-select w-auto"
            value={statusInput}
            onChange={(event) => setStatusInput(event.target.value)}
            aria-label="Lọc theo trạng thái"
          >
            <option value="">Tất cả trạng thái</option>
            <option value="1">Hiển thị</option>
            <option value="0">Đã ẩn</option>
          </select>
          <button type="submit" className="btn btn-outline-dark">Lọc</button>
        </form>
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên thương hiệu</th>
                <th>Hình ảnh</th>
                <th>Slug</th>
                <th className="text-end">Số SP</th>
                <th className="text-end">Thứ tự</th>
                <th>Trạng thái</th>
                <th className="text-end">Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {brands.map((brand) => {
                const imageSrc = brand.image
                  ? brand.image.startsWith("/")
                    ? brand.image
                    : `/images/brands/${brand.image}`
                  : "";

                return (
                  <tr key={brand.id}>
                    <td className="text-muted">{brand.id}</td>

                    <td>
                      <span className="fw-semibold">{brand.name}</span>
                    </td>

                    <td>
                      {imageSrc ? (
                        <img
                          src={imageSrc}
                          alt={`Ảnh thương hiệu ${brand.name}`}
                          width={56}
                          height={56}
                          className="rounded border bg-white p-1"
                          style={{ objectFit: "contain" }}
                        />
                      ) : (
                        <span className="text-muted small">Chưa có ảnh</span>
                      )}
                    </td>

                    <td className="text-muted">{brand.slug}</td>
                    <td className="text-end">{brand.products_count ?? 0}</td>
                    <td className="text-end">{brand.sort_order}</td>

                    <td>
                      <span
                        className={`badge text-bg-${Number(brand.status) === 1 ? "success" : "secondary"
                          }`}
                      >
                        {Number(brand.status) === 1 ? "Hiện" : "Ẩn"}
                      </span>
                    </td>

                    <td className="text-end text-nowrap">
                      <div className="d-inline-flex gap-2">
                        <Link
                          href={`/admin/brands/${brand.id}/edit`}
                          className="btn btn-sm btn-outline-primary"
                          aria-label={`Sửa ${brand.name}`}
                        >
                          <Pencil size={16} />
                        </Link>

                        <button
                          onClick={() => handleDelete(brand)}
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          aria-label={`Xóa ${brand.name}`}
                          disabled={deletingId === brand.id}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>

                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {brands.length === 0 && (
          <p className="text-muted text-center py-4 mb-0">
            Chưa có thương hiệu nào.
          </p>
        )}
      </div>

      <p className="text-muted small mb-0">
        Tổng cộng {total} thương hiệu
      </p>
    </div>
  );
}
