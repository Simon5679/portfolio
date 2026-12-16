import Reveal from "./Reveal";

const services = ["Editing", "Filming", "Colour grading", "Sound", "Motion graphics", "Social media"];

export default function About() {
  return (
    <section id="about" style={{ paddingTop: "90px", paddingBottom: "60px", scrollMarginTop: "40px" }}>
      <div className="container">
        <Reveal>
          <div className="flex items-center mono" style={{ gap: "12px", marginBottom: "28px", paddingBottom: "12px", borderBottom: "1px solid #232323" }}>
            <span className="track-tag">A1</span><span className="muted">About</span>
          </div>
          <p className="text-3xl md:text-6xl" style={{ lineHeight: 1.08, fontWeight: 500, letterSpacing: "-0.03em", maxWidth: "1200px" }}>
            Videographer and content creator in Oslo, trained as a video editor.{" "}
            <span className="muted">I handle the whole chain myself — from idea and filming to editing, colour grading and publishing.</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "32px", marginTop: "48px" }}>
            <p className="muted text-lg" style={{ lineHeight: 1.6, maxWidth: "560px" }}>
              Experience in TV commercials, documentaries and corporate content. Film nerd with a passion for visual storytelling.
            </p>
            <div className="flex flex-wrap" style={{ gap: "8px", alignContent: "flex-start" }}>
              {services.map((s) => <span key={s} className="chip mono" style={{ cursor: "default" }}>{s}</span>)}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
