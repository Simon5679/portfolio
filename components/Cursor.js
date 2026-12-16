"use client";
import { useEffect, useRef, useState } from "react";

// Curseur rond qui devient « PLAY » au-dessus des vidéos (ordinateur seulement).
export default function Cursor() {
  const ref = useRef(null);
  const [label, setLabel] = useState(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let x = -100, y = -100, cx = -100, cy = -100, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      const t = e.target.closest?.("[data-cursor]");
      setLabel(t ? t.getAttribute("data-cursor") : null);
    };
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      if (ref.current) ref.current.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} className={`cursor ${label ? "is-play" : ""}`} aria-hidden="true">
      <span className="mono" style={{ fontWeight: 700 }}>{label || ""}</span>
    </div>
  );
}
