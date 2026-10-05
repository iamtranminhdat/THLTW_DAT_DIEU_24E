import { notFound } from "next/navigation";
import Img from "@/components/Img";
import { PageTitle } from "@/components/admin/ui";
import { orders, findProduct, fmt, orderTotal, ORDER_STATUS } from "@/lib/data";

export default async function OrderDetailPage({ params }) {
  const { id } = await params;
  const o = orders.find((x) => x.id === Number(id));
  if (!o) notFound();
  return (
    <>
      <PageTitle title={`Đơn hàng #${String(o.id).padStart(4, "0")}`} />
      <div className="row g-3">
        <div className="col-lg-8">
          <div className="card p-3">
            <table className="table align-middle mb-0">
              <thead><tr><th>Món</th><th>Đơn giá</th><th>SL</th><th>Thành tiền</th></tr></thead>
              <tbody>
                {o.items.map((i) => {
                  const p = findProduct(i.productId);
                  return <tr key={i.productId}><td><Img src={p.image} className="thumb sm me-2" />{p.name}</td><td>{fmt(i.price)}</td><td>{i.qty}</td><td>{fmt(i.price * i.qty)}</td></tr>;
                })}
              </tbody>
              <tfoot><tr><td colSpan={3} className="text-end fw-bold">Tổng cộng</td><td className="fw-bold">{fmt(orderTotal(o))}</td></tr></tfoot>
            </table>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card p-3 mb-3">
            <h6>Khách hàng</h6>
            <div>{o.name}</div>
            <div className="small text-muted">{o.phone}<br />{o.email}<br />{o.address}</div>
            <div className="small mt-2"><b>Ghi chú:</b> {o.note ?? "Không có"}</div>
          </div>
          <div className="card p-3">
            <h6>Cập nhật trạng thái</h6>
            <select className="form-select mb-3" defaultValue={o.status}>
              {Object.entries(ORDER_STATUS).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
            </select>
            <button className="btn btn-brand">Lưu trạng thái</button>
          </div>
        </div>
      </div>
    </>
  );
}
