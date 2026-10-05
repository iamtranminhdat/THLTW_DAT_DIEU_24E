import Link from "next/link";
import { AdminList, StatusBadge } from "@/components/admin/ui";
import { orders, fmt, orderTotal, ORDER_STATUS } from "@/lib/data";

export default function OrdersPage() {
  return (
    <AdminList title="Đơn hàng" heads={["Mã", "Khách hàng", "Điện thoại", "Ngày đặt", "Tổng tiền", "Trạng thái", ""]} statuses={Object.values(ORDER_STATUS).map((s) => s.label)}>
      {[...orders].reverse().slice(0, 12).map((o) => (
        <tr key={o.id}>
          <td>#{String(o.id).padStart(4, "0")}</td><td>{o.name}</td><td>{o.phone}</td><td>{o.createdAt.slice(0, 16)}</td>
          <td>{fmt(orderTotal(o))}</td><td><StatusBadge status={o.status} /></td>
          <td><Link href={`/admin/don-hang/${o.id}`} className="btn btn-sm btn-outline-dark"><i className="bi bi-eye"></i></Link></td>
        </tr>
      ))}
    </AdminList>
  );
}
