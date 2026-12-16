import { contact } from "../data/projects";

export default function Footer({ cta = true }) {
  return (
    <footer style={{ marginTop: "80px", borderTop: "1px solid #232323" }}>
      {cta && <div className="container" style={{ paddingTop: "70px", paddingBottom: "60px" }}>
        <p className="cta-kicker"><span className="rec-dot" /> Have a project in mind?</p>
        <a href={`mailto:${contact.email}`} className="display big-cta" data-cursor="MAIL">
          Let&apos;s cut<br /><span className="text-outline">something</span><br />together<span className="sq-dot" aria-hidden="true" />
        </a>
      </div>}
      <div className="container mono muted flex justify-between" style={{ paddingTop: cta ? 0 : "28px", paddingBottom: "28px" }}>
        <span>© {new Date().getFullYear()} Simon Guillou</span>
        <span>Oslo, Norway</span>
      </div>
    </footer>
  );
}
