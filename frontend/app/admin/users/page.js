import { AdminList, RowActions } from "@/components/admin/ui";
import { users, orders } from "@/lib/data";

export default function AdminUsersPage() {
  return (
    <AdminList title="Khách hàng" action={{ href: "#", label: "Thêm người dùng" }} heads={["#", "Họ tên", "Email", "Vai trò", "Số đơn", "Ngày tạo", ""]}>
      {users.map((u) => (
        <tr key={u.id}>
          <td>{u.id}</td><td><span className="avatar me-2">{u.name[0]}</span>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
          <td>{orders.filter((o) => o.userId === u.id).length}</td><td>05/10/2026</td><RowActions />
        </tr>
      ))}
    </AdminList>
  );
}
