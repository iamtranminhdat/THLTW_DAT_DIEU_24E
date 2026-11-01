"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Img from "../Img";

export default function Hero({ slides }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);
  const go = (d) => setI((i + d + slides.length) % slides.length);
  if (!slides.length) return null;
  const activeSlide = slides[i] ?? slides[0];
  return (
    <div className="position-relative hero">
      <Link href={`/banners/${activeSlide.id}`} className="hero-link" aria-label={`Xem banner: ${activeSlide.title}`}>
        <Img src={activeSlide.image} alt={activeSlide.title} className="d-block w-100" />
      </Link>
      {slides.length > 1 && <>
        <button type="button" className="hero-btn start-0" onClick={() => go(-1)} aria-label="Ảnh trước"><i className="bi bi-chevron-left"></i></button>
        <button type="button" className="hero-btn end-0" onClick={() => go(1)} aria-label="Ảnh sau"><i className="bi bi-chevron-right"></i></button>
        <div className="hero-dots">
          {slides.map((slide, index) => <button type="button" key={slide.id} className={index === i ? "on" : ""} onClick={() => setI(index)} aria-label={`Ảnh ${index + 1}`} />)}
        </div>
      </>}
    </div>
  );
}
