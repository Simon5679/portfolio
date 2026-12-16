"use client";
import { useEffect, useRef, useState } from "react";
import { showreelVimeoId, projects, latest } from "../data/projects";
import AmbientGlow from "./AmbientGlow";

const glowIds = [...latest.filter((v) => v.format !== "vertical"), ...projects].slice(0, 10).map((p) => p.youtubeId);
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

// Showreel Vimeo. À la fin de la vidéo, on recharge le lecteur pour revenir
// à l'image de départ : l'écran « D'autres vidéos de… » de Vimeo n'apparaît pas.
export default function Showreel() {
  const ref = useRef(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const send = (msg) =>
      ref.current?.contentWindow?.postMessage(JSON.stringify(msg), "https://player.vimeo.com");
    const onMessage = (e) => {
      if (e.origin !== "https://player.vimeo.com") return;
      if (e.source !== ref.current?.contentWindow) return;
      let data = e.data;
      try { if (typeof data === "string") data = JSON.parse(data); } catch { return; }
      if (data?.event === "ready") {
        send({ method: "addEventListener", value: "ended" });
        send({ method: "addEventListener", value: "finish" });
      }
      if (data?.event === "ended" || data?.event === "finish") setRound((n) => n + 1);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <section id="showreel" style={{ paddingTop: "90px", paddingBottom: "60px", scrollMarginTop: "40px" }}>
      <div className="container">
        <Reveal>
          <SectionTitle track="V1" note="Edit · Colour · Sound" title="Showreel" />
          <div className="glow-wrap">
          <AmbientGlow ids={glowIds} />
          <div style={{ position: "relative", zIndex: 1, aspectRatio: "16 / 9", background: "#000", border: "1px solid #232323" }}>
            <iframe
              key={round}
              ref={ref}
              src={`https://player.vimeo.com/video/${showreelVimeoId}?title=0&byline=0&portrait=0&color=6d28d9&dnt=1&api=1`}
              style={{ width: "100%", height: "100%", border: 0 }}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Showreel"
            />
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
