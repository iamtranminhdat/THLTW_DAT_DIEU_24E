import Img from "@/components/Img";
import { AdminList, RowActions, Visible } from "@/components/admin/ui";
import { brands, products } from "@/lib/data";

export default function AdminBrandsPage() {
  return (
    <AdminList title="Bếp nấu" action={{ href: "#", label: "Thêm bếp nấu" }} heads={["#", "Logo", "Tên", "Mô tả", "Số món", "Trạng thái", ""]}>
      {brands.map((b) => (
        <tr key={b.id}>
          <td>{b.id}</td><td><Img src={b.image} className="thumb sm" /></td><td>{b.name}</td><td className="small text-muted">{b.description}</td>
          <td>{products.filter((p) => p.brandId === b.id).length}</td><td><Visible /></td><RowActions />
        </tr>
      ))}
    </AdminList>
  );
}
