"use client";
import { useState } from "react";

// Images disponibles d'une vidéo YouTube : vignette + début / milieu / fin.
function frames(video) {
  const base = `https://i.ytimg.com/vi/${video.youtubeId}`;
  const main =
    typeof video.thumb === "string" ? video.thumb
    : typeof video.thumb === "number" ? `${base}/hq${video.thumb}.jpg`
    : video.format === "vertical" ? `${base}/oar2.jpg`
    : `${base}/maxresdefault.jpg`;
  return [main, `${base}/hq1.jpg`, `${base}/hq2.jpg`, `${base}/hq3.jpg`];
}

// Carte vidéo : au survol, la souris fait défiler la vidéo comme une timeline.
export default function VideoCard({ video, index, onOpen, aspect = "16 / 9", compact = false }) {
  const list = frames(video);
  const [pos, setPos] = useState(null); // 0 → 1
  const idx = pos === null ? 0 : 1 + Math.min(2, Math.floor(pos * 3));
  const fallback = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;

  return (
    <button
      type="button"
      onClick={() => onOpen(video)}
      className="card"
      data-cursor="PLAY"
      aria-label={`Play ${video.title}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos(Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width)));
      }}
      onMouseLeave={() => setPos(null)}
    >
      <div className="glow-wrap" style={{ aspectRatio: aspect }}>
      {/* halo coloré qui reprend l'image */}
      <img className="card-glow" src={`https://i.ytimg.com/vi/${video.youtubeId}/mqdefault.jpg`} alt="" aria-hidden="true" loading="lazy" />
      <div className="card-media" style={{ aspectRatio: aspect, position: "relative", zIndex: 1 }}>
        {/* préchargement des images de scrub */}
        {list.slice(1).map((s) => <link key={s} rel="prefetch" href={s} />)}
        <img
          src={list[idx]}
          alt={video.title}
          loading="lazy"
          onError={(e) => { if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback; }}
        />
        <span className="scrub-tc mono">{pos === null ? "" : `CLIP ${String(index).padStart(2, "0")} · ${Math.round(pos * 100)}%`}</span>
        <span className="scrub"><b style={{ width: `${(pos ?? 0) * 100}%` }} /></span>
      </div>
      </div>
      <div className="flex items-start justify-between" style={{ gap: "12px", marginTop: "14px" }}>
        <div>
          <p className="display card-title" style={compact ? { fontSize: "22px" } : undefined}>{video.title}</p>
          <p className="mono muted" style={{ marginTop: "6px" }}>
            {video.client ? `${video.client} — ${video.category}` : video.category}
          </p>
        </div>
        <span className="mono muted">{String(index).padStart(2, "0")}</span>
      </div>
    </button>
  );
}
