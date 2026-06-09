import { showreelVimeoId } from "../data/projects";

export default function Showreel() {
  return (
    <section id="showreel" style={{ paddingTop: "40px", paddingBottom: "40px" }}>
      <div className="container">
        <h2 className="display text-4xl md:text-6xl leading-[1.3] pb-2 mb-20">Showreel 2025</h2>
        <div className="rounded-2xl overflow-hidden border border-[#1f1f23] bg-[#111113] aspect-video">
          <iframe
            src={`https://player.vimeo.com/video/${showreelVimeoId}?title=0&byline=0&portrait=0`}
            className="w-full h-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Showreel"
          />
        </div>
      </div>
    </section>
  );
}