"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import Img from "@/components/Img";
import { postService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function PostTable() {
  const [rows, setRows] = useState([]); const [search, setSearch] = useState(""); const [status, setStatus] = useState(""); const [type, setType] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "", post_type: "" }); const [page, setPage] = useState(1); const [meta, setMeta] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [notice, setNotice] = useState(null);
  const load = useCallback(async () => { setLoading(true); setError(""); try { const result = await postService.getAll({ ...filters, page, per_page: 10 }); setRows(result.data); setMeta(result); } catch (err) { setError(getErrorMessage(err)); } finally { setLoading(false); } }, [filters, page]);
  useEffect(() => { const timer = window.setTimeout(() => void load(), 0); return () => window.clearTimeout(timer); }, [load]);
  const apply = (event) => { event.preventDefault(); setPage(1); setFilters({ search: search.trim(), status, post_type: type }); };
  const toggle = async (post) => { try { const updated = await postService.toggleStatus(post.id); setRows((current) => current.map((row) => row.id === updated.id ? updated : row)); } catch (err) { setNotice({ type: "danger", text: getErrorMessage(err) }); } };
  const remove = async (post) => { if (!window.confirm(`Chuyển bài viết “${post.title}” vào thùng rác?`)) return; try { await postService.remove(post.id); setNotice({ type: "success", text: "Đã chuyển bài viết vào thùng rác." }); await load(); } catch (err) { setNotice({ type: "danger", text: getErrorMessage(err) }); } };

  return <div className="d-flex flex-column gap-3">
    <div className="d-flex justify-content-between align-items-center"><h1 className="h4 mb-0">Bài viết</h1><div className="d-flex gap-2"><Link href="/admin/articles/trash" className="btn btn-outline-danger"><Trash2 size={16} className="me-1" />Thùng rác</Link><Link href="/admin/articles/create" className="btn btn-brand"><Plus size={16} className="me-1" />Viết bài mới</Link></div></div>
    {notice && <div className={`alert alert-${notice.type} py-2`}>{notice.text}<button className="btn-close float-end" onClick={() => setNotice(null)} aria-label="Đóng" /></div>}
    {error && <div className="alert alert-danger">{error}<button className="btn btn-sm btn-outline-danger ms-2" onClick={load}>Thử lại</button></div>}
    <div className="card p-3">
      <form onSubmit={apply} className="d-flex gap-2 flex-wrap mb-3"><input className="form-control w-auto" placeholder="Tìm tiêu đề, slug, chủ đề..." value={search} onChange={(e) => setSearch(e.target.value)} /><select className="form-select w-auto" value={type} onChange={(e) => setType(e.target.value)}><option value="">Tất cả loại</option><option value="post">Bài viết</option><option value="page">Trang</option></select><select className="form-select w-auto" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Tất cả trạng thái</option><option value="1">Đang đăng</option><option value="0">Bản nháp/ẩn</option></select><button className="btn btn-outline-dark">Lọc</button></form>
      <div className="table-responsive"><table className="table align-middle table-hover mb-0"><thead><tr><th>ID</th><th>Ảnh</th><th>Tiêu đề</th><th>Chủ đề</th><th>Loại</th><th>Ngày tạo</th><th>Trạng thái</th><th className="text-end">Thao tác</th></tr></thead><tbody>
        {loading && <tr><td colSpan={8} className="text-center py-4">Đang tải bài viết...</td></tr>}{!loading && !error && !rows.length && <tr><td colSpan={8} className="text-center py-4">Chưa có bài viết.</td></tr>}
        {!loading && rows.map((post) => <tr key={post.id}><td>{post.id}</td><td>{post.image ? <Img src={post.image} alt={post.title} className="thumb sm" /> : "—"}</td><td>{post.title}</td><td>{post.topic_name}</td><td>{post.post_type === "page" ? "Trang" : "Bài viết"}</td><td>{post.created_at ? new Date(post.created_at).toLocaleDateString("vi-VN") : "—"}</td><td><div className="form-check form-switch mb-0"><input className="form-check-input" type="checkbox" role="switch" id={`post-status-${post.id}`} checked={post.status} onChange={() => toggle(post)} aria-label={post.status ? `Ẩn ${post.title}` : `Đăng ${post.title}`} /><label className="form-check-label small" htmlFor={`post-status-${post.id}`}>{post.status ? "Đang đăng" : "Đã ẩn"}</label></div></td><td className="text-end text-nowrap"><Link href={`/admin/articles/${post.id}`} className="btn btn-sm btn-outline-dark me-1" title="Xem" aria-label="Xem bài"><Eye size={16} /></Link><Link href={`/admin/articles/${post.id}/edit`} className="btn btn-sm btn-outline-primary me-1" aria-label="Sửa"><Pencil size={16} /></Link><button className="btn btn-sm btn-outline-danger" onClick={() => remove(post)} aria-label="Xóa"><Trash2 size={16} /></button></td></tr>)}
      </tbody></table></div>
      {meta && <div className="d-flex justify-content-between align-items-center mt-3"><small className="text-muted">Hiển thị {meta.from ?? 0}–{meta.to ?? 0} / {meta.total} bài</small><div className="btn-group btn-group-sm"><button className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Trước</button><span className="btn btn-outline-secondary disabled">{meta.current_page}/{meta.last_page}</span><button className="btn btn-outline-secondary" disabled={page >= meta.last_page} onClick={() => setPage(page + 1)}>Sau</button></div></div>}
    </div>
  </div>;
}
