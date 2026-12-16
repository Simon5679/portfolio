"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

const SPEED = 0.6; // vitesse du défilement automatique (pixels par image)

// Planche contact qui défile toute seule en boucle.
// - flèches ← → (boutons ou clavier) : photo par photo
// - barre en dessous : un repère par photo, clic pour y aller
// - pause au survol / au toucher, glisser à la souris ou au doigt
// - clic sur une photo = en grand
export default function StillsStrip({ photos }) {
  const [open, setOpen] = useState(null);
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef(null);
  const rowRef = useRef(null);
  const paused = useRef(false);
  const resumeTimer = useRef(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const n = photos.length;
  const loop = [...photos, ...photos]; // doublé pour une boucle sans fin

  const items = () => Array.from(rowRef.current?.querySelectorAll(".still") || []);
  const padLeft = () => parseFloat(getComputedStyle(rowRef.current).paddingLeft) || 0;

  // Défilement automatique + suivi de la photo en cours
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    let pos = el.scrollLeft;
    let frame = 0;
    const tick = () => {
      const half = el.scrollWidth / 2;
      if (!paused.current && open === null && !reduce) {
        pos += SPEED;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      if (el.scrollLeft >= half) { el.scrollLeft -= half; pos = el.scrollLeft; }
      if (++frame % 6 === 0) {
        const p = el.scrollLeft % half;
        setProgress(half ? p / half : 0);
        const its = items();
        const pl = padLeft();
        let idx = 0;
        for (let i = 0; i < n; i++) if (its[i] && its[i].offsetLeft - pl <= p + 4) idx = i;
        setCurrent(idx);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, n]);

  const pauseFor = (ms) => {
    paused.current = true;
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => { paused.current = false; }, ms);
  };

  // Aller à la photo i (0 … n-1)
  const goTo = useCallback((i) => {
    const el = rowRef.current;
    if (!el) return;
    pauseFor(3500);
    const half = el.scrollWidth / 2;
    const its = items();
    const target = ((i % n) + n) % n;
    let left = its[target].offsetLeft - padLeft();
    // reste dans la même « copie » pour un défilement fluide
    if (el.scrollLeft >= half - 2 && left < half) left += half;
    el.scrollTo({ left, behavior: "smooth" });
    setCurrent(target);
  }, [n]);

  const step = useCallback((dir) => {
    const el = rowRef.current;
    if (!el) return;
    const its = items();
    const pl = padLeft();
    const pos = el.scrollLeft;
    // trouve la photo juste avant / après la position actuelle (sur les deux copies)
    const lefts = its.map((it) => it.offsetLeft - pl);
    let left;
    if (dir > 0) left = lefts.find((l) => l > pos + 4);
    else left = [...lefts].reverse().find((l) => l < pos - 4);
    if (left === undefined) left = dir > 0 ? lefts[n] : lefts[n - 1];
    if (dir < 0 && pos < 4) { el.scrollLeft = lefts[n]; left = lefts[n - 1]; }
    pauseFor(3500);
    el.scrollTo({ left, behavior: "smooth" });
  }, [n]);

  // Flèches du clavier quand la section est à l'écran (et pas de photo ouverte)
  useEffect(() => {
    const onKey = (e) => {
      if (open !== null) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const r = sectionRef.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      e.preventDefault();
      step(e.key === "ArrowRight" ? 1 : -1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, step]);

  // Photo en grand : clavier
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
    <section ref={sectionRef} id="stills" style={{ paddingTop: "90px", paddingBottom: "60px", scrollMarginTop: "40px" }}>
      <div className="container">
        <Reveal>
          <SectionTitle
            track="P1"
            note="Events · Portraits · Shoots"
            title="Stills"
            right={
              <span className="flex items-center" style={{ gap: "8px" }}>
                <span className="mono muted" style={{ marginRight: "8px" }}>
                  {String(current + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                </span>
                <button className="stills-arrow" onClick={() => step(-1)} aria-label="Previous photo">←</button>
                <button className="stills-arrow" onClick={() => step(1)} aria-label="Next photo">→</button>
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
        onTouchEnd={() => pauseFor(3000)}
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

      {/* Barre : un repère par photo + tête de lecture */}
      <div className="container">
        <div className="stills-bar" role="group" aria-label="Choose a photo">
          {photos.map((_, i) => (
            <button
              key={i}
              className={`stills-seg ${i === current ? "is-active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to photo ${i + 1}`}
            />
          ))}
          <span className="stills-head" style={{ left: `${progress * 100}%` }} aria-hidden="true" />
        </div>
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
