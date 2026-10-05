"use client";
import { useEffect } from "react";

// Nạp JS của Bootstrap (dropdown, collapse...) sau khi trang đã hydrate
export default function BootstrapJs() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  return null;
}
