import { PostGrid, Crumb, Pager } from "@/components/site/Cards";
import { posts } from "@/lib/data";

export const metadata = { title: "Bài viết | Cơm Gia Đình" };

export default function PostsPage() {
  return (
    <>
      <Crumb items={[["Bài viết"]]} />
      <div className="container">
        <h1 className="h4 mb-3">Góc bếp nhà</h1>
        <PostGrid items={posts} />
        <Pager />
      </div>
    </>
  );
}
