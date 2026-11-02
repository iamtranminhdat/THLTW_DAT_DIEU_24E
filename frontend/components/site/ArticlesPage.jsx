"use client";

import { useEffect, useState } from "react";
import { PostGrid, Crumb } from "@/components/site/Cards";
import { sitePostService } from "@/services/siteContentService";
import { getErrorMessage } from "@/lib/axios";

export default function ArticlesPage() {
  const [posts, setPosts] = useState([]);
  const [topics, setTopics] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [topicId, setTopicId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    sitePostService.getTopics().then(setTopics).catch(() => setTopics([]));
  }, []);

  useEffect(() => {
    let ignore = false;
    const timer = window.setTimeout(() => {
      setLoading(true);
      sitePostService.getAll({ per_page: 12, page, ...(topicId ? { topic_id: topicId } : {}) })
        .then((result) => { if (!ignore) { setPosts(result.data); setPagination(result); setError(""); } })
        .catch((err) => { if (!ignore) setError(getErrorMessage(err)); })
        .finally(() => { if (!ignore) setLoading(false); });
    }, 0);
    return () => { ignore = true; window.clearTimeout(timer); };
  }, [page, topicId]);

  const firstPage = Math.max(1, Math.min(page - 2, (pagination?.last_page ?? 1) - 4));
  const visiblePages = Array.from({ length: Math.min(5, pagination?.last_page ?? 0) }, (_, index) => firstPage + index);

  return <>
    <Crumb items={[["Bài viết"]]} />
    <div className="container pb-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3"><h1 className="h4 mb-0">Góc bếp nhà</h1><div className="d-flex align-items-center gap-2"><label className="form-label mb-0" htmlFor="article-topic">Chủ đề</label><select id="article-topic" className="form-select" value={topicId} onChange={(event) => { setTopicId(event.target.value); setPage(1); }} style={{ minWidth: 210 }}><option value="">Tất cả chủ đề</option>{topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.name}</option>)}</select></div></div>
      {loading && <p className="text-muted">Đang tải bài viết...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && !posts.length && <p className="text-muted">Hiện chưa có bài viết nào.</p>}
      {!!posts.length && <PostGrid items={posts} />}
      {pagination && pagination.last_page > 1 && <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
        <small className="text-muted">Hiển thị {pagination.from}–{pagination.to} / {pagination.total} bài viết</small>
        <nav aria-label="Phân trang bài viết"><ul className="pagination mb-0">
          <li className={`page-item ${page <= 1 || loading ? "disabled" : ""}`}><button className="page-link" disabled={page <= 1 || loading} onClick={() => setPage((current) => current - 1)}>Trước</button></li>
          {visiblePages.map((pageNumber) => <li className={`page-item ${pageNumber === page ? "active" : ""}`} key={pageNumber}><button className="page-link" disabled={loading} aria-current={pageNumber === page ? "page" : undefined} onClick={() => setPage(pageNumber)}>{pageNumber}</button></li>)}
          <li className={`page-item ${page >= pagination.last_page || loading ? "disabled" : ""}`}><button className="page-link" disabled={page >= pagination.last_page || loading} onClick={() => setPage((current) => current + 1)}>Sau</button></li>
        </ul></nav>
      </div>}
    </div>
  </>;
}
