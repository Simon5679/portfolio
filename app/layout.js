import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Cursor from "../components/Cursor";

// Gros titres : condensée géante
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
// Texte courant
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// Timecode / petites étiquettes
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata = {
  title: "Simon Guillou — Video Editor & Videographer in Oslo",
  description:
    "Freelance video editor and videographer based in Oslo. Commercials, corporate films, social media content and documentaries — from idea and filming to editing, colour grading and delivery.",
  openGraph: {
    title: "Simon Guillou — Video Editor & Videographer",
    description: "Freelance video editor and videographer based in Oslo.",
    url: "https://simonguillou.com",
    siteName: "Simon Guillou",
    images: ["https://i.ytimg.com/vi/sNMkJNrVUF4/maxresdefault.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <div className="bg-animated" />
        <div className="bg-grain" />
        {children}
        <Cursor />
        <Analytics />
      </body>
    </html>
  );
}
