import { AdminList } from "@/components/admin/ui";
import { contacts } from "@/lib/data";

export default function AdminContactsPage() {
  return (
    <AdminList title="Liên hệ" filter={false} heads={["#", "Người gửi", "Tiêu đề", "Ngày gửi", "Trạng thái", ""]}>
      {contacts.map((c) => (
        <tr key={c.id}>
          <td>{c.id}</td><td>{c.name}</td><td>{c.title}</td><td>{c.date}</td>
          <td><span className={`badge text-bg-${c.isNew ? "danger" : "secondary"}`}>{c.isNew ? "Mới" : "Đã xem"}</span></td>
          <td><button className="btn btn-sm btn-outline-dark"><i className="bi bi-reply"></i> Trả lời</button></td>
        </tr>
      ))}
    </AdminList>
  );
}
