import Link from "next/link";
import { Field } from "@/components/site/Cards";

export const metadata = { title: "Đăng nhập | Cơm Gia Đình" };

export default function LoginPage() {
  return (
    <div className="container">
      <div className="auth card p-4 mx-auto my-5">
        <h1 className="h4 mb-3">Đăng nhập</h1>
        <div className="row g-3">
          <Field label="Email" type="email" placeholder="ban@email.com" />
          <Field label="Mật khẩu" type="password" />
        </div>
        <button className="btn btn-brand w-100 mt-4">Đăng nhập</button>
        <div className="small text-center mt-3">Chưa có tài khoản? <Link href="/register">Đăng ký</Link></div>
      </div>
    </div>
  );
}
