"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/components/AuthContext";
import { getErrorMessage } from "@/lib/axios";
import customerProductService from "@/services/customerProductService";

export default function FavoriteButton({ productId, compact = false }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    if (!ready || user?.role !== "customer") {
      setIsFavorite(false);
      return () => { ignore = true; };
    }
    customerProductService.getFavoriteIds(user.id)
      .then((ids) => { if (!ignore) setIsFavorite(ids.includes(Number(productId))); })
      .catch(() => {});
    return () => { ignore = true; };
  }, [productId, ready, user]);

  const toggleFavorite = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!ready) return;
    if (!user || user.role !== "customer") {
      router.push(`/login?next=${encodeURIComponent(pathname || "/products")}`);
      return;
    }
    setLoading(true);
    setError("");
    try {
      if (isFavorite) await customerProductService.removeFavorite(productId);
      else await customerProductService.addFavorite(productId);
      setIsFavorite(!isFavorite);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  return <>
    <button type="button" className={`btn ${compact ? "btn-light btn-sm" : "btn-outline-danger"} ${isFavorite ? "text-danger" : ""}`} onClick={toggleFavorite} disabled={!ready || loading} aria-label={isFavorite ? "Xóa khỏi món yêu thích" : "Thêm vào món yêu thích"} title={error || (isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích")}>
      <i className={`bi ${isFavorite ? "bi-heart-fill" : "bi-heart"}`} aria-hidden="true" />{compact ? null : <span className="ms-2">{isFavorite ? "Đã yêu thích" : "Yêu thích"}</span>}
    </button>
    {error && <span className="visually-hidden" role="status">{error}</span>}
  </>;
}
