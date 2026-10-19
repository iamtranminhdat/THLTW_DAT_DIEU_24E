"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { bannerService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";
import Img from "@/components/Img";

export default function BannerTrashPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => { setLoading(true); try { const result = await bannerService.getTrashed({ per_page: 100 }); setRows(result.data); setError(""); } catch (err) { setError(getErrorMessage(err)); } finally { setLoading(false); } }, []);
  useEffect(() => { const timer = window.setTimeout(() => void load(), 0); return () => window.clearTimeout(timer); }, [load]);
  const restore = async (id) => { try { await bannerService.restore(id); await load(); } catch (err) { setError(getErrorMessage(err)); } };
  const forceDelete = async (row) => { if (!window.confirm(`Xóa vĩnh viễn banner “${row.name}”?`)) return; try { await bannerService.forceDelete(row.id); await load(); } catch (err) { setError(getErrorMessage(err)); } };

  return <div className="d-flex flex-column gap-3">
    <div className="d-flex justify-content-between"><h1 className="h4">Thùng rác banner</h1><Link href="/admin/banners" className="btn btn-outline-secondary">Quay lại</Link></div>
    {error && <div className="alert alert-danger">{error}</div>}
    <div className="card p-3 table-responsive"><table className="table align-middle"><thead><tr><th>ID</th><th>Ảnh</th><th>Tên</th><th>Ngày xóa</th><th /></tr></thead><tbody>
      {loading && <tr><td colSpan={5} className="text-center">Đang tải...</td></tr>}
      {!loading && !rows.length && <tr><td colSpan={5} className="text-center">Thùng rác trống</td></tr>}
      {rows.map((row) => <tr key={row.id}><td>{row.id}</td><td>{row.image && <Img src={row.image} alt={row.name} className="thumb wide" />}</td><td>{row.name}</td><td>{row.deleted_at ? new Date(row.deleted_at).toLocaleString("vi-VN") : "—"}</td><td className="text-end"><button className="btn btn-sm btn-outline-success me-2" onClick={() => restore(row.id)}>Khôi phục</button><button className="btn btn-sm btn-outline-danger" onClick={() => forceDelete(row)}>Xóa vĩnh viễn</button></td></tr>)}
    </tbody></table></div>
  </div>;
}
