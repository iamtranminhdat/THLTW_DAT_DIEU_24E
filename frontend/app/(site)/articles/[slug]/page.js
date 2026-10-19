import ArticleDetailPage from "@/components/site/ArticleDetailPage";

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  return <ArticleDetailPage slug={slug} />;
}
