"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/AuthContext";

const NAV = [
  ["/admin", "bi-speedometer2", "Tổng quan"], ["/admin/orders", "bi-receipt", "Đơn hàng"], ["/admin/products", "bi-basket", "Món ăn"],
  ["/admin/categories", "bi-grid", "Danh mục"], ["/admin/brands", "bi-shop", "Bếp nấu"], ["/admin/banners", "bi-images", "Banner"],
  ["/admin/articles", "bi-journal-text", "Bài viết"], ["/admin/users", "bi-people", "Người dùng"], ["/admin/contacts", "bi-chat-dots", "Liên hệ"],
];

export default function AdminShell({ children }) {
  const path = usePathname();
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const isActive = (href) => href === "/admin" ? path === href : path.startsWith(href);

  useEffect(() => {
    if (path === "/admin/login") return;
    if (ready && (!user || user.role !== "admin")) {
      router.replace(`/admin/login?next=${encodeURIComponent(path || "/admin")}`);
    }
  }, [ready, user, path, router]);

  if (path === "/admin/login") return children;

  if (!ready || !user || user.role !== "admin") {
    return <main className="container py-5 text-center">Đang kiểm tra quyền truy cập...</main>;
  }

  const handleLogout = async () => {
    await logout();
    router.replace("/admin/login?next=%2Fadmin");
  };

  return (
    <div className="adm">
      <aside id="side" className={open ? "open" : ""}>
        <div className="admin-brand">
          <span className="admin-brand-mark"><i className="bi bi-bowl-rice" /></span>
          <span className="admin-brand-copy">
            <span className="admin-brand-title">Cơm Gia Đình</span>
            <span className="admin-brand-subtitle">Quản trị</span>
          </span>
        </div>
        <nav>
          {NAV.map(([href, icon, label]) => (
            <Link key={href} href={href} className={isActive(href) ? "active" : ""} onClick={() => setOpen(false)}>
              <i className={`bi ${icon}`} /> {label}
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <Link href="/" className="btn btn-sm btn-outline-light w-100"><i className="bi bi-box-arrow-up-right" /> Xem website</Link>
        </div>
      </aside>
      <div className="content">
        <div className="adm-top d-flex align-items-center gap-3">
          <button type="button" className="btn btn-light d-lg-none" onClick={() => setOpen((value) => !value)} aria-label="Mở menu"><i className="bi bi-list" /></button>
          <div className="flex-grow-1"><input className="form-control w-50 d-none d-md-block" placeholder="Tìm kiếm..." suppressHydrationWarning /></div>
          <i className="bi bi-bell fs-5" />
          <div className="d-flex align-items-center gap-2"><span className="avatar">{user.name?.slice(0, 1)?.toUpperCase() || "QT"}</span><span className="small d-none d-md-inline">{user.name}</span><button type="button" className="btn btn-sm btn-outline-dark" onClick={handleLogout}>Đăng xuất</button></div>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
