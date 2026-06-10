import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

// Police des gros titres. Pour changer : remplace Playfair_Display par
// Cormorant_Garamond, Fraunces, ou Libre_Baskerville (memes options serif classiques).
const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Simon Guillou — Video Editor",
  description: "Video editing portfolio: reels, music videos, brand content.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={display.variable}>
      <body>
        <div className="bg-animated" />
        <div className="bg-lines" />
        {children}
        <Analytics/>
      </body>
    </html>
  );
}
