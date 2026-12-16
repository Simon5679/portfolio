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

        <div className="container hero-grid">
          <div>
            <p className="role-tag mono fade-in">Video editor &amp; videographer</p>
            <h1 className="display hero-name">
              <span className="hero-line"><span>Simon</span></span>
              <span className="hero-line"><span className="text-outline">Guillou</span></span>
            </h1>
          </div>

          <div className="hero-side fade-in" style={{ animationDelay: "0.35s" }}>
            <p className="hero-sub">
              Creator from Oslo for{" "}
              <WordSwap words={["film.", "editing.", "colour grading.", "motion.", "commercials.", "social media."]} />
            </p>

            <div className="hero-actions">
              {/* Bouton clap de cinéma */}
              <a href="#work" className="clap" data-cursor="ACTION">
                <span className="clap-top" aria-hidden="true" />
                <span className="clap-body">
                  <span className="clap-meta mono"><span>Scene 01</span><span>Take 01</span></span>
                  <span className="clap-label display">See the work <span className="clap-arrow">→</span></span>
                </span>
              </a>
              {/* Lien simple vers le showreel */}
              <a href="#showreel" className="reel-link" data-cursor="PLAY">
                <span className="reel-link-dot" aria-hidden="true">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="#000"><path d="M8 5v14l11-7z" /></svg>
                </span>
                <span>Play showreel</span>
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
