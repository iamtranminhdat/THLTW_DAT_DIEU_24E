import Link from "next/link";
import { Trash2 } from "lucide-react";
import OrderTable from "@/components/admin/OrderTable";

export const metadata = { title: "Đơn hàng" };

export default function OrdersPage() {
  return (
    <div className="d-flex flex-column gap-3">
      <div className="d-flex align-items-center justify-content-between">
        <h1 className="h4 mb-0">Đơn hàng</h1>
        <Link href="/admin/orders/trash" className="btn btn-outline-danger d-inline-flex align-items-center gap-2">
          <Trash2 size={16} />
          Thùng rác
        </Link>
      </div>
      <OrderTable />
    </div>
  );
}
