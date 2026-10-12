import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BrandTrashTable from "@/components/admin/BrandTrashTable";

export const metadata = { title: "Thùng rác thương hiệu" };

export default function BrandTrashPage() {
  return (
    <div className="d-flex flex-column gap-3">
      <div className="d-flex align-items-center justify-content-between">
        <h1 className="h4 mb-0">Thùng rác thương hiệu</h1>
        <Link
          href="/admin/brands"
          className="btn btn-outline-secondary d-inline-flex align-items-center gap-2"
        >
          <ArrowLeft size={16} />
          Quay lại thương hiệu
        </Link>
      </div>

      <p className="text-muted small mb-0">
        Thương hiệu trong thùng rác vẫn có thể được khôi phục.
      </p>
      <BrandTrashTable />
    </div>
  );
}
