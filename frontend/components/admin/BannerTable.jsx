"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Img from "@/components/Img";
import { bannerService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function BannerTable() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [position, setPosition] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "", position: "" });
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await bannerService.getAll({ ...filters, page, per_page: 10 });
      setRows(result.data);
      setMeta(result);
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  }, [filters, page]);

  useEffect(() => { const timer = window.setTimeout(() => void load(), 0); return () => window.clearTimeout(timer); }, [load]);

  const apply = (event) => { event.preventDefault(); setPage(1); setFilters({ search: search.trim(), status, position }); };
  const toggle = async (banner) => {
    try { const updated = await bannerService.toggleStatus(banner.id); setRows((current) => current.map((row) => row.id === updated.id ? updated : row)); }
    catch (err) { setNotice({ type: "danger", text: getErrorMessage(err) }); }
  };
  const remove = async (banner) => {
    if (!window.confirm(`Chuyển banner “${banner.name}” vào thùng rác?`)) return;
    try { await bannerService.remove(banner.id); setNotice({ type: "success", text: "Đã chuyển banner vào thùng rác." }); if (rows.length === 1 && page > 1) setPage((current) => current - 1); else await load(); }
    catch (err) { setNotice({ type: "danger", text: getErrorMessage(err) }); }
  };

  return <div className="d-flex flex-column gap-3">
    <div className="d-flex justify-content-between align-items-center"><h1 className="h4 mb-0">Banner</h1><div className="d-flex gap-2"><Link href="/admin/banners/trash" className="btn btn-outline-danger"><Trash2 size={16} className="me-1" />Thùng rác</Link><Link href="/admin/banners/create" className="btn btn-brand"><Plus size={16} className="me-1" />Thêm banner</Link></div></div>
    {notice && <div className={`alert alert-${notice.type} py-2`}>{notice.text}<button className="btn-close float-end" onClick={() => setNotice(null)} aria-label="Đóng" /></div>}
    {error && <div className="alert alert-danger">{error}<button className="btn btn-sm btn-outline-danger ms-2" onClick={load}>Thử lại</button></div>}
    <div className="card p-3">
      <form className="d-flex gap-2 mb-3 flex-wrap" onSubmit={apply}>
        <input className="form-control w-auto" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm banner..." />
        <select className="form-select w-auto" value={position} onChange={(e) => setPosition(e.target.value)}><option value="">Tất cả vị trí</option><option value="slideshow">Slideshow</option><option value="advertise">Quảng cáo</option></select>
        <select className="form-select w-auto" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Tất cả trạng thái</option><option value="1">Hiển thị</option><option value="0">Ẩn</option></select>
        <button className="btn btn-outline-dark">Lọc</button>
      </form>
      <div className="table-responsive"><table className="table align-middle table-hover mb-0">
        <thead><tr><th>ID</th><th>Ảnh</th><th>Tên banner</th><th>Vị trí</th><th>Thứ tự</th><th>Trạng thái</th><th className="text-end">Thao tác</th></tr></thead>
        <tbody>
          {loading && <tr><td colSpan={7} className="text-center py-4 text-muted">Đang tải banner...</td></tr>}
          {!loading && !error && rows.length === 0 && <tr><td colSpan={7} className="text-center py-4 text-muted">Chưa có banner.</td></tr>}
          {!loading && rows.map((banner) => <tr key={banner.id}>
            <td>{banner.id}</td><td>{banner.image ? <Img src={banner.image} alt={banner.name} className="thumb wide" /> : "—"}</td><td>{banner.name}</td><td>{banner.position === "slideshow" ? "Slideshow" : "Quảng cáo"}</td><td>{banner.sort_order}</td>
            <td><div className="form-check form-switch mb-0"><input className="form-check-input" type="checkbox" role="switch" id={`banner-status-${banner.id}`} checked={banner.status} onChange={() => toggle(banner)} aria-label={banner.status ? `Ẩn ${banner.name}` : `Hiển thị ${banner.name}`} /><label className="form-check-label small" htmlFor={`banner-status-${banner.id}`}>{banner.status ? "Hiển thị" : "Đã ẩn"}</label></div></td>
            <td className="text-end text-nowrap"><Link href={`/admin/banners/${banner.id}/edit`} className="btn btn-sm btn-outline-primary me-1" aria-label="Sửa banner"><Pencil size={16} /></Link><button className="btn btn-sm btn-outline-danger" onClick={() => remove(banner)} aria-label="Xóa banner"><Trash2 size={16} /></button></td>
          </tr>)}
        </tbody>
      </table></div>
      {meta && <div className="d-flex justify-content-between align-items-center mt-3"><small className="text-muted">Hiển thị {meta.from ?? 0}–{meta.to ?? 0} / {meta.total} banner</small><div className="btn-group btn-group-sm"><button className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Trước</button><span className="btn btn-outline-secondary disabled">{meta.current_page}/{meta.last_page}</span><button className="btn btn-outline-secondary" disabled={page >= meta.last_page} onClick={() => setPage(page + 1)}>Sau</button></div></div>}
    </div>
  </div>;
}
