import { clients } from "../data/projects";

export default function Clients() {
  const items = [...clients, ...clients];
  return (
    <section style={{ paddingTop: "110px", paddingBottom: "40px" }}>
      <div className="container">
        <p className="mono muted" style={{ marginBottom: "26px" }}>Worked with —</p>
      </div>
      <div className="marquee">
        <div className="marquee-track names-track">
          {items.map((c, i) => (
            <span key={i} className="display whitespace-nowrap flex items-center" style={{ fontSize: "clamp(40px, 6vw, 84px)", gap: "40px" }}>
              {c} <span className="accent" style={{ fontSize: "0.5em" }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
