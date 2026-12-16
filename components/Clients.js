import { clients } from "../data/projects";

// « Worked with » façon générique d'affiche de cinéma (billing block) :
// les marques sont le casting, Simon l'équipe technique. Tout est fixe.
const crew = [
  ["Edited by", "Simon Guillou"],
  ["Director of photography", "Simon Guillou"],
  ["Colourist", "Simon Guillou"],
  ["Sound", "Simon Guillou"],
];

export default function Clients() {
  return (
    <section style={{ paddingTop: "110px", paddingBottom: "40px" }}>
      <div className="container">
        <div className="poster">
          <p className="mono muted" style={{ marginBottom: "22px" }}>Worked with —</p>

          <p className="poster-small">A Simon Guillou production</p>
          <p className="poster-small" style={{ marginTop: "18px" }}>Starring</p>

          <p className="poster-cast">
            {clients.map((c, i) => (
              <span key={c}>
                {i === clients.length - 1 && <span className="poster-and">and </span>}
                <span className="poster-name">{c}</span>
                {i < clients.length - 2 && <span className="poster-dot" aria-hidden="true"> · </span>}{i === clients.length - 2 && " "}
              </span>
            ))}
          </p>

          <div className="poster-crew">
            {crew.map(([role, name]) => (
              <span key={role} className="poster-credit">
                <span className="poster-role">{role}</span>
                <span className="poster-crew-name">{name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
