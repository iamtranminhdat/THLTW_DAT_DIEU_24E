import Link from "next/link";
import { Field } from "@/components/site/Cards";

export const metadata = { title: "Đăng ký | Cơm Gia Đình" };

export default function RegisterPage() {
  return (
    <div className="container">
      <div className="auth card p-4 mx-auto my-5">
        <h1 className="h4 mb-3">Đăng ký</h1>
        <div className="row g-3">
          <Field label="Họ và tên" />
          <Field label="Email" type="email" />
          <Field label="Mật khẩu" type="password" />
          <Field label="Nhập lại mật khẩu" type="password" />
        </div>
        <button className="btn btn-brand w-100 mt-4">Tạo tài khoản</button>
        <div className="small text-center mt-3">Đã có tài khoản? <Link href="/dang-nhap">Đăng nhập</Link></div>
      </div>
    </div>
  );
}
