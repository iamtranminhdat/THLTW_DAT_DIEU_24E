"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Img from "@/components/Img";
import { fmt } from "@/lib/data";
import { getErrorMessage } from "@/lib/axios";
import customerProductService from "@/services/customerProductService";

export default function MyFavorites() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFavorites = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await customerProductService.getFavorites();
      setProducts(data.data ?? []);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadFavorites(); }, [loadFavorites]);

  const remove = async (productId) => {
    try {
      await customerProductService.removeFavorite(productId);
      setProducts((current) => current.filter((product) => product.id !== productId));
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  return <section className="card p-3 p-md-4 mb-4">
    <div className="mb-3"><h2 className="h5 mb-1">Món yêu thích của tôi</h2><p className="text-muted small mb-0">Các món bạn đã lưu để tìm lại nhanh hơn.</p></div>
    {loading && <p className="text-muted text-center py-3 mb-0">Đang tải món yêu thích...</p>}
    {error && <div className="alert alert-danger mb-0" role="alert">{error}</div>}
    {!loading && !error && products.length === 0 && <div className="text-center text-muted py-3">Chưa có món yêu thích. Hãy nhấn biểu tượng tim trên món bạn thích.</div>}
    {!loading && products.length > 0 && <div className="row g-3">{products.map((product) => (
      <div className="col-12 col-md-6" key={product.id}>
        <div className="d-flex align-items-center gap-3 border rounded-3 p-2 h-100">
          <Link href={`/products/${product.slug}`}><Img src={product.image} alt={product.name} width={76} height={76} className="rounded" style={{ objectFit: "cover" }} /></Link>
          <div className="flex-grow-1 min-w-0"><Link href={`/products/${product.slug}`} className="fw-semibold text-decoration-none">{product.name}</Link><div className="text-brand small mt-1">{fmt(Number(product.price_sale) > 0 && product.is_sale ? product.price_sale : product.price_buy)}</div></div>
          <button type="button" className="btn btn-sm btn-outline-danger flex-shrink-0" onClick={() => remove(product.id)} aria-label={`Xóa ${product.name} khỏi yêu thích`}><i className="bi bi-heartbreak" aria-hidden="true" /></button>
        </div>
      </div>
    ))}</div>}
  </section>;
}
