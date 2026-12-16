import { showreelVimeoId } from "../data/projects";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

export default function Showreel() {
  return (
    <section id="showreel" style={{ paddingTop: "90px", paddingBottom: "60px", scrollMarginTop: "40px" }}>
      <div className="container">
        <Reveal>
          <SectionTitle track="V1" note="Edit · Colour · Sound" title="Showreel" />
          <div style={{ aspectRatio: "16 / 9", background: "#000", border: "1px solid #232323" }}>
            <iframe
              src={`https://player.vimeo.com/video/${showreelVimeoId}?title=0&byline=0&portrait=0&color=ff3d1f`}
              style={{ width: "100%", height: "100%", border: 0 }}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Showreel"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
