/* =========================================================
   SITE CONFIG – Farben, Logos, Schrift, Bilder
   Keine externen Einbindungen, keine Schriftdateien:
   es wird Palatino als Systemschrift verwendet.
   Das Stylesheet wird direkt im <head> der HTML-Seiten geladen.
   ========================================================= */
window.SITE_CONFIG = {

  brand: {
    name: "Morgenglut Filmproduktion",   // PLATZHALTER – Name bitte ersetzen
    email: "hallo@example.com"
  },

  /* ---------- Gestaltung: weiß, schwarz, beige / Leinen ---------- */
  colors: {
    background: "#FFFFFF",  // Seitenhintergrund (weiß)
    linen:      "#EFE8D8",  // Leinen (helle Flächen)
    beige:      "#DCD1B9",  // Beige (Akzentflächen, Linien)
    black:      "#1B1A18",  // Schwarz (Überschriften, Header-Akzente, Footer)
    ink:        "#1B1A18",  // Fließtext
    cream:      "#F6F1E4"   // Text auf schwarzen Flächen
  },

  /* ---------- Farben nur für die Projekte (Film-Platzhalter) ---------- */
  projectColors: {
    terracotta: "#BE4B2C",
    terracottaDark: "#8F3419",
    blue: "#8FA9BD",
    blueDark: "#5F7C92",
    paper: "#D6CEB9",
    light: "#E8E4DC",
    cream: "#FBF9F5"
  },

  /* ---------- Schrift: Palatino (Systemschrift, kein Download) ---------- */
  fonts: {
    heading: "Palatino, 'Palatino Linotype', 'Book Antiqua', 'URW Palladio L', P052, serif",
    body:    "Palatino, 'Palatino Linotype', 'Book Antiqua', 'URW Palladio L', P052, serif"
  },

  /* ---------- Logo-Links ---------- */
  logos: {
    dark:    "assets/logo-black.svg",  // für helle Hintergründe (Header)
    light:   "assets/logo-linen.svg",  // für schwarze Flächen (Footer, Bänder)
    favicon: "assets/logo-black.svg"
  },

  /* ---------- Bilder ----------
     Aktuell: lokal erzeugte Platzhalter (placeholder(...)).
     Später einfach durch eigene Dateien ersetzen, z. B. "assets/film1.jpg". */
  images: {}   // wird unten befüllt
};

/* ---------- Lokaler Platzhalterbild-Generator (SVG als Data-URI) ---------- */
function placeholder(w, h, bg, fg, label) {
  const s = Math.min(w, h) / 100;                 // Skalierung des Logo-Motivs
  const ox = (w - 100 * s) / 2, oy = (h - 100 * s) / 2;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">` +
      `<rect width="100%" height="100%" fill="${bg}"/>` +
      `<g transform="translate(${ox} ${oy}) scale(${s})" opacity=".35">` +
        `<g fill="none" stroke="${fg}" stroke-width="10">` +
          `<path d="M8 52V38L24 26V6"/><path d="M42 52V38L58 26V6"/><path d="M76 52V38L92 26V6"/>` +
        `</g>` +
        `<g fill="${fg}" fill-rule="evenodd">` +
          `<path d="M6 96A19 19 0 0 1 44 96Z M20 88a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z"/>` +
          `<path d="M46 96A19 19 0 0 1 84 96Z M60 88a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z"/>` +
        `</g>` +
      `</g>` +
      `<text x="50%" y="${h - 24}" text-anchor="middle" font-family="Palatino, serif" font-size="${Math.round(h / 28)}" fill="${fg}" opacity=".6">${label}</text>` +
    `</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

(function buildImages() {
  const c = window.SITE_CONFIG.colors;
  const p = window.SITE_CONFIG.projectColors;
  const P = placeholder;
  window.SITE_CONFIG.images = {
    about: P(900, 1100, c.linen, c.black, "Platzhalter Bild"),
    /* Reihenfolge = Reihenfolge der Filme in content.js (3 Langfilme, 2 Kurzfilme) */
    films: [
      P(800, 1000, p.blue,       p.cream,          "Platzhalter Langfilm 1"),
      P(800, 1000, p.paper,      p.terracotta,     "Platzhalter Langfilm 2"),
      P(800, 1000, p.terracotta, p.cream,          "Platzhalter Langfilm 3"),
      P(800, 1000, p.blueDark,   p.cream,          "Platzhalter Kurzfilm 1"),
      P(800, 1000, p.light,      p.terracotta,     "Platzhalter Kurzfilm 2")
    ],
    /* Headshots: Leon, Franzi */
    team: [
      P(600, 800, c.beige, c.black, "Platzhalter Headshot Leon"),
      P(600, 800, c.linen, c.black, "Platzhalter Headshot Franzi")
    ]
  };
})();

/* ---------- Theme anwenden (läuft im <head>) ---------- */
(function applyTheme() {
  const cfg = window.SITE_CONFIG;
  const c = cfg.colors;
  const f = cfg.fonts;
  const root = document.documentElement.style;

  root.setProperty("--background",   c.background);
  root.setProperty("--linen",        c.linen);
  root.setProperty("--beige",        c.beige);
  root.setProperty("--black",        c.black);
  root.setProperty("--ink",          c.ink);
  root.setProperty("--cream",        c.cream);
  root.setProperty("--font-heading", f.heading);
  root.setProperty("--font-body",    f.body);

  const icon = document.createElement("link");
  icon.rel = "icon";
  icon.type = "image/svg+xml";
  icon.href = cfg.logos.favicon;
  document.head.appendChild(icon);
})();
