"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { reviewService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function ReviewTable() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [visibility, setVisibility] = useState("");
  const [filters, setFilters] = useState({ search: "", visibility: "" });
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await reviewService.getAll({ ...filters, page, per_page: 10 });
      setRows(result.data.data ?? []);
      setMeta(result.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const apply = (event) => {
    event.preventDefault();
    setPage(1);
    setFilters({ search: search.trim(), visibility });
  };

  const toggleVisibility = async (review) => {
    setBusyId(review.id);
    setNotice(null);
    try {
      const result = await reviewService.toggleVisibility(review.id);
      if ((filters.visibility === "visible" && !result.data.data.is_visible) || (filters.visibility === "hidden" && result.data.data.is_visible)) {
        await load();
      } else {
        setRows((current) => current.map((row) => row.id === review.id ? result.data.data : row));
      }
      setNotice({ type: "success", text: result.data.message });
    } catch (err) {
      setNotice({ type: "danger", text: getErrorMessage(err) });
    } finally {
      setBusyId(null);
    }
  };

  return <div className="d-flex flex-column gap-3">
    <h1 className="h4 mb-0">Quản lý đánh giá</h1>
    {notice && <div className={`alert alert-${notice.type} py-2`} role="status">{notice.text}<button type="button" className="btn-close float-end" onClick={() => setNotice(null)} aria-label="Đóng" /></div>}
    {error && <div className="alert alert-danger">{error}<button type="button" className="btn btn-sm btn-outline-danger ms-2" onClick={load}>Thử lại</button></div>}
    <div className="card p-3">
      <form onSubmit={apply} className="admin-filterbar mb-3">
        <input className="form-control" placeholder="Tìm đánh giá, khách hàng hoặc món ăn..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Tìm đánh giá" />
        <select className="form-select" value={visibility} onChange={(event) => setVisibility(event.target.value)} aria-label="Lọc trạng thái hiển thị">
          <option value="">Tất cả trạng thái</option><option value="visible">Đang hiển thị</option><option value="hidden">Đã ẩn</option>
        </select>
        <button type="submit" className="btn btn-outline-dark">Lọc</button>
      </form>
      <div className="table-responsive"><table className="table align-middle table-hover mb-0">
        <thead><tr><th>ID</th><th>Khách hàng</th><th>Món ăn</th><th>Đánh giá</th><th>Ngày gửi</th><th>Trạng thái</th><th className="text-end">Thao tác</th></tr></thead>
        <tbody>
          {loading && <tr><td colSpan={7} className="text-center py-4 text-muted">Đang tải đánh giá...</td></tr>}
          {!loading && !error && rows.length === 0 && <tr><td colSpan={7} className="text-center py-4 text-muted">Chưa có đánh giá phù hợp.</td></tr>}
          {!loading && rows.map((review) => <tr key={review.id}>
            <td className="text-muted">{review.id}</td>
            <td><span className="fw-semibold">{review.user?.name ?? "Tài khoản đã xóa"}</span><div className="small text-muted">{review.user?.email}</div></td>
            <td>{review.product?.name ?? "Món ăn đã xóa"}</td>
            <td><span className="text-warning text-nowrap" aria-label={`${review.rating} trên 5 sao`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span><div className="small text-muted review-excerpt">{review.comment}</div></td>
            <td className="text-nowrap">{review.created_at ? new Date(review.created_at).toLocaleDateString("vi-VN") : "—"}</td>
            <td><span className={`badge text-bg-${review.is_visible ? "success" : "secondary"}`}>{review.is_visible ? "Đang hiện" : "Đã ẩn"}</span></td>
            <td className="text-end text-nowrap"><Link href={`/admin/reviews/${review.id}`} className="btn btn-sm btn-outline-primary me-1" aria-label="Xem chi tiết đánh giá"><Eye size={16} /></Link><button type="button" className="btn btn-sm btn-outline-secondary" disabled={busyId === review.id} onClick={() => toggleVisibility(review)} title={review.is_visible ? "Ẩn đánh giá" : "Hiện đánh giá"} aria-label={review.is_visible ? "Ẩn đánh giá" : "Hiện đánh giá"}>{review.is_visible ? <EyeOff size={16} /> : <Eye size={16} />}</button></td>
          </tr>)}
        </tbody>
      </table></div>
      {meta && <div className="d-flex justify-content-between align-items-center mt-3"><small className="text-muted">Hiển thị {meta.from ?? 0}–{meta.to ?? 0} / {meta.total} đánh giá</small><div className="btn-group btn-group-sm"><button type="button" className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Trước</button><span className="btn btn-outline-secondary disabled">{meta.current_page}/{meta.last_page}</span><button type="button" className="btn btn-outline-secondary" disabled={page >= meta.last_page} onClick={() => setPage(page + 1)}>Sau</button></div></div>}
    </div>
  </div>;
}
