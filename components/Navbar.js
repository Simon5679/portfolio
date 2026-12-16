import Link from "next/link";
import ContactIcons from "./ContactIcons";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md" style={{ background: "rgba(11,11,11,0.72)", borderBottom: "1px solid #1a1a1a" }}>
      <div className="container flex items-center justify-between" style={{ height: "76px" }}>
        <Link href="/" className="display" style={{ fontSize: "26px" }}>
          SG<span className="accent">●</span>
        </Link>
        <div className="hidden md:flex items-center mono" style={{ gap: "34px" }}>
          <a href="/#showreel" className="hover:text-[#ff3d1f] transition">Showreel</a>
          <a href="/#latest" className="hover:text-[#ff3d1f] transition">Latest</a>
          <a href="/#work" className="hover:text-[#ff3d1f] transition">Work</a>
          <a href="/#stills" className="hover:text-[#ff3d1f] transition">Stills</a>
          <a href="/#about" className="hover:text-[#ff3d1f] transition">About</a>
          <Link href="/contact" className="hover:text-[#ff3d1f] transition">Contact</Link>
        </div>
        <ContactIcons size={18} gap="gap-5" />
      </div>
    </nav>
  );
}
