"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../CartContext";
import { categories } from "@/lib/data";

const NAV = [["/", "Trang chủ"], ["/san-pham", "Thực đơn"], ["/bai-viet", "Bài viết"], ["/lien-he", "Liên hệ"]];

export default function Header() {
  const path = usePathname();
  const { count } = useCart();
  return (
    <>
      <div className="topbar py-2">
        <div className="container d-flex flex-wrap align-items-center gap-3">
          <Link href="/" className="logo"><i className="bi bi-bowl-rice"></i> Cơm Gia Đình</Link>
          <form className="flex-grow-1 search" action="/san-pham">
            <div className="input-group">
              <input className="form-control" name="q" placeholder="Tìm món: thịt kho, cá kho tộ, combo..." />
              <button className="btn btn-brand"><i className="bi bi-search"></i></button>
            </div>
          </form>
          <span className="small d-none d-lg-block"><i className="bi bi-telephone"></i> 0901 234 567</span>
          <Link href="/gio-hang" className="btn btn-outline-dark position-relative">
            <i className="bi bi-bag"></i> Giỏ hàng
            <span className="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle">{count}</span>
          </Link>
          <Link href="/dang-nhap" className="btn btn-link text-dark"><i className="bi bi-person-circle"></i> Đăng nhập</Link>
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
                  {categories.map((c) => <li key={c.id}><Link className="dropdown-item" href="/san-pham">{c.name}</Link></li>)}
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
