"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageTitle } from "@/components/admin/ui";
import Img from "@/components/Img";
import { postService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function PostDetail({ postId }) {
  const [post, setPost] = useState(null); const [error, setError] = useState("");
  useEffect(() => { let ignore = false; const timer = window.setTimeout(() => postService.getById(postId).then((data) => { if (!ignore) setPost(data); }).catch((err) => { if (!ignore) setError(getErrorMessage(err)); }), 0); return () => { ignore = true; window.clearTimeout(timer); }; }, [postId]);
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!post) return <p className="text-muted">Đang tải bài viết...</p>;
  return <><PageTitle title="Chi tiết bài viết" /><div className="card p-4"><h2 className="h4">{post.title}</h2><div className="small text-muted mb-3">{post.topic?.name ?? "Chưa phân chủ đề"} · {post.post_type === "page" ? "Trang" : "Bài viết"} · {post.created_at ? new Date(post.created_at).toLocaleString("vi-VN") : ""}</div>{post.image && <Img src={post.image} alt={post.title} className="img-fluid rounded mb-3" style={{ maxHeight: 320, objectFit: "cover" }} />}<p className="text-muted">{post.description}</p><article style={{ whiteSpace: "pre-wrap" }}>{post.detail}</article><div className="d-flex justify-content-end gap-2 mt-4"><Link href="/admin/articles" className="btn btn-outline-secondary">Quay lại</Link><Link href={`/admin/articles/${post.id}/edit`} className="btn btn-brand">Sửa bài viết</Link></div></div></>;
}
