import { redirect } from "next/navigation";

export default async function LegacyProductRoute({ params }) {
  const { path = [] } = await params;

  if (path.length === 0) redirect("/admin/products");
  if (path.length === 1 && path[0] === "them") {
    redirect("/admin/products/create");
  }
  if (path.length === 1 && ["thung-rac", "trash"].includes(path[0])) {
    redirect("/admin/products/trash");
  }
  if (path.length === 1 && /^\d+$/.test(path[0])) {
    redirect(`/admin/products/${path[0]}/edit`);
  }

  redirect("/admin/products");
}
