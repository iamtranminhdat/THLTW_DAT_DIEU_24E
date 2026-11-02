import ResetPasswordForm from "@/components/site/ResetPasswordForm";
import { Suspense } from "react";

export const metadata = { title: "Đặt lại mật khẩu | Cơm Gia Đình" };

export default function ResetPasswordPage() {
  return <div className="container"><Suspense fallback={<div className="auth card p-4 mx-auto my-5">Đang tải biểu mẫu...</div>}><ResetPasswordForm /></Suspense></div>;
}
