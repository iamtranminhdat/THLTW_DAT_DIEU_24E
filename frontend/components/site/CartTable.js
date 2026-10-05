"use client";
import { useState } from "react";
import Link from "next/link";
import Img from "../Img";
import Qty from "./Qty";
import { fmt, findProduct, categoryName } from "@/lib/data";

const START = [{ id: 1, qty: 2 }, { id: 19, qty: 1 }, { id: 21, qty: 2 }];
const SHIP = 15000;

export default function CartTable() {
  const [rows, setRows] = useState(START);
  const setQty = (id, qty) => setRows(rows.map((r) => (r.id === id ? { ...r, qty } : r)));
  const remove = (id) => setRows(rows.filter((r) => r.id !== id));
  const sum = rows.reduce((s, r) => s + findProduct(r.id).priceSale * r.qty, 0);

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        {rows.length === 0 ? (
          <div className="text-center py-5 text-muted">Giỏ hàng đang trống. Chọn vài món để bắt đầu.</div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead><tr><th>Món</th><th>Đơn giá</th><th>Số lượng</th><th>Thành tiền</th><th></th></tr></thead>
              <tbody>
                {rows.map((r) => {
                  const p = findProduct(r.id);
                  return (
                    <tr key={r.id}>
                      <td>
                        <div className="d-flex gap-3 align-items-center">
                          <Img src={p.image} className="thumb" />
                          <div>
                            <Link href={`/san-pham/${p.slug}`} className="dish-name">{p.name}</Link>
                            <div className="small text-muted">{categoryName(p.categoryId)}</div>
                          </div>
                        </div>
                      </td>
                      <td>{fmt(p.priceSale)}</td>
                      <td><Qty small value={r.qty} onChange={(q) => setQty(r.id, q)} /></td>
                      <td className="fw-semibold">{fmt(p.priceSale * r.qty)}</td>
                      <td><button className="btn btn-sm btn-outline-danger" onClick={() => remove(r.id)}><i className="bi bi-trash"></i></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <Link href="/san-pham" className="btn btn-outline-dark"><i className="bi bi-arrow-left"></i> Tiếp tục chọn món</Link>
      </div>
      <div className="col-lg-4">
        <OrderSummary sum={sum} action={<Link href="/thanh-toan" className="btn btn-brand w-100">Tiến hành đặt hàng</Link>} />
      </div>
    </div>
  );
}

export function OrderSummary({ sum, action }) {
  return (
    <div className="card p-3 side">
      <h6>Tóm tắt đơn</h6>
      <div className="d-flex justify-content-between"><span>Tạm tính</span><b>{fmt(sum)}</b></div>
      <div className="d-flex justify-content-between"><span>Phí giao hàng</span><span>{fmt(SHIP)}</span></div>
      <hr />
      <div className="d-flex justify-content-between fs-5"><b>Tổng cộng</b><b className="price">{fmt(sum + SHIP)}</b></div>
      <div className="input-group my-3"><input className="form-control" placeholder="Mã giảm giá" /><button className="btn btn-outline-dark">Áp dụng</button></div>
      {action}
    </div>
  );
}
