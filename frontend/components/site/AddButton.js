"use client";
import { useCart } from "../CartContext";
import { useAuth } from "@/components/AuthContext";
import { usePathname, useRouter } from "next/navigation";

export default function AddButton({ large = false, product, qty = 1 }) {
  const { add } = useCart();
  const { user, ready } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const handleAdd = () => {
    if (!ready) return;
    if (!user || user.role !== "customer") {
      router.push(`/login?next=${encodeURIComponent(pathname || "/products")}`);
      return;
    }
    add(product, qty);
  };
  return large ? (
    <button className="btn btn-brand btn-lg" onClick={handleAdd}>
      <i className="bi bi-bag-plus"></i> Thêm vào giỏ
    </button>
  ) : (
    <button className="btn btn-sm btn-brand" title="Thêm vào giỏ" onClick={handleAdd}>
      <i className="bi bi-plus-lg"></i>
    </button>
  );
}
