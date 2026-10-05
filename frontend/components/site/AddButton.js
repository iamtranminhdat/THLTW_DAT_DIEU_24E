"use client";
import { useCart } from "../CartContext";

export default function AddButton({ large = false }) {
  const { add } = useCart();
  return large ? (
    <button className="btn btn-brand btn-lg" onClick={() => add()}>
      <i className="bi bi-bag-plus"></i> Thêm vào giỏ
    </button>
  ) : (
    <button className="btn btn-sm btn-brand" title="Thêm vào giỏ" onClick={() => add()}>
      <i className="bi bi-plus-lg"></i>
    </button>
  );
}
