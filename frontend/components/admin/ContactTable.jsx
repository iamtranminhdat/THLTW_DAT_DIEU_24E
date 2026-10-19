"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Eye, EyeOff, Trash2 } from "lucide-react";
import { contactService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function ContactTable() {
  const [rows, setRows] = useState([]); const [search, setSearch] = useState(""); const [status, setStatus] = useState(""); const [filters, setFilters] = useState({ search: "", status: "" });
  const [page, setPage] = useState(1); const [meta, setMeta] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [notice, setNotice] = useState(null);
  const load = useCallback(async () => { setLoading(true); setError(""); try { const result = await contactService.getAll({ ...filters, page, per_page: 10 }); setRows(result.data.data ?? []); setMeta(result.data); } catch (err) { setError(getErrorMessage(err)); } finally { setLoading(false); } }, [filters, page]);
  useEffect(() => { const timer = window.setTimeout(() => void load(), 0); return () => window.clearTimeout(timer); }, [load]);
  const apply = (event) => { event.preventDefault(); setPage(1); setFilters({ search: search.trim(), status }); };
  const toggle = async (contact) => { try { const result = await contactService.toggleRead(contact.id); setRows((current) => current.map((row) => row.id === contact.id ? result.data.data : row)); } catch (err) { setNotice({ type: "danger", text: getErrorMessage(err) }); } };
  const remove = async (contact) => { if (!window.confirm(`Chuyển liên hệ của ${contact.name} vào thùng rác?`)) return; try { await contactService.remove(contact.id); setNotice({ type: "success", text: "Đã chuyển liên hệ vào thùng rác." }); await load(); } catch (err) { setNotice({ type: "danger", text: getErrorMessage(err) }); } };
  return <div className="d-flex flex-column gap-3">
    <div className="d-flex justify-content-between align-items-center"><h1 className="h4 mb-0">Liên hệ</h1><Link href="/admin/contacts/trash" className="btn btn-outline-danger"><Trash2 size={16} className="me-1" />Thùng rác</Link></div>
    {notice && <div className={`alert alert-${notice.type} py-2`}>{notice.text}<button className="btn-close float-end" onClick={() => setNotice(null)} aria-label="Đóng" /></div>}{error && <div className="alert alert-danger">{error}<button className="btn btn-sm btn-outline-danger ms-2" onClick={load}>Thử lại</button></div>}
      <div className="card p-3"><form onSubmit={apply} className="d-flex gap-2 flex-wrap mb-3"><input className="form-control w-auto" placeholder="Tên, email, số điện thoại, tiêu đề..." value={search} onChange={(e) => setSearch(e.target.value)} /><select className="form-select w-auto" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Tất cả trạng thái</option><option value="unread">Chưa xem</option><option value="1">Đã xem</option></select><button className="btn btn-outline-dark">Lọc</button></form>
      <div className="table-responsive"><table className="table align-middle table-hover mb-0"><thead><tr><th>ID</th><th>Người gửi</th><th>Email / Điện thoại</th><th>Tiêu đề</th><th>Ngày gửi</th><th>Trạng thái</th><th className="text-end">Thao tác</th></tr></thead><tbody>
        {loading && <tr><td colSpan={7} className="text-center py-4">Đang tải liên hệ...</td></tr>}{!loading && !error && !rows.length && <tr><td colSpan={7} className="text-center py-4">Chưa có liên hệ.</td></tr>}
        {!loading && rows.map((contact) => <tr key={contact.id} className={Number(contact.status) !== 1 ? "table-warning" : ""}><td>{contact.id}</td><td>{contact.name}</td><td>{contact.email}<br /><small className="text-muted">{contact.phone}</small></td><td>{contact.title || "—"}</td><td>{contact.created_at ? new Date(contact.created_at).toLocaleString("vi-VN") : "—"}</td><td><span className={`badge text-bg-${Number(contact.status) !== 1 ? "danger" : "secondary"}`}>{Number(contact.status) !== 1 ? "Chưa xem" : "Đã xem"}</span></td><td className="text-end text-nowrap"><Link href={`/admin/contacts/${contact.id}`} className="btn btn-sm btn-outline-primary me-1" aria-label="Xem liên hệ"><Eye size={16} /></Link><button className="btn btn-sm btn-outline-secondary me-1" onClick={() => toggle(contact)} title={Number(contact.status) !== 1 ? "Đánh dấu đã xem" : "Đánh dấu chưa xem"}>{Number(contact.status) !== 1 ? <Eye size={16} /> : <EyeOff size={16} />}</button><button className="btn btn-sm btn-outline-danger" onClick={() => remove(contact)} aria-label="Xóa liên hệ"><Trash2 size={16} /></button></td></tr>)}
      </tbody></table></div>
      {meta && <div className="d-flex justify-content-between align-items-center mt-3"><small className="text-muted">Hiển thị {meta.from ?? 0}–{meta.to ?? 0} / {meta.total} liên hệ</small><div className="btn-group btn-group-sm"><button className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Trước</button><span className="btn btn-outline-secondary disabled">{meta.current_page}/{meta.last_page}</span><button className="btn btn-outline-secondary" disabled={page >= meta.last_page} onClick={() => setPage(page + 1)}>Sau</button></div></div>}
    </div>
  </div>;
}
