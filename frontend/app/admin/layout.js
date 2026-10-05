import AdminShell from "@/components/admin/AdminShell";

export const metadata = { title: "Quản trị | Cơm Gia Đình" };

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}
