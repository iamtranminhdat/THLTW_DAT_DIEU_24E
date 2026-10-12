import CategoryTable from "@/components/admin/CategoryTable";

export const metadata = { title: "Danh mục | Cơm Gia Đình" };

const NOTICES = {
  created: "Đã thêm danh mục mới.",
  updated: "Đã cập nhật danh mục.",
};

export default async function AdminCategoriesPage({ searchParams }) {
  const { success } = await searchParams;
  return <CategoryTable initialNotice={NOTICES[success] ?? ""} />;
}
