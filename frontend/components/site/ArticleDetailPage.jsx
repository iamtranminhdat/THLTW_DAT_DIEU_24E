"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Img from "@/components/Img";
import { Crumb } from "@/components/site/Cards";
import { sitePostService } from "@/services/siteContentService";
import { getErrorMessage } from "@/lib/axios";

export default function ArticleDetailPage({ slug }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    const timer = window.setTimeout(() => sitePostService.getBySlug(slug)
      .then((result) => { if (!ignore) setPost(result); })
      .catch((err) => { if (!ignore) setError(err.response?.status === 404 ? "Không tìm thấy bài viết này." : getErrorMessage(err)); })
      .finally(() => { if (!ignore) setLoading(false); }), 0);
    return () => { ignore = true; window.clearTimeout(timer); };
  }, [slug]);

  return <>
    <Crumb items={[["Bài viết", "/articles"], [post?.title ?? "Chi tiết"]]} />
    <div className="container pb-5" style={{ maxWidth: 960 }}>
      {loading && <p className="text-muted">Đang tải bài viết...</p>}
      {error && <div className="alert alert-warning">{error}<div className="mt-2"><Link href="/articles">Quay lại danh sách bài viết</Link></div></div>}
      {post && <article>
        <div className="text-muted small mb-2">{post.topic?.name ?? "Góc bếp nhà"}{post.created_at && ` · ${new Date(post.created_at).toLocaleDateString("vi-VN")}`}</div>
        <h1 className="display-6 fw-bold mb-3">{post.title}</h1>
        {post.description && <p className="lead text-muted">{post.description}</p>}
        {post.image && <Img src={post.image} alt={post.title} className="w-100 rounded-4 mb-4" style={{ maxHeight: 520, objectFit: "cover" }} />}
        <div className="article-content" style={{ whiteSpace: "pre-wrap", lineHeight: 1.9 }}>{post.detail}</div>
        <Link href="/articles" className="btn btn-outline-secondary mt-4">← Tất cả bài viết</Link>
      </article>}
    </div>
  </>;
}
