import { projects, latest } from "../data/projects";
import Timecode from "./Timecode";
import WordSwap from "./WordSwap";

const strip = [...latest.filter((v) => v.format !== "vertical"), ...projects];

export default function Hero() {
  const frames = [...strip, ...strip]; // doublé pour une boucle continue
  return (
    <>
      <section className="hero">
        {/* Cadre de viseur caméra */}
        <div className="viewfinder" aria-hidden="true">
          <i /><i /><i /><i />
          <div className="vf-label vf-tl mono"><span className="rec-dot" /> REC</div>
          <div className="vf-label vf-tr mono"><Timecode /></div>
          <div className="vf-label vf-bl mono muted hidden md:flex">Oslo · 59.91°N 10.75°E</div>
          <div className="vf-label vf-br mono muted hidden md:flex">4K · 25 FPS</div>
        </div>

        <div className="container" style={{ position: "relative" }}>
          <h1 className="display hero-name">
            <span className="hero-line"><span>Simon</span></span>
            <span className="hero-line"><span className="text-outline">Guillou</span></span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between fade-in" style={{ gap: "36px", marginTop: "36px", animationDelay: "0.4s" }}>
            <p className="text-2xl md:text-4xl" style={{ maxWidth: "720px", lineHeight: 1.15, fontWeight: 500, letterSpacing: "-0.02em" }}>
              Creator from Oslo for{" "}
              <WordSwap words={["film.", "editing.", "colour grading.", "motion.", "commercials.", "social media."]} />
            </p>

            <div className="flex items-center" style={{ gap: "22px" }}>
              <a href="#work" className="film-btn" data-cursor="WORK">
                <span className="fill" />
                <span className="label">See the work</span>
                <span className="arrow">→</span>
              </a>
              <a href="#showreel" className="spin-badge" aria-label="Play showreel" data-cursor="PLAY">
                <svg className="spin-ring" viewBox="0 0 200 200" aria-hidden="true">
                  <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
                  <text fill="#efece6" style={{ fontFamily: "var(--font-mono)", fontSize: "15px", letterSpacing: "5px" }}>
                    <textPath href="#circ">PLAY SHOWREEL ✦ PLAY SHOWREEL ✦ </textPath>
                  </text>
                </svg>
                <span className="core">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#000"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pellicule qui défile */}
      <div className="filmstrip-wrap" aria-hidden="true">
      <div className="filmstrip marquee">
        <div className="marquee-track">
          {frames.map((p, i) => (
            <div key={i} className="frame">
              <img src={`https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg`} alt="" />
            </div>
          ))}
        </div>
      </div>
      </div>
    </>
  );
}
