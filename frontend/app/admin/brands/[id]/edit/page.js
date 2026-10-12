import BrandForm from "@/components/admin/BrandForm";
 
export const metadata = { title: "Sửa thương hiệu" };
 
export default async function EditBrandPage({ params }) {
  const { id } = await params; // /admin/categories/5/edit -> id = "5"
 
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Sửa thương hiệu #{id}</h1>
      <BrandForm brandId={id} />
    </div>
  );
}
