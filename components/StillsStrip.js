"use client";
import { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

// Planche contact qui défile + photo en grand au clic (flèches ← → pour naviguer).
export default function StillsStrip({ photos }) {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + photos.length) % photos.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, photos.length]);

  return (
    <section id="stills" style={{ paddingTop: "90px", paddingBottom: "60px", scrollMarginTop: "40px" }}>
      <div className="container">
        <Reveal><SectionTitle track="P1" note="Events · Portraits · Shoots" title="Stills" /></Reveal>
      </div>
      <div className="stills-row">
        {photos.map((src, i) => (
          <button key={src} className="still" onClick={() => setOpen(i)} data-cursor="VIEW" aria-label={`Open photo ${i + 1}`}>
            <img src={src} alt="" loading="lazy" />
            <span className="mono still-n">{String(i + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center fade-in" style={{ background: "rgba(5,5,5,0.96)", padding: "24px" }} onClick={() => setOpen(null)}>
          <img src={photos[open]} alt="" style={{ maxWidth: "100%", maxHeight: "86vh", objectFit: "contain" }} onClick={(e) => e.stopPropagation()} />
          <div className="mono flex items-center justify-between" style={{ position: "absolute", left: "24px", right: "24px", bottom: "20px" }}>
            <span className="muted">{String(open + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
            <span className="flex" style={{ gap: "24px" }}>
              <button onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + photos.length) % photos.length); }} className="hover:text-[#ff3d1f]">← Prev</button>
              <button onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % photos.length); }} className="hover:text-[#ff3d1f]">Next →</button>
              <button onClick={() => setOpen(null)} className="muted hover:text-white">✕ Close</button>
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
