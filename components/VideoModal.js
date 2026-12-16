"use client";
import { useEffect } from "react";

// Lecteur YouTube plein écran. format "vertical" = short (9:16).
export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [video, onClose]);

  if (!video) return null;
  const vertical = video.format === "vertical";

  return (
    <div onClick={onClose} className="fixed inset-0 z-[60] flex items-center justify-center fade-in" style={{ background: "rgba(5,5,5,0.95)", padding: "24px" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: vertical ? "min(420px, 47vh)" : "1100px" }}>
        <div className="flex items-center justify-between mono" style={{ marginBottom: "12px" }}>
          <span className="flex items-center" style={{ gap: "8px" }}><span className="rec-dot" /> {video.title}</span>
          <button onClick={onClose} className="muted hover:text-white transition" data-cursor="CLOSE">✕ Close</button>
        </div>
        <div style={{ aspectRatio: vertical ? "9 / 16" : "16 / 9", background: "#000" }}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            style={{ width: "100%", height: "100%", border: 0 }}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title={video.title}
          />
        </div>
      </div>
    </div>
  );
}
