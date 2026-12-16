"use client";
import { useEffect, useState } from "react";

// Timecode qui tourne (25 images/seconde) depuis l'ouverture de la page.
const pad = (n) => String(n).padStart(2, "0");
export default function Timecode() {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => {
      const f = Math.floor(((performance.now() - start) / 1000) * 25);
      const s = Math.floor(f / 25);
      setTc(`${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f % 25)}`);
    }, 40);
    return () => clearInterval(id);
  }, []);
  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{tc}</span>;
}
