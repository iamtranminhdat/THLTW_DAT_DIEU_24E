"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { contactService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function ContactTrashPage() {
  const [rows, setRows] = useState([]); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  const load = useCallback(async () => { setLoading(true); try { const result = await contactService.getTrashed({ per_page: 100 }); setRows(result.data.data ?? []); setError(""); } catch (err) { setError(getErrorMessage(err)); } finally { setLoading(false); } }, []);
  useEffect(() => { const timer = window.setTimeout(() => void load(), 0); return () => window.clearTimeout(timer); }, [load]);
  const restore = async (id) => { try { await contactService.restore(id); await load(); } catch (err) { setError(getErrorMessage(err)); } };
  const remove = async (row) => { if (!window.confirm(`Xóa vĩnh viễn liên hệ của ${row.name}?`)) return; try { await contactService.forceDelete(row.id); await load(); } catch (err) { setError(getErrorMessage(err)); } };
  return <div className="d-flex flex-column gap-3"><div className="d-flex justify-content-between"><h1 className="h4">Thùng rác liên hệ</h1><Link href="/admin/contacts" className="btn btn-outline-secondary">Quay lại</Link></div>{error && <div className="alert alert-danger">{error}</div>}<div className="card p-3 table-responsive"><table className="table align-middle"><thead><tr><th>ID</th><th>Người gửi</th><th>Tiêu đề</th><th>Ngày xóa</th><th /></tr></thead><tbody>{loading && <tr><td colSpan={5} className="text-center">Đang tải...</td></tr>}{!loading && !rows.length && <tr><td colSpan={5} className="text-center">Thùng rác trống</td></tr>}{rows.map((row) => <tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.title || "—"}</td><td>{row.deleted_at ? new Date(row.deleted_at).toLocaleString("vi-VN") : "—"}</td><td className="text-end"><button className="btn btn-sm btn-outline-success me-2" onClick={() => restore(row.id)}>Khôi phục</button><button className="btn btn-sm btn-outline-danger" onClick={() => remove(row)}>Xóa vĩnh viễn</button></td></tr>)}</tbody></table></div></div>;
}
