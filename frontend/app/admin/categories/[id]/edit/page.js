import CategoryForm from "@/components/admin/CategoryForm";

export const metadata = { title: "Sửa danh mục | Cơm Gia Đình" };

export default async function EditCategoryPage({ params }) {
  const { id } = await params;
  return <CategoryForm categoryId={id} />;
}
