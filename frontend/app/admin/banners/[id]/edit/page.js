import BannerForm from "@/components/admin/BannerForm";

export default async function EditBannerPage({ params }) {
  const { id } = await params;
  return <BannerForm bannerId={id} />;
}
