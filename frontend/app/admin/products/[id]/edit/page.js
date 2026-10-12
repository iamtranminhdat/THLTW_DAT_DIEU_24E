import ProductForm from "@/components/admin/ProductForm";

export const metadata = { title: "Sửa món ăn | Cơm Gia Đình" };

export default async function EditProductPage({ params }) {
  const { id } = await params;
  return <ProductForm productId={id} />;
}
