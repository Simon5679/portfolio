"use client";
import { useState } from "react";
import { projects } from "../data/projects";

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section id="work" style={{ paddingTop: "20px", paddingBottom: "80px" }}>
      <div className="container">
        <h2 className="display text-4xl md:text-6xl leading-[1.3] pb-2 mb-20">My Work</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {projects.map((p) => (
            <div key={p.id} onClick={() => setActive(p)} className="group cursor-pointer">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#1f1f23] bg-[#111113] group-hover:border-[#7c3aed]/60 transition">
                <img
                  src={`https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg`}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition">
                  <span className="text-4xl">▶</span>
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="text-[#8a8a93] text-sm mt-1">{p.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {active && (
        <div onClick={() => setActive(null)} className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-4xl">
            <div className="aspect-video rounded-2xl overflow-hidden">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0`}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title={active.title}
              />
            </div>
            <button onClick={() => setActive(null)} className="mt-4 text-[#8a8a93] hover:text-white">
              ✕ Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}