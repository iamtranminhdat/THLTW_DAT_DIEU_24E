"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "../CartContext";
import { useAuth } from "@/components/AuthContext";

const NAV = [["/", "Trang chủ"], ["/products", "Thực đơn"], ["/articles", "Bài viết"], ["/contact", "Liên hệ"]];

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const { user, ready, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };
  return (
    <>
      <header className="topbar site-header py-2">
        <div className="container header-inner d-flex align-items-center justify-content-between gap-3">
          <Link href="/" className="logo" aria-label="Cơm Gia Đình - Trang chủ"><img src="/images/logo.svg" alt="Cơm Gia Đình" /></Link>
          <button
            type="button"
            className="header-menu-toggle"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
          </button>
          <nav className={`site-primary-nav ${menuOpen ? "is-open" : ""}`} aria-label="Điều hướng chính">
            <ul className="navbar-nav">
              {NAV.map(([href, label]) => (
                <li className="nav-item" key={href}>
                  <Link
                    className={`nav-link ${path === href ? "active" : ""}`}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions d-flex align-items-center gap-2">
            <a href="tel:0901234567" className="btn btn-outline-dark header-icon d-none d-lg-inline-flex" aria-label="Gọi 0901 234 567" title="Gọi 0901 234 567">
              <i className="bi bi-telephone"></i>
            </a>
            <Link href="/cart" className="btn btn-outline-dark header-icon position-relative" aria-label={`Giỏ hàng (${count} món)`} title="Giỏ hàng">
              <i className="bi bi-bag"></i>
              <span className="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle">{count}</span>
            </Link>
            {!ready || !user ? (
              <Link href="/login" className="btn btn-outline-dark header-icon" aria-label="Đăng nhập người dùng" title="Đăng nhập người dùng"><i className="bi bi-person-circle"></i></Link>
            ) : user.role === "admin" ? (
              <>
                <Link href="/login" className="btn btn-outline-dark header-icon" aria-label="Đăng nhập người dùng" title="Đăng nhập người dùng"><i className="bi bi-person-plus"></i></Link>
                <Link href="/admin" className="btn btn-brand header-icon" aria-label="Trang quản trị" title="Trang quản trị"><i className="bi bi-speedometer2" /></Link>
                <button type="button" onClick={handleLogout} className="btn btn-outline-dark header-icon" aria-label="Đăng xuất quản trị" title="Đăng xuất quản trị"><i className="bi bi-box-arrow-right" /></button>
              </>
            ) : (
              <>
                <Link href="/profile" className="header-icon user-avatar" aria-label="Hồ sơ cá nhân" title={`Hồ sơ của ${user.name}`}><i className="bi bi-person-circle"></i></Link>
                <button type="button" onClick={handleLogout} className="btn btn-outline-dark header-icon" aria-label="Đăng xuất" title="Đăng xuất"><i className="bi bi-box-arrow-right" /></button>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
