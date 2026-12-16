import { clients } from "../data/projects";

// « Worked with » façon affiche de line-up de festival :
// fond dégradé violet, noms des marques dans des étiquettes.
const styles = ["lu-light", "lu-dark", "lu-violet"];
const tilts = [-1.2, 0.8, -0.6, 1.1, -0.9, 0.5];

export default function Clients() {
  return (
    <section style={{ paddingTop: "50px", paddingBottom: "30px" }}>
      <div className="container">
        <div className="lineup">
          <h2 className="display lu-title">Worked with<span className="sq-dot lu-dot" aria-hidden="true" /></h2>

          <p className="lu-intro">Featuring work for the likes of…</p>
          <ul className="lu-tags">
            {clients.map((c, i) => (
              <li key={c} className={`lu-tag ${styles[i % 3]}`} style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}>
                {c}
              </li>
            ))}
            <li className="lu-tag lu-more" style={{ transform: "rotate(0.7deg)" }}>& more to be announced…</li>
          </ul>

        </div>
      </div>
    </section>
  );
}
