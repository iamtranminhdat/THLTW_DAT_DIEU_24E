"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Trash2 } from "lucide-react";
import brandService from "@/services/brandServices";
import { getErrorMessage } from "@/lib/axios";

export default function BrandTrashTable() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);
  const [restoringId, setRestoringId] = useState(null);
  const [permanentDeleteId, setPermanentDeleteId] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [statusInput, setStatusInput] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "" });
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError("");
    brandService
      .getTrash(filters)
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
  }, [filters]);

  const handleFilter = (event) => {
    event.preventDefault();
    setFilters({ search: searchInput.trim(), status: statusInput });
  };

  const handleRestore = async (brand) => {
    try {
      setRestoringId(brand.id);
      const res = await brandService.restore(brand.id);
      setNotice({ type: "success", text: res.data.message });
      setBrands((current) => current.filter((item) => item.id !== brand.id));
      setTotal((current) => Math.max(0, current - 1));
    } catch (err) {
      setNotice({ type: "error", text: getErrorMessage(err) });
    } finally {
      setRestoringId(null);
    }
  };

  const handlePermanentDelete = async (brand) => {
    if (
      !window.confirm(
        `Xóa vĩnh viễn thương hiệu "${brand.name}" và hình ảnh của thương hiệu? Thao tác này không thể hoàn tác.`
      )
    ) {
      return;
    }

    try {
      setPermanentDeleteId(brand.id);
      const res = await brandService.forceDelete(brand.id);
      setNotice({ type: "success", text: res.data.message });
      setBrands((current) => current.filter((item) => item.id !== brand.id));
      setTotal((current) => Math.max(0, current - 1));
    } catch (err) {
      setNotice({ type: "error", text: getErrorMessage(err) });
    } finally {
      setPermanentDeleteId(null);
    }
  };

  if (loading) {
    return <p className="text-muted small mb-0">Đang tải thùng rác...</p>;
  }

  if (error) {
    return <div className="alert alert-danger mb-0">{error}</div>;
  }

  return (
    <div className="d-flex flex-column gap-3">
      {notice && (
        <div
          className={`alert ${notice.type === "success" ? "alert-success" : "alert-danger"} d-flex justify-content-between align-items-center mb-0`}
          role="status"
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
                <th>Slug</th>
                <th>Trạng thái</th>
                <th>Ngày xóa</th>
                <th className="text-end">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {brands.map((brand) => (
                <tr key={brand.id}>
                  <td className="text-muted">{brand.id}</td>
                  <td className="fw-semibold">{brand.name}</td>
                  <td className="text-muted">{brand.slug}</td>
                  <td>
                    <span className={`badge text-bg-${Number(brand.status) === 1 ? "success" : "secondary"}`}>
                      {Number(brand.status) === 1 ? "Hiện" : "Ẩn"}
                    </span>
                  </td>
                  <td>
                    {brand.deleted_at
                      ? new Date(brand.deleted_at).toLocaleString("vi-VN")
                      : "—"}
                  </td>
                  <td className="text-end text-nowrap">
                    <div className="d-inline-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-success d-inline-flex align-items-center gap-2"
                        onClick={() => handleRestore(brand)}
                        disabled={restoringId === brand.id || permanentDeleteId === brand.id}
                      >
                        <RotateCcw size={15} aria-hidden="true" />
                        Khôi phục
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-2"
                        onClick={() => handlePermanentDelete(brand)}
                        disabled={permanentDeleteId === brand.id || restoringId === brand.id}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                        Xóa vĩnh viễn
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {brands.length === 0 && (
          <p className="text-muted text-center py-4 mb-0">
            Thùng rác đang trống.
          </p>
        )}
      </div>
      <p className="text-muted small mb-0">
        {total} thương hiệu trong thùng rác
      </p>
    </div>
  );
}
