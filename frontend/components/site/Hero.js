"use client";
import { useEffect, useState } from "react";
import Img from "../Img";

export default function Hero({ slides }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);
  const go = (d) => setI((i + d + slides.length) % slides.length);
  return (
    <div className="position-relative hero">
      <Img src={slides[i].image} alt={slides[i].title} className="d-block w-100" />
      <button className="hero-btn start-0" onClick={() => go(-1)} aria-label="Ảnh trước" suppressHydrationWarning><i className="bi bi-chevron-left"></i></button>
      <button className="hero-btn end-0" onClick={() => go(1)} aria-label="Ảnh sau" suppressHydrationWarning><i className="bi bi-chevron-right"></i></button>
      <div className="hero-dots">
        {slides.map((s, k) => <button key={s.id} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Ảnh ${k + 1}`} suppressHydrationWarning />)}
      </div>
    </div>
  );
}
