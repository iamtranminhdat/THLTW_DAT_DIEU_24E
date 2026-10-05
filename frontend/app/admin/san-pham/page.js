import Img from "@/components/Img";
import { AdminList, RowActions, Visible } from "@/components/admin/ui";
import { products, fmt, categoryName } from "@/lib/data";

export default function AdminProductsPage() {
  return (
    <AdminList title="Món ăn" action={{ href: "/admin/san-pham/them", label: "Thêm món" }} heads={["#", "Ảnh", "Tên món", "Danh mục", "Giá vốn", "Giá bán", "Kho", "Trạng thái", ""]}>
      {products.slice(0, 12).map((p) => (
        <tr key={p.id}>
          <td>{p.id}</td><td><Img src={p.image} className="thumb sm" /></td><td>{p.name}</td><td>{categoryName(p.categoryId)}</td>
          <td>{fmt(p.priceBuy)}</td><td>{fmt(p.priceSale)}</td><td>{p.qty}</td><td><Visible /></td><RowActions edit="/admin/san-pham/them" />
        </tr>
      ))}
    </AdminList>
  );
}
