import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ContactIcons from "../../components/ContactIcons";
import { contact } from "../../data/projects";

export const metadata = { title: "Contact — Simon Guillou" };

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <section className="hero">
        <div className="viewfinder" aria-hidden="true"><i /><i /><i /><i />
          <div className="vf-label vf-tl mono"><span className="rec-dot" /> Contact</div>
        </div>
        <div className="container">
          <h1 className="display hero-name" style={{ marginTop: "48px" }}>
            <span className="hero-line"><span>Say</span></span>
            <span className="hero-line"><span><span className="text-outline">hello</span><span className="sq-dot" aria-hidden="true" /></span></span>
          </h1>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between" style={{ gap: "28px", marginTop: "40px" }}>
            <div className="flex flex-col text-2xl md:text-4xl" style={{ gap: "8px", fontWeight: 500 }}>
              <a href={`mailto:${contact.email}`} className="hover:text-[#7c3aed] transition">{contact.email}</a>
              <a href={`tel:${contact.phone}`} className="hover:text-[#7c3aed] transition">{contact.phoneDisplay}</a>
            </div>
            <ContactIcons size={30} gap="gap-8" />
          </div>
        </div>
      </section>
      <Footer cta={false} />
    </main>
  );
}
