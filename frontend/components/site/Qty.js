"use client";

export default function Qty({ value, onChange, small = false }) {
  return (
    <div className={`qty input-group ${small ? "input-group-sm" : ""}`}>
      <button type="button" className="btn btn-outline-dark" onClick={() => onChange(Math.max(1, value - 1))}>-</button>
      <input className="form-control text-center" value={value} onChange={(e) => onChange(Math.max(1, Number(e.target.value) || 1))} />
      <button type="button" className="btn btn-outline-dark" onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
