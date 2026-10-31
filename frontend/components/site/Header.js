"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useCart } from "../CartContext";
import { useAuth } from "@/components/AuthContext";
import { categories } from "@/lib/data";

const NAV = [["/", "Trang chủ"], ["/products", "Thực đơn"], ["/articles", "Bài viết"], ["/contact", "Liên hệ"]];

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const { user, ready, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };
  return (
    <>
      <div className="topbar py-2">
        <div className="container header-inner d-flex align-items-center gap-3">
          <Link href="/" className="logo"><i className="bi bi-bowl-rice"></i> Cơm Gia Đình</Link>
          <form className="flex-grow-1 search" action="/products">
            <div className="input-group">
              <input className="form-control" name="q" placeholder="Tìm món: thịt kho, cá kho tộ, combo..." suppressHydrationWarning />
              <button className="btn btn-brand" suppressHydrationWarning><i className="bi bi-search"></i></button>
            </div>
          </form>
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
            <div className="header-actions d-flex align-items-center gap-2">
              <Link href="/login" className="btn btn-outline-dark header-icon" aria-label="Đăng nhập người dùng" title="Đăng nhập người dùng"><i className="bi bi-person-plus"></i></Link>
              <Link href="/admin" className="btn btn-brand header-icon" aria-label="Trang quản trị" title="Trang quản trị"><i className="bi bi-speedometer2" /></Link>
              <button type="button" onClick={handleLogout} className="btn btn-outline-dark header-icon" aria-label="Đăng xuất quản trị" title="Đăng xuất quản trị"><i className="bi bi-box-arrow-right" /></button>
            </div>
          ) : (
            <div className="header-actions d-flex align-items-center gap-2">
              <Link href="/profile" className="header-icon user-avatar" aria-label="Hồ sơ cá nhân" title={`Hồ sơ của ${user.name}`}><i className="bi bi-person-circle"></i></Link>
              <button type="button" onClick={handleLogout} className="btn btn-outline-dark header-icon" aria-label="Đăng xuất" title="Đăng xuất"><i className="bi bi-box-arrow-right" /></button>
            </div>
          )}
        </div>
      </div>
      <nav className="navbar navbar-expand-lg mainnav">
        <div className="container">
          <button className="navbar-toggler border-0 text-white" data-bs-toggle="collapse" data-bs-target="#nv"><i className="bi bi-list fs-3"></i></button>
          <div className="collapse navbar-collapse" id="nv">
            <ul className="navbar-nav">
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#" role="button"><i className="bi bi-grid"></i> Danh mục</a>
                <ul className="dropdown-menu">
                  {categories.map((c) => <li key={c.id}><Link className="dropdown-item" href="/products">{c.name}</Link></li>)}
                </ul>
              </li>
              {NAV.map(([href, label]) => (
                <li className="nav-item" key={href}><Link className={`nav-link ${path === href ? "active" : ""}`} href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
