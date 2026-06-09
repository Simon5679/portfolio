# Simon Guillou — Video Portfolio

Next.js + Tailwind. Dark theme, violet accent, animated background, serif headings. English.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Ajouter tes vidéos (PAS de vignette nécessaire)
Place tes fichiers .mp4 dans `public/videos/` avec EXACTEMENT ces noms :
- showreel.mp4
- projet1.mp4, projet2.mp4, ... projet12.mp4

L'aperçu de chaque vidéo est généré automatiquement à partir de la vidéo
(première image). Au survol d'un projet, l'aperçu se lit en silencieux.
Noms en minuscules, sans espace ni accent. Format .mp4 (H.264).
Convertir un .mov : ffmpeg -i in.mov -vcodec h264 -acodec aac -crf 23 out.mp4

## Projets (12)
Dans `data/projects.js` : réordonne en déplaçant les lignes, change les titres/catégories.
L'ordre projet1 → projet12 = ordre d'affichage dans la galerie.

## Coordonnées
Déjà renseignées dans `data/projects.js` (objet `contact`).

## Police des gros titres
Dans `app/layout.js` (Playfair_Display). Remplaçable par une autre Google Font serif.

## Couleurs
`app/globals.css` : fond #08080a, accent violet #6d28d9 / #7c3aed.

## Mise en ligne
Pousse sur GitHub puis importe le repo sur https://vercel.com → Deploy.
