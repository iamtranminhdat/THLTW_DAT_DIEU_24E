import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import OrderTrashTable from "@/components/admin/OrderTrashTable";

export const metadata = { title: "Thùng rác đơn hàng" };

export default function OrderTrashPage() {
  return (
    <div className="d-flex flex-column gap-3">
      <div className="d-flex align-items-center justify-content-between">
        <h1 className="h4 mb-0">Thùng rác đơn hàng</h1>
        <Link href="/admin/orders" className="btn btn-outline-secondary d-inline-flex align-items-center gap-2">
          <ArrowLeft size={16} />Quay lại đơn hàng
        </Link>
      </div>
      <p className="text-muted small mb-0">Khôi phục đơn hàng hoặc xóa vĩnh viễn cùng các dòng chi tiết.</p>
      <OrderTrashTable />
    </div>
  );
}
