"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Eye, LockKeyhole, LockKeyholeOpen } from "lucide-react";
import userService from "@/services/userService";
import { getErrorMessage } from "@/lib/axios";

export default function UserTable() {
  const [users, setUsers] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [statusInput, setStatusInput] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "" });
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await userService.getAll({ ...filters, page });
      setUsers(res.data.data ?? []);
      setPagination(res.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => { void load(); }, [load]);

  const applyFilters = (event) => {
    event.preventDefault();
    setPage(1);
    setFilters({ search: searchInput.trim(), status: statusInput });
  };

  const toggle = async (user) => {
    const action = Number(user.status) === 1 ? "khóa" : "mở khóa";
    if (!window.confirm(`Bạn có chắc muốn ${action} tài khoản ${user.name}?`)) return;
    setBusyId(user.id);
    try {
      const res = await userService.toggleStatus(user.id);
      setNotice({ type: "success", text: res.data.message });
      await load();
    } catch (err) {
      setNotice({ type: "danger", text: getErrorMessage(err) });
    } finally {
      setBusyId(null);
    }
  };

  return <div className="d-flex flex-column gap-3">
    <h1 className="h4 mb-0">Người dùng</h1>
    {notice && <div className={`alert alert-${notice.type} d-flex justify-content-between align-items-center mb-0`} role="status"><span>{notice.text}</span><button type="button" className="btn-close" onClick={() => setNotice(null)} aria-label="Đóng" /></div>}
    {error && <div className="alert alert-danger mb-0">{error}<button type="button" className="btn btn-sm btn-outline-danger ms-3" onClick={load}>Thử lại</button></div>}
    <div className="card p-3">
      <form onSubmit={applyFilters} className="d-flex gap-2 mb-3 flex-wrap">
        <input className="form-control w-auto" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder="Tìm tên, email, số điện thoại..." aria-label="Tìm người dùng" />
        <select className="form-select w-auto" value={statusInput} onChange={(e) => setStatusInput(e.target.value)} aria-label="Lọc trạng thái tài khoản">
          <option value="">Tất cả trạng thái</option><option value="1">Đang hoạt động</option><option value="0">Đã khóa</option>
        </select>
        <button className="btn btn-outline-dark" type="submit">Lọc</button>
      </form>
      <div className="table-responsive">
        <table className="table align-middle table-hover mb-0">
          <thead><tr><th>ID</th><th>Người dùng</th><th>Email</th><th>Điện thoại</th><th>Vai trò</th><th className="text-end">Số đơn</th><th>Ngày tạo</th><th>Trạng thái</th><th className="text-end">Thao tác</th></tr></thead>
          <tbody>
            {loading && <tr><td colSpan={9} className="text-center py-4 text-muted">Đang tải người dùng...</td></tr>}
            {!loading && !error && users.length === 0 && <tr><td colSpan={9} className="text-center py-4 text-muted">Không tìm thấy người dùng.</td></tr>}
            {!loading && users.map((user) => <tr key={user.id}>
              <td className="text-muted">{user.id}</td>
              <td><span className="avatar me-2">{user.name?.charAt(0)?.toUpperCase() || "?"}</span><strong>{user.name}</strong></td>
              <td>{user.email}</td><td>{user.phone || "—"}</td><td>{user.role === "admin" ? "Quản trị viên" : user.role === "user" || user.role === "customer" ? "Người dùng" : user.role || "Người dùng"}</td><td className="text-end">{user.orders_count ?? 0}</td>
              <td>{user.created_at ? new Date(user.created_at).toLocaleDateString("vi-VN") : "—"}</td>
              <td><span className={`badge text-bg-${Number(user.status) === 1 ? "success" : "secondary"}`}>{Number(user.status) === 1 ? "Hoạt động" : "Đã khóa"}</span></td>
              <td className="text-end text-nowrap">
                <Link href={`/admin/users/${user.id}`} className="btn btn-sm btn-outline-primary me-1" title="Chi tiết" aria-label={`Xem chi tiết ${user.name}`}><Eye size={16} /></Link>
                <button type="button" className={`btn btn-sm ${Number(user.status) === 1 ? "btn-outline-danger" : "btn-outline-success"}`} title={Number(user.status) === 1 ? "Khóa người dùng" : "Mở khóa người dùng"} aria-label={Number(user.status) === 1 ? "Khóa người dùng" : "Mở khóa người dùng"} disabled={busyId === user.id} onClick={() => toggle(user)}>
                  {Number(user.status) === 1 ? <LockKeyhole size={16} /> : <LockKeyholeOpen size={16} />}
                </button>
              </td>
            </tr>)}
          </tbody>
        </table>
      </div>
      {pagination && <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mt-3">
        <small className="text-muted">Hiển thị {pagination.from ?? 0}–{pagination.to ?? 0} / {pagination.total ?? 0} người dùng</small>
        <div className="btn-group btn-group-sm" aria-label="Phân trang">
          <button className="btn btn-outline-secondary" disabled={page <= 1 || loading} onClick={() => setPage(page - 1)}>Trước</button>
          <span className="btn btn-outline-secondary disabled">{pagination.current_page ?? page} / {pagination.last_page ?? 1}</span>
          <button className="btn btn-outline-secondary" disabled={page >= (pagination.last_page ?? 1) || loading} onClick={() => setPage(page + 1)}>Sau</button>
        </div>
      </div>}
    </div>
  </div>;
}
