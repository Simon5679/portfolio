import fs from "fs";
import path from "path";
import StillsStrip from "./StillsStrip";

// Lit automatiquement les photos de public/photos (ordre alphabétique :
// nomme-les 01-xxx.jpg, 02-xxx.jpg… pour choisir l'ordre).
// Si le dossier est vide, la section ne s'affiche pas.
export default function Stills() {
  const dir = path.join(process.cwd(), "public", "photos");
  let files = [];
  try {
    files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
  } catch {}
  if (files.length === 0) return null;
  return <StillsStrip photos={files.map((f) => `/photos/${f}`)} />;
}
