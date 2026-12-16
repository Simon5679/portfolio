"use client";
import { useEffect, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

const SPEED = 0.6; // vitesse du défilement automatique (pixels par image)

// Planche contact qui défile toute seule en boucle.
// - pause au survol / au toucher
// - flèches ← → pour avancer d'un coup
// - on peut aussi la faire glisser à la souris ou au doigt
// - clic = photo en grand (flèches du clavier pour naviguer)
export default function StillsStrip({ photos }) {
  const [open, setOpen] = useState(null);
  const rowRef = useRef(null);
  const paused = useRef(false);
  const resumeTimer = useRef(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const n = photos.length;
  const loop = [...photos, ...photos]; // doublé pour une boucle sans fin

  // Défilement automatique
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    let pos = el.scrollLeft;
    const tick = () => {
      const half = el.scrollWidth / 2;
      if (!paused.current && open === null && !reduce) {
        pos += SPEED;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      if (el.scrollLeft >= half) { el.scrollLeft -= half; pos = el.scrollLeft; }
      if (el.scrollLeft <= 0 && pos < 0) { el.scrollLeft += half; pos = el.scrollLeft; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  const pauseFor = (ms) => {
    paused.current = true;
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => { paused.current = false; }, ms);
  };

  const nudge = (dir) => {
    const el = rowRef.current;
    if (!el) return;
    pauseFor(2500);
    if (dir < 0 && el.scrollLeft < el.clientWidth) el.scrollLeft += el.scrollWidth / 2;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: "smooth" });
  };

  // Lightbox : clavier
  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % n);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + n) % n);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, n]);

  return (
    <section id="stills" style={{ paddingTop: "90px", paddingBottom: "60px", scrollMarginTop: "40px" }}>
      <div className="container">
        <Reveal>
          <SectionTitle
            track="P1"
            note="Events · Portraits · Shoots"
            title="Stills"
            right={
              <span className="flex" style={{ gap: "8px" }}>
                <button className="stills-arrow" onClick={() => nudge(-1)} aria-label="Previous photos">←</button>
                <button className="stills-arrow" onClick={() => nudge(1)} aria-label="Next photos">→</button>
              </span>
            }
          />
        </Reveal>
      </div>

      <div
        ref={rowRef}
        className="stills-row"
        onMouseEnter={() => { paused.current = true; clearTimeout(resumeTimer.current); }}
        onMouseLeave={() => { paused.current = false; drag.current.down = false; }}
        onTouchStart={() => { paused.current = true; clearTimeout(resumeTimer.current); }}
        onTouchEnd={() => pauseFor(2500)}
        onMouseDown={(e) => { drag.current = { down: true, x: e.clientX, left: rowRef.current.scrollLeft, moved: false }; }}
        onMouseMove={(e) => {
          const d = drag.current;
          if (!d.down) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 5) d.moved = true;
          rowRef.current.scrollLeft = d.left - dx;
        }}
        onMouseUp={() => { drag.current.down = false; }}
      >
        {loop.map((src, i) => (
          <button
            key={i}
            className="still"
            onClick={() => { if (!drag.current.moved) setOpen(i % n); }}
            data-cursor="VIEW"
            aria-label={`Open photo ${(i % n) + 1}`}
            aria-hidden={i >= n ? "true" : undefined}
            tabIndex={i >= n ? -1 : 0}
          >
            <img src={src} alt="" loading={i < 6 ? "eager" : "lazy"} draggable={false} />
            <span className="mono still-n">{String((i % n) + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center fade-in" style={{ background: "rgba(5,5,5,0.96)", padding: "24px" }} onClick={() => setOpen(null)}>
          <img src={photos[open]} alt="" style={{ maxWidth: "100%", maxHeight: "86vh", objectFit: "contain" }} onClick={(e) => e.stopPropagation()} />
          <div className="mono flex items-center justify-between" style={{ position: "absolute", left: "24px", right: "24px", bottom: "20px" }}>
            <span className="muted">{String(open + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
            <span className="flex" style={{ gap: "24px" }}>
              <button onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + n) % n); }} className="hover:text-[#ff3d1f]">← Prev</button>
              <button onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % n); }} className="hover:text-[#ff3d1f]">Next →</button>
              <button onClick={() => setOpen(null)} className="muted hover:text-white">✕ Close</button>
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
