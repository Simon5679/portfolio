"use client";
import { useEffect, useState } from "react";

// Mot qui change en boucle : « Creator from Oslo for … »
export default function WordSwap({ words, every = 1700 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), every);
    return () => clearInterval(id);
  }, [words.length, every]);
  return (
    <span className="word-swap">
      <span key={i}>{words[i]}</span>
    </span>
  );
}
