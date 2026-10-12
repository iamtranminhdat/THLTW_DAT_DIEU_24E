import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import CategoryTable from "@/components/admin/BrandTable";

export const metadata = { title: "Thương hiệu" };

const NOTICES = {
  created: "Đã thêm thương hiệu mới.",
  updated: "Đã cập nhật thương hiệu.",
};

export default async function AdminAdminBrandsPage({ searchParams }) {
  const { success } = await searchParams; // ?success=created | updated

  return (
    <div className="d-flex flex-column gap-3">
      <div className="d-flex align-items-center justify-content-between">
        <h1 className="h4 mb-0">Thương hiệu</h1>

        <div className="d-flex align-items-center gap-2">
          <Link
            href="/admin/brands/trash"
            className="btn btn-outline-danger d-inline-flex align-items-center gap-2"
            aria-label="Mở thùng rác thương hiệu"
            title="Thùng rác"
          >
            <Trash2 size={16} />
            Thùng rác
          </Link>
          <Link
            href="/admin/brands/create"
            className="btn btn-brand d-inline-flex align-items-center gap-2"
          >
            <Plus size={16} />
            Thêm thương hiệu
          </Link>
        </div>
      </div>

      <CategoryTable initialNotice={NOTICES[success] ?? ""} />
    </div>
  );
}
