import { clients } from "../data/projects";

// « Worked with » présenté comme une vraie affiche de cinéma :
// fond photo sombre, titre au centre, générique (billing block) en bas.
const roles = ["Edited", "Photographed", "Colour graded"];

export default function Clients() {
  return (
    <section style={{ paddingTop: "50px", paddingBottom: "30px" }}>
      <div className="container">
        <div className="movie-poster">
          <div className="mp-bg" aria-hidden="true" />

          <p className="mp-top">A Simon Guillou production</p>

          <div className="mp-center">
            <p className="mp-tagline">One editor. Many stories.</p>
            <h2 className="display mp-title">Worked<br />with<span className="sq-dot" aria-hidden="true" /></h2>
          </div>

          <div className="mp-billing">
            <p className="mp-label">Starring</p>
            <p className="mp-cast">
              {clients.map((c, i) => (
                <span key={c} className={`mp-name ${c.length > 20 ? "is-long" : ""}`}>
                  {i === clients.length - 1 && <span className="mp-and">and </span>}
                  {c}
                </span>
              ))}
            </p>
            <div className="mp-crew">
              <p className="mp-role">{roles.join(" · ")} by</p>
              <p className="mp-crew-name">Simon Guillou</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
