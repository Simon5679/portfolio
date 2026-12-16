"use client";
import { useState } from "react";

// Imprimés en 3D (menus Anita Awards) : la carte tangue doucement
// et se retourne (recto / verso) au survol ou au clic.
export const pieces = [
  { front: "/print/menu-12x21-back.jpg", back: "/print/menu-12x21-front.jpg", ratio: "12 / 21", label: "Table menu", size: "12 × 21 cm" },
  { front: "/print/menu-16x20-back.jpg", back: "/print/menu-16x20-front.jpg", ratio: "16 / 20", label: "Quiz menu", size: "16 × 20 cm" },
  { front: "/print/bar-50x70.jpg", back: null, ratio: "50 / 70", label: "Bar sign", size: "50 × 70 cm" },
];

export function PrintCard({ p, i = 0, canFlip = () => true, hidden = false }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      className={`print-float ${flipped ? "is-flipped" : ""}`}
      style={{ animationDelay: `${-i * 2.2}s` }}
      onClick={() => { if (canFlip()) setFlipped((f) => !f); }}
      aria-label={`${p.label} (${p.size}) — ${flipped ? "show front" : "show back"}`}
      aria-hidden={hidden ? "true" : undefined}
      tabIndex={hidden ? -1 : 0}
    >
      <span className="print-card" style={{ aspectRatio: p.ratio }}>
        <img className="print-face" src={p.front} alt="" loading="lazy" draggable={false} />
        {p.back
          ? <img className="print-face print-back" src={p.back} alt="" loading="lazy" draggable={false} />
          : <span className="print-face print-back print-blank" aria-hidden="true" />}
      </span>
    </button>
  );
}
