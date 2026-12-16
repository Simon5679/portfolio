"use client";
import { useState, useCallback } from "react";
import { projects } from "../data/projects";
import SectionTitle from "./SectionTitle";
import VideoCard from "./VideoCard";
import VideoModal from "./VideoModal";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export default function Gallery() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");
  const close = useCallback(() => setActive(null), []);
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" style={{ paddingTop: "90px", paddingBottom: "60px", scrollMarginTop: "40px" }}>
      <div className="container">
        <SectionTitle track="V3" note={`${shown.length} clips`} title="Work" />
        <div className="flex flex-wrap mono" style={{ gap: "8px", marginBottom: "40px" }}>
          {categories.map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={`chip mono ${filter === c ? "is-active" : ""}`}>{c}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ columnGap: "22px", rowGap: "48px" }}>
          {shown.map((p, i) => (
            <div key={`${filter}-${p.id}`} className="fade-in" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
              <VideoCard video={p} index={i + 1} onOpen={setActive} />
            </div>
          ))}
        </div>
      </div>
      <VideoModal video={active} onClose={close} />
    </section>
  );
}
