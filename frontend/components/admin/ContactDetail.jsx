"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageTitle } from "@/components/admin/ui";
import { contactService } from "@/services/adminContentService";
import { getErrorMessage } from "@/lib/axios";

export default function ContactDetail({ contactId }) {
  const [contact, setContact] = useState(null); const [error, setError] = useState("");
  useEffect(() => { let ignore = false; const timer = window.setTimeout(() => contactService.getById(contactId).then((res) => { if (!ignore) setContact(res.data.data); }).catch((err) => { if (!ignore) setError(getErrorMessage(err)); }), 0); return () => { ignore = true; window.clearTimeout(timer); }; }, [contactId]);
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!contact) return <p className="text-muted">Đang tải liên hệ...</p>;
  return <><PageTitle title="Chi tiết liên hệ" /><div className="card p-4" style={{ maxWidth: 900 }}><div className="d-flex justify-content-between align-items-start"><div><h2 className="h5">{contact.title || "Liên hệ"}</h2><div className="text-muted">{contact.name} · {contact.created_at ? new Date(contact.created_at).toLocaleString("vi-VN") : ""}</div></div><span className={`badge text-bg-${Number(contact.status) === 1 ? "secondary" : "danger"}`}>{Number(contact.status) === 1 ? "Đã xem" : "Chưa xem"}</span></div><hr /><dl className="row"><dt className="col-sm-3">Email</dt><dd className="col-sm-9">{contact.email || "—"}</dd><dt className="col-sm-3">Điện thoại</dt><dd className="col-sm-9">{contact.phone || "—"}</dd></dl><h3 className="h6">Nội dung</h3><p className="mb-4" style={{ whiteSpace: "pre-wrap" }}>{contact.content}</p><div className="d-flex justify-content-end"><Link href="/admin/contacts" className="btn btn-outline-secondary">Quay lại danh sách</Link></div></div></>;
}
