import { redirect } from "next/navigation";

export default async function ProductEditRedirect({ params }) {
  const { id } = await params;
  redirect(`/admin/products/${id}/edit`);
}
