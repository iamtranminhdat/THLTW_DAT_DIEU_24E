import Img from "@/components/Img";
import { AdminList, RowActions } from "@/components/admin/ui";
import { posts } from "@/lib/data";

export default function AdminPostsPage() {
  return (
    <AdminList title="Bài viết" action={{ href: "#", label: "Viết bài mới" }} heads={["#", "Ảnh", "Tiêu đề", "Chủ đề", "Loại", "Ngày đăng", ""]}>
      {posts.map((p) => (
        <tr key={p.id}><td>{p.id}</td><td><Img src={p.image} className="thumb sm" /></td><td>{p.title}</td><td>{p.topic}</td><td>{p.type}</td><td>05/10/2026</td><RowActions /></tr>
      ))}
    </AdminList>
  );
}
