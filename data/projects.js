// ============================================================
// VIDÉOS DU SITE — toutes hébergées sur YouTube (non répertorié).
// youtubeId = le code après youtu.be/ ou watch?v= ou shorts/
//
// latest   = section « Latest work » en haut (projets récents).
//            format: "vertical" pour un short (9:16 ou 4:5), "wide" pour du 16:9.
// projects = galerie « Selected work » (ordre de la liste = ordre affiché).
// Les catégories servent aux filtres de la galerie.
//
// VIGNETTE (optionnel) : ajoute  thumb: 1, 2 ou 3  pour prendre une image
// du début (1), du milieu (2) ou de la fin (3) de la vidéo,
// ou  thumb: "/thumbs/mon-image.jpg"  pour ta propre image (à mettre dans public/thumbs/).
// ============================================================

export const latest = [
  { id: "l1", title: "Awards Night Screen",    client: "Anita Systems", category: "Event",        youtubeId: "sNMkJNrVUF4", format: "wide" },
  { id: "l2", title: "Are you an accountant?", client: "Systima",       category: "Social media", youtubeId: "BQPnHCTc0_8", format: "vertical" },
  { id: "l3", title: "Viral social reel",      client: "Anita Systems", category: "Social media", youtubeId: "_sYDCjgdLjs", format: "vertical" },
  { id: "l4", title: "Anita Course Day",       client: "Anita Systems", category: "Event",        youtubeId: "1eiH0O5qDiY", format: "vertical" },
];

export const projects = [
  { id: 1,  title: "OLA USN",                      category: "Educational", youtubeId: "w4PMf4PuI0A" },
  { id: 2,  title: "Statens vegvesen",             category: "Corporate",   youtubeId: "AmTccYXEf0c" },
  { id: 3,  title: "BMW Hybrid",                   category: "Commercial",  youtubeId: "ITLHgZZr63s" },
  { id: 4,  title: "90S Skolen",                   category: "Educational", youtubeId: "u-5EicBFySY" },
  { id: 5,  title: "OYAT",                         category: "Corporate",   youtubeId: "X-yPI_ll2rc" },
  { id: 6,  title: "BMW X5",                       category: "Commercial",  youtubeId: "ddJStupd3UI" },
  { id: 7,  title: "USN Master",                   category: "Educational", youtubeId: "1h2VoVnjRVE" },
  { id: 8,  title: "URGO",                         category: "Commercial",  youtubeId: "Ki3InPmVQZ0" },
  { id: 9,  title: "BMW X3",                       category: "Commercial",  youtubeId: "WV-ShLTGIXY" },
  { id: 10, title: "Sweet Protection",             category: "Commercial",  youtubeId: "B7LbPjj-fXM" },
  { id: 11, title: "Bonne Maman",                  category: "Commercial",  youtubeId: "kxqQundmH_M" },
  { id: 12, title: "Mercedes – Europcar",          category: "Corporate",   youtubeId: "iGB0dAfyM1g" },
  { id: 13, title: "Auchan",                       category: "Commercial",  youtubeId: "9URO2ld9ES0" },
  { id: 14, title: "Sarenza",                      category: "Corporate",   youtubeId: "y5CIenpaQ7M" },
  { id: 15, title: "BMW xDrive xLine",             category: "Commercial",  youtubeId: "HQPGUBTDVcY" },
  { id: 16, title: "USN Student",                  category: "Educational", youtubeId: "Zdf6Qvom4Dc" },
  { id: 17, title: "Biogaran",                     category: "Commercial",  youtubeId: "rcApF57gV7s" },
  { id: 18, title: "Mamie Nova",                   category: "Commercial",  youtubeId: "gUP5tvACUME" },
  { id: 19, title: "PFG",                          category: "Commercial",  youtubeId: "u-O7ItcVMfc" },
  { id: 21, title: "BMW X2",                       category: "Commercial",  youtubeId: "H-p-JRsc80o" },
];

// Noms affichés dans la bande « clients »
export const clients = [
  "BMW", "Trinity Films", "Oyat", "PFG", "Urgo", "Europcar", "NAV", "JYSK", "Statens vegvesen", "Systima",
  "Anita Systems", "University of South-Eastern Norway", "Auchan", "Bonne Maman", "Sarenza", "Mamie Nova",
];

// Showreel hébergé sur Vimeo
export const showreelVimeoId = "1031200322";

// === COORDONNÉES ===
export const contact = {
  linkedin: "https://www.linkedin.com/in/simon-guillou-397a50135",
  email:    "guillou.s@outlook.com",
  phone:    "+4793689002",
  phoneDisplay: "+47 936 89 002",
  vimeo:    "https://vimeo.com/simonguillou",
};
