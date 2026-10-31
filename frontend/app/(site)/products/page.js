import MenuPage from "@/components/site/MenuPage";

export const metadata = { title: "Thực đơn | Cơm Gia Đình" };

export default async function ProductsPage({ searchParams }) {
  const { section = "", category_id: categoryId = "" } = await searchParams;
  return <MenuPage key={`${section}:${categoryId}`} initialSection={section} initialCategoryId={categoryId} />;
}
