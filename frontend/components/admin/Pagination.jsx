"use client";

export default function Pagination({ meta, onChange }) {
  if (!meta || meta.last_page <= 1) return null;

  const current = meta.current_page;
  const last = meta.last_page;

  const pages = [];
  for (let p = 1; p <= last; p++) {
    if (p === 1 || p === last || Math.abs(p - current) <= 1) pages.push(p);
    else if (pages[pages.length - 1] !== "...") pages.push("...");
  }

  return (
    <nav className="d-flex justify-content-between align-items-center mt-3">
      <small className="text-muted">
        Hiển thị {meta.from ?? 0}-{meta.to ?? 0} / {meta.total} danh mục
      </small>

      <ul className="pagination mb-0">
        <li className={`page-item ${current === 1 ? "disabled" : ""}`}>
          <button
            type="button"
            className="page-link"
            onClick={() => onChange(current - 1)}
          >
            &laquo;
          </button>
        </li>

        {pages.map((p, i) =>
          p === "..." ? (
            <li key={`dots-${i}`} className="page-item disabled">
              <span className="page-link">…</span>
            </li>
          ) : (
            <li
              key={p}
              className={`page-item ${p === current ? "active" : ""}`}
            >
              <button
                type="button"
                className="page-link"
                onClick={() => onChange(p)}
              >
                {p}
              </button>
            </li>
          ),
        )}

        <li className={`page-item ${current === last ? "disabled" : ""}`}>
          <button
            type="button"
            className="page-link"
            onClick={() => onChange(current + 1)}
          >
            &raquo;
          </button>
        </li>
      </ul>
    </nav>
  );
}
