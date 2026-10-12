import Img from "@/components/Img";
import { AdminList, RowActions, Visible } from "@/components/admin/ui";
import { categories, products } from "@/lib/data";

export default function AdminCategoriesPage() {
  return (
    <AdminList title="Danh mục" action={{ href: "#", label: "Thêm danh mục" }} heads={["#", "Ảnh", "Tên danh mục", "Đường dẫn", "Số món", "Thứ tự", "Trạng thái", ""]}>
      {categories.map((c) => (
        <tr key={c.id}>
          <td>{c.id}</td><td><Img src={c.image} className="thumb sm" /></td><td>{c.name}</td><td>{c.slug}</td>
          <td>{products.filter((p) => p.categoryId === c.id).length}</td><td>{c.id}</td><td><Visible /></td><RowActions />
        </tr>
      ))}
    </AdminList>
  );
}
