"use client";
import { useState } from "react";
import Qty from "./Qty";
import AddButton from "./AddButton";

export default function QtyAdd({ product }) {
  const [q, setQ] = useState(1);
  return (
    <div className="d-flex gap-2 align-items-center my-3">
      <Qty value={q} onChange={setQ} />
      <AddButton large product={product} qty={q} />
    </div>
  );
}
