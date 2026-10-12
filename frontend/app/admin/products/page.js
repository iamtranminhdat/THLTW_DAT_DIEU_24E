import ProductTable from "@/components/admin/ProductTable";

export const metadata = { title: "Món ăn | Cơm Gia Đình" };

const NOTICES = {
  created: "Đã thêm món ăn mới.",
  updated: "Đã cập nhật món ăn.",
};

export default async function AdminProductsPage({ searchParams }) {
  const { success } = await searchParams;
  return <ProductTable initialNotice={NOTICES[success] ?? ""} />;
}
