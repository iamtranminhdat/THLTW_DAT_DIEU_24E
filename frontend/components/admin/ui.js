"use client";

import Link from "next/link";
import { ORDER_STATUS } from "@/lib/data";

export const StatusBadge = ({ status }) => {
  const item = ORDER_STATUS[status] ?? { label: "Không xác định", color: "secondary" };
  return <span className={`badge text-bg-${item.color}`}>{item.label}</span>;
};

export const Visible = ({ value = true, onClick }) => (
  <span
    className={`badge text-bg-${value ? "success" : "secondary"}`}
    role={onClick ? "button" : undefined}
    style={onClick ? { cursor: "pointer" } : undefined}
    title={onClick ? "Bấm để đổi trạng thái" : undefined}
    onClick={onClick}
  >
    {value ? "Hiển thị" : "Đã ẩn"}
  </span>
);

export const RowActions = ({ edit = "#", onEdit, onDelete }) => (
  <td className="text-nowrap">
    {onEdit ? (
      <button type="button" className="btn btn-sm btn-outline-primary" onClick={onEdit}><i className="bi bi-pencil" /></button>
    ) : (
      <Link href={edit} className="btn btn-sm btn-outline-primary"><i className="bi bi-pencil" /></Link>
    )}{" "}
    <button type="button" className="btn btn-sm btn-outline-danger" onClick={onDelete}><i className="bi bi-trash" /></button>
  </td>
);

export function PageTitle({ title, action }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h1 className="h4 mb-0">{title}</h1>
      {action && (action.onClick ? (
        <button type="button" className="btn btn-brand" onClick={action.onClick}><i className="bi bi-plus-lg" /> {action.label}</button>
      ) : (
        <Link href={action.href} className="btn btn-brand"><i className="bi bi-plus-lg" /> {action.label}</Link>
      ))}
    </div>
  );
}

export function AdminList({ title, action, heads, children, filter = true, statuses, keyword, onKeywordChange, status, onStatusChange }) {
  return (
    <>
      <PageTitle title={title} action={action} />
      <div className="card p-3">
        {filter && (
          <div className="d-flex gap-2 mb-3 flex-wrap">
            <input className="form-control w-auto" placeholder="Từ khóa..." value={keyword ?? ""} onChange={(event) => onKeywordChange?.(event.target.value)} />
            <select className="form-select w-auto" value={status ?? ""} onChange={(event) => onStatusChange?.(event.target.value)}>
              <option value="">Tất cả trạng thái</option>
              {(statuses ?? ["Hiển thị", "Đã ẩn"]).map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
        )}
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead><tr>{heads.map((head, index) => <th key={`${head}-${index}`}>{head}</th>)}</tr></thead>
            <tbody>{children}</tbody>
          </table>
        </div>
      </div>
    </>
  );
}
