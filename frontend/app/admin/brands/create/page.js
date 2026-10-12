import BrandForm from "@/components/admin/BrandForm";
 
export const metadata = { title: "Thêm thương hiệu" };
 
export default function CreateCategoryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Thêm thương hiệu</h1>
      <BrandForm />
    </div>
  );
}
