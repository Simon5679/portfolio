import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Clients from "../components/Clients";
import Showreel from "../components/Showreel";
import Latest from "../components/Latest";
import Gallery from "../components/Gallery";
import Stills from "../components/Stills";
import About from "../components/About";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Latest />
      <Clients />
      <Showreel />
      <Gallery />
      <Stills />
      <About />
      <Footer />
      <BackToTop />
    </main>
  );
}
