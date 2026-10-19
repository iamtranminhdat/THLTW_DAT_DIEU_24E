import PostForm from "@/components/admin/PostForm";

export default async function EditPostPage({ params }) {
  const { id } = await params;
  return <PostForm postId={id} />;
}
