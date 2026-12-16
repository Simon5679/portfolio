import { contact } from "../data/projects";
import ContactIcons from "./ContactIcons";

export default function Footer({ cta = true }) {
  return (
    <footer style={{ marginTop: "80px", borderTop: "1px solid #232323" }}>
      {cta && <div className="container" style={{ paddingTop: "70px", paddingBottom: "60px" }}>
        <p className="cta-kicker"><span className="rec-dot" /> Have a project in mind?</p>
        <a href={`mailto:${contact.email}`} className="display big-cta" data-cursor="MAIL">
          Let&apos;s cut<br /><span className="text-outline">something</span><span className="accent">.</span>
        </a>
        <div className="flex flex-wrap items-center justify-between mono" style={{ gap: "24px", marginTop: "56px" }}>
          <div className="flex flex-wrap" style={{ gap: "28px" }}>
            <a href={`mailto:${contact.email}`} className="hover:text-[#ff3d1f] transition" style={{ textTransform: "none" }}>{contact.email}</a>
            <a href={`tel:${contact.phone}`} className="hover:text-[#ff3d1f] transition">{contact.phoneDisplay}</a>
          </div>
          <ContactIcons size={20} gap="gap-6" />
        </div>
      </div>}
      <div className="container mono muted flex justify-between" style={{ paddingTop: cta ? 0 : "28px", paddingBottom: "28px" }}>
        <span>© {new Date().getFullYear()} Simon Guillou</span>
        <span>Oslo, Norway</span>
      </div>
    </footer>
  );
}
