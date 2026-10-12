import LoginForm from "@/components/site/LoginForm";

export const metadata = { title: "Đăng nhập quản trị | Cơm Gia Đình" };

export default function AdminLoginPage() {
  return (
    <div className="container">
      <LoginForm adminOnly />
    </div>
  );
}
