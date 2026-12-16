"use client";
import { useEffect, useState } from "react";

// Halo « ambilight » : des images floues de tes projets qui se fondent
// lentement les unes dans les autres derrière le showreel.
export default function AmbientGlow({ ids, every = 3200, className = "" }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % ids.length), every);
    return () => clearInterval(t);
  }, [ids.length, every]);
  return (
    <div className={`ambient ${className}`} aria-hidden="true">
      {ids.map((id, k) => (
        <img
          key={id}
          src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`}
          alt=""
          className={k === i ? "is-on" : ""}
          loading="lazy"
        />
      ))}
    </div>
  );
}
