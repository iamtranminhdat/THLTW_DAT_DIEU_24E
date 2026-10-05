"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  ["/admin", "bi-speedometer2", "Tổng quan"], ["/admin/don-hang", "bi-receipt", "Đơn hàng"], ["/admin/san-pham", "bi-basket", "Món ăn"],
  ["/admin/danh-muc", "bi-grid", "Danh mục"], ["/admin/thuong-hieu", "bi-shop", "Bếp nấu"], ["/admin/banner", "bi-images", "Banner"],
  ["/admin/bai-viet", "bi-journal-text", "Bài viết"], ["/admin/nguoi-dung", "bi-people", "Khách hàng"], ["/admin/lien-he", "bi-chat-dots", "Liên hệ"],
];

export default function AdminShell({ children }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href) => (href === "/admin" ? path === href : path.startsWith(href));
  return (
    <div className="adm">
      <aside id="side" className={open ? "open" : ""}>
        <div className="logo text-white px-3 py-3"><i className="bi bi-bowl-rice"></i> Cơm Gia Đình<div className="small opacity-75 fw-normal">Quản trị</div></div>
        <nav>
          {NAV.map(([href, icon, label]) => (
            <Link key={href} href={href} className={isActive(href) ? "active" : ""} onClick={() => setOpen(false)}><i className={`bi ${icon}`}></i> {label}</Link>
          ))}
        </nav>
        <div className="px-3 mt-4"><Link href="/" className="btn btn-sm btn-outline-light w-100"><i className="bi bi-box-arrow-up-right"></i> Xem website</Link></div>
      </aside>
      <div className="content">
        <div className="adm-top d-flex align-items-center gap-3">
          <button className="btn btn-light d-lg-none" onClick={() => setOpen(!open)} aria-label="Mở menu"><i className="bi bi-list"></i></button>
          <div className="flex-grow-1"><input className="form-control w-50 d-none d-md-block" placeholder="Tìm kiếm..." /></div>
          <i className="bi bi-bell fs-5"></i>
          <div className="d-flex align-items-center gap-2"><span className="avatar">QT</span><span className="small d-none d-md-inline">Quản trị viên</span></div>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
