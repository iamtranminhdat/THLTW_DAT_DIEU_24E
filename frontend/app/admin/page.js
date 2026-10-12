import Link from "next/link";
import Img from "@/components/Img";
import { StatusBadge, PageTitle } from "@/components/admin/ui";
import { orders, users, findProduct, fmt, orderTotal } from "@/lib/data";

export default function DashboardPage() {
  const done = orders.filter((o) => o.status === 3);
  const byDay = {};
  done.forEach((o) => {
    const d = o.createdAt.slice(0, 10);
    byDay[d] = (byDay[d] ?? 0) + orderTotal(o);
  });
  const days = Object.entries(byDay).slice(-7);
  const max = Math.max(...days.map(([, v]) => v));

  const sold = {};
  orders.forEach((o) =>
    o.items.forEach((i) => {
      sold[i.productId] = (sold[i.productId] ?? 0) + i.qty;
    }),
  );
  const top = Object.entries(sold)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const stats = [
    [
      "bi-cash-coin",
      "Doanh thu (đơn hoàn thành)",
      fmt(done.reduce((s, o) => s + orderTotal(o), 0)),
    ],
    ["bi-receipt", "Tổng đơn hàng", orders.length],
    [
      "bi-hourglass-split",
      "Đơn chờ xác nhận",
      orders.filter((o) => o.status === 1).length,
    ],
    ["bi-people", "Khách hàng", users.length - 1],
  ];

  return (
    <>
      <PageTitle title="Tổng quan" />
      <div className="row g-3">
        {stats.map(([icon, label, value]) => (
          <div className="col-6 col-xl-3" key={label}>
            <div className="card stat p-3">
              <i className={`bi ${icon}`}></i>
              <div className="small text-muted">{label}</div>
              <div className="fs-4 fw-bold">{value}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="row g-3 mt-1">
        <div className="col-lg-8">
          <div className="card p-3">
            <h6>Doanh thu 7 ngày gần nhất</h6>
            <div className="bars">
              {days.map(([d, v]) => (
                <div className="bar" key={d}>
                  <div
                    className="b"
                    style={{ height: `${(v / max) * 100}%` }}
                    title={fmt(v)}
                  ></div>
                  <span>
                    {d.slice(8)}/{d.slice(5, 7)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card p-3">
            <h6>Món bán chạy</h6>
            <ul className="list-unstyled mb-0">
              {top.map(([id, n]) => {
                const p = findProduct(Number(id));
                return (
                  <li
                    key={id}
                    className="d-flex align-items-center gap-2 py-2 border-bottom"
                  >
                    <Img src={p.image} className="thumb sm" />
                    <div className="flex-grow-1 small">{p.name}</div>
                    <b>{n}</b>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="col-12">
          <div className="card p-3">
            <div className="d-flex justify-content-between">
              <h6>Đơn hàng mới</h6>
              <Link href="/admin/don-hang" className="small">
                Xem tất cả
              </Link>
            </div>
            <table className="table mb-0">
              <thead>
                <tr>
                  <th>Mã</th>
                  <th>Khách hàng</th>
                  <th>Tổng tiền</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {orders
                  .slice(-6)
                  .reverse()
                  .map((o) => (
                    <tr key={o.id}>
                      <td>#{String(o.id).padStart(4, "0")}</td>
                      <td>{o.name}</td>
                      <td>{fmt(orderTotal(o))}</td>
                      <td>
                        <StatusBadge status={o.status} />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
