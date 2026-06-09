import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ContactIcons from "../../components/ContactIcons";
import { contact } from "../../data/projects";

export const metadata = { title: "Contact — Simon Guillou" };

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <section className="min-h-screen flex flex-col items-center justify-center text-center" style={{ paddingTop: "80px" }}>
        <div className="container flex flex-col items-center">
          <p className="text-[#a78bfa] text-sm font-medium tracking-[0.2em] uppercase" style={{ marginBottom: "48px" }}>
            Get in touch
          </p>
          <h1 className="display text-5xl md:text-7xl leading-[1.05] gradient-text" style={{ marginBottom: "64px" }}>
            Contact
          </h1>

          <div style={{ marginBottom: "64px" }}>
            <ContactIcons size={32} gap="gap-12" />
          </div>

          <div className="flex flex-col text-[#8a8a93]" style={{ gap: "16px" }}>
            <a href={`mailto:${contact.email}`} className="hover:text-white transition">{contact.email}</a>
            <a href={`tel:${contact.phone}`} className="hover:text-white transition">{contact.phoneDisplay}</a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}