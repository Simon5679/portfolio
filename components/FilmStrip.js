"use client";
import { useState, useCallback } from "react";
import VideoModal from "./VideoModal";

// Pellicule qui défile sous le nom : clic sur une image = la vidéo s'ouvre.
export default function FilmStrip({ videos }) {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);
  const frames = [...videos, ...videos]; // doublé pour une boucle continue
  return (
    <>
      <div className="filmstrip-wrap">
        <div className="filmstrip marquee">
          <div className="marquee-track">
            {frames.map((p, i) => (
              <button
                key={i}
                className="frame"
                onClick={() => setActive(p)}
                aria-label={`Play ${p.title}`}
                aria-hidden={i >= videos.length ? "true" : undefined}
                tabIndex={i >= videos.length ? -1 : 0}
              >
                <img src={`https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg`} alt="" draggable={false} />
                <span className="frame-play" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#000"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <VideoModal video={active} onClose={close} />
    </>
  );
}
