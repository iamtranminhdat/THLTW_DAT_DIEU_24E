import UserDetail from "@/components/admin/UserDetail";

export default async function AdminUserDetailPage({ params }) {
  const { id } = await params;
  return <UserDetail userId={id} />;
}
