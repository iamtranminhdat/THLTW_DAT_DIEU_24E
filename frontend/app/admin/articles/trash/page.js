"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Img from "@/components/Img";
import { postService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function ArticleTrashPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await postService.getTrashed({ per_page: 100 });
      setRows(result.data);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const restore = async (id) => {
    try { await postService.restore(id); await load(); }
    catch (err) { setError(getErrorMessage(err)); }
  };
  const forceDelete = async (row) => {
    if (!window.confirm(`Xóa vĩnh viễn bài viết “${row.title}”?`)) return;
    try { await postService.forceDelete(row.id); await load(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  return <div className="d-flex flex-column gap-3">
    <div className="d-flex justify-content-between"><h1 className="h4">Thùng rác bài viết</h1><Link href="/admin/articles" className="btn btn-outline-secondary">Quay lại</Link></div>
    {error && <div className="alert alert-danger">{error}</div>}
    <div className="card p-3 table-responsive"><table className="table align-middle">
      <thead><tr><th>ID</th><th>Ảnh</th><th>Tiêu đề</th><th>Loại</th><th>Ngày xóa</th><th /></tr></thead>
      <tbody>
        {loading && <tr><td colSpan={6} className="text-center">Đang tải...</td></tr>}
        {!loading && !rows.length && <tr><td colSpan={6} className="text-center">Thùng rác trống</td></tr>}
        {rows.map((row) => <tr key={row.id}>
          <td>{row.id}</td><td>{row.image && <Img src={row.image} alt={row.title} className="thumb wide" />}</td>
          <td>{row.title}</td><td>{row.post_type === "page" ? "Trang" : "Bài viết"}</td>
          <td>{row.deleted_at ? new Date(row.deleted_at).toLocaleString("vi-VN") : "—"}</td>
          <td className="text-end"><button className="btn btn-sm btn-outline-success me-2" onClick={() => restore(row.id)}>Khôi phục</button><button className="btn btn-sm btn-outline-danger" onClick={() => forceDelete(row)}>Xóa vĩnh viễn</button></td>
        </tr>)}
      </tbody>
    </table></div>
  </div>;
}
