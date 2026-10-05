import Img from "@/components/Img";
import { AdminList, RowActions, Visible } from "@/components/admin/ui";
import { banners } from "@/lib/data";

export default function AdminBannersPage() {
  return (
    <AdminList title="Banner" action={{ href: "#", label: "Thêm banner" }} filter={false} heads={["#", "Ảnh", "Tiêu đề", "Vị trí", "Trạng thái", ""]}>
      {banners.map((b) => (
        <tr key={b.id}><td>{b.id}</td><td><Img src={b.image} className="thumb wide" /></td><td>{b.title}</td><td>{b.position}</td><td><Visible /></td><RowActions /></tr>
      ))}
    </AdminList>
  );
}
