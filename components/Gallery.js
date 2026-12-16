"use client";
import { useState, useCallback } from "react";
import { projects, latest } from "../data/projects";
import SectionTitle from "./SectionTitle";
import VideoCard from "./VideoCard";
import VideoModal from "./VideoModal";

// Shorts verticaux (repris de Latest) regroupés sous « Social media »
const socials = latest
  .filter((v) => v.format === "vertical")
  .map((v) => ({ ...v, id: `s-${v.id}`, category: "Social media" }));

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category))), "Social media"];

export default function Gallery() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");
  const close = useCallback(() => setActive(null), []);
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const shownSocial = filter === "All" || filter === "Social media" ? socials : [];

  return (
    <section id="work" style={{ paddingTop: "90px", paddingBottom: "60px", scrollMarginTop: "40px" }}>
      <div className="container">
        <SectionTitle track="V3" note={`${shown.length + shownSocial.length} clips`} title="Work" />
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
        {shownSocial.length > 0 && (
          <>
            {filter === "All" && <p className="mono muted section-meta" style={{ marginTop: "64px", marginBottom: "22px", paddingBottom: "12px", borderBottom: "1px solid #232323" }}>Social media · Vertical</p>}
            <div className="social-grid">
              {shownSocial.map((p, i) => (
                <div key={`${filter}-${p.id}`} className="fade-in" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                  <VideoCard video={p} index={shown.length + i + 1} onOpen={setActive} aspect="9 / 16" compact />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <VideoModal video={active} onClose={close} />
    </section>
  );
}
