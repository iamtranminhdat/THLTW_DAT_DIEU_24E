import Link from "next/link";
import { ORDER_STATUS } from "@/lib/data";

export const StatusBadge = ({ status }) => (
  <span className={`badge text-bg-${ORDER_STATUS[status].color}`}>{ORDER_STATUS[status].label}</span>
);
export const Visible = () => <span className="badge text-bg-success">Hiển thị</span>;

export const RowActions = ({ edit = "#" }) => (
  <td className="text-nowrap">
    <Link href={edit} className="btn btn-sm btn-outline-primary"><i className="bi bi-pencil"></i></Link>{" "}
    <button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button>
  </td>
);

export function PageTitle({ title, action }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h1 className="h4 mb-0">{title}</h1>
      {action && <Link href={action.href} className="btn btn-brand"><i className="bi bi-plus-lg"></i> {action.label}</Link>}
    </div>
  );
}

export function AdminList({ title, action, heads, children, filter = true, statuses }) {
  return (
    <>
      <PageTitle title={title} action={action} />
      <div className="card p-3">
        {filter && (
          <div className="d-flex gap-2 mb-3 flex-wrap">
            <input className="form-control w-auto" placeholder="Từ khóa..." />
            <select className="form-select w-auto">
              <option>Tất cả trạng thái</option>
              {(statuses ?? ["Hiển thị", "Đã ẩn"]).map((s) => <option key={s}>{s}</option>)}
            </select>
            <button className="btn btn-outline-dark">Lọc</button>
          </div>
        )}
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead><tr>{heads.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{children}</tbody>
          </table>
        </div>
        <nav className="mt-3">
          <ul className="pagination pagination-sm mb-0 justify-content-end">
            <li className="page-item active"><a className="page-link">1</a></li>
            <li className="page-item"><a className="page-link" href="#">2</a></li>
            <li className="page-item"><a className="page-link" href="#">3</a></li>
          </ul>
        </nav>
      </div>
    </>
  );
}
