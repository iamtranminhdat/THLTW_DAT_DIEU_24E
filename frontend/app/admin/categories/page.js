"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CategoryTable from "@/components/admin/CategoryTable";
import {
  deleteCategory,
  getCategoriesPaged,
  toggleCategoryStatus,
} from "@/services/categoryService";

const PER_PAGE = 5;

export default function CategoriesPage() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);
  const requestId = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(keyword.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [keyword]);

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    setError("");

    try {
      const result = await getCategoriesPaged({
        page,
        perPage: PER_PAGE,
        keyword: search,
        status,
      });
      if (id !== requestId.current) return;

      if (result.items.length === 0 && result.meta.current_page > 1) {
        setPage(result.meta.last_page || 1);
        return;
      }

      setItems(result.items);
      setMeta(result.meta);
    } catch (err) {
      if (id !== requestId.current) return;
      setItems([]);
      setMeta(null);
      setError(err.message);
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    load();
  }, [load]);

  const handleStatusFilter = (value) => {
    setStatus(value);
    setPage(1);
  };

  const handleToggle = async (category) => {
    try {
      await toggleCategoryStatus(category.id);
      await load();
    } catch (err) {
      setNotice({ type: "danger", text: err.message });
    }
  };

  const handleDelete = async (category) => {
    if (!window.confirm(`Chuyển danh mục "${category.name}" vào thùng rác?`)) return;
    try {
      await deleteCategory(category.id);
      setNotice({ type: "success", text: `Đã chuyển "${category.name}" vào thùng rác.` });
      await load();
    } catch (err) {
      setNotice({ type: "danger", text: err.message });
    }
  };

  return (
    <CategoryTable
      items={items}
      meta={meta}
      loading={loading}
      error={error}
      onRetry={load}
      keyword={keyword}
      onKeywordChange={setKeyword}
      status={status}
      onStatusChange={handleStatusFilter}
      onToggleStatus={handleToggle}
      onDelete={handleDelete}
      onPageChange={setPage}
      notice={notice}
      onDismissNotice={() => setNotice(null)}
    />
  );
}
