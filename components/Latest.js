"use client";
import { useState, useCallback } from "react";
import { latest } from "../data/projects";
import SectionTitle from "./SectionTitle";
import VideoCard from "./VideoCard";
import VideoModal from "./VideoModal";
import Reveal from "./Reveal";

export default function Latest() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);
  return (
    <section id="latest" style={{ paddingTop: "90px", paddingBottom: "60px", scrollMarginTop: "40px" }}>
      <div className="container">
        <Reveal><SectionTitle track="V2" note="Fresh off the timeline" title="Latest" /></Reveal>
        <div className="latest-grid">
          {latest.map((v, i) => (
            <Reveal key={v.id} delay={i * 90} className={v.format === "vertical" ? "" : "is-wide"}>
              <VideoCard video={v} index={i + 1} onOpen={setActive} aspect={v.format === "vertical" ? "9 / 16" : "16 / 9"} compact={v.format === "vertical"} />
            </Reveal>
          ))}
        </div>
      </div>
      <VideoModal video={active} onClose={close} />
    </section>
  );
}
