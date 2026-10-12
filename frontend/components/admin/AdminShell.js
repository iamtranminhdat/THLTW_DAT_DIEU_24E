"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  ["/admin", "bi-speedometer2", "Tổng quan"], ["/admin/orders", "bi-receipt", "Đơn hàng"], ["/admin/products", "bi-basket", "Món ăn"],
  ["/admin/categories", "bi-grid", "Danh mục"], ["/admin/brands", "bi-shop", "Bếp nấu"], ["/admin/banner", "bi-images", "Banner"],
  ["/admin/articles", "bi-journal-text", "Bài viết"], ["/admin/users", "bi-people", "Khách hàng"], ["/admin/contacts", "bi-chat-dots", "Liên hệ"],
];

export default function AdminShell({ children }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href) => href === "/admin" ? path === href : path.startsWith(href);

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
          <div className="d-flex align-items-center gap-2"><span className="avatar">QT</span><span className="small d-none d-md-inline">Quản trị viên</span></div>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
