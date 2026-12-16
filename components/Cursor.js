"use client";
import { useEffect, useRef, useState } from "react";

// Curseur rond qui suit la souris sans retard et devient « PLAY » au-dessus des vidéos
// (ordinateur seulement).
export default function Cursor() {
  const ref = useRef(null);
  const [label, setLabel] = useState(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const move = (e) => {
      if (ref.current) ref.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const t = e.target.closest?.("[data-cursor]");
      const next = t ? t.getAttribute("data-cursor") : null;
      setLabel((cur) => (cur === next ? cur : next));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div ref={ref} className={`cursor ${label ? "is-play" : ""}`} aria-hidden="true" style={{ transform: "translate3d(-100px,-100px,0)" }}>
      <span className="mono" style={{ fontWeight: 700 }}>{label || ""}</span>
    </div>
  );
}
