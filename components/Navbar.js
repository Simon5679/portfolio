import Link from "next/link";
import ContactIcons from "./ContactIcons";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-[#08080a]/60 border-b border-[#1f1f23]">
      <div className="container flex items-center justify-between h-20">
        <Link href="/" className="display text-xl tracking-tight">
          SIMON GUILLOU
        </Link>
        <div className="hidden md:flex items-center gap-12 text-sm text-[#8a8a93]">
          <a href="/#showreel" className="hover:text-white transition">Showreel</a>
          <a href="/#work" className="hover:text-white transition">Work</a>
          <Link href="/contact" className="hover:text-white transition">Contact</Link>
        </div>
        <ContactIcons size={20} gap="gap-5" />
      </div>
    </nav>
  );
}
