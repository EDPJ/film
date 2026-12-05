/* =========================================================
   SITE CONTENT – alle Texte (Platzhalter) in DE und EN
   Hinweis: Die Reihenfolge der Filme/Team-Mitglieder muss in
   beiden Sprachen gleich sein (Bilder werden per Index zugeordnet).
   ========================================================= */
window.SITE_CONTENT = {

  /* ======================= DEUTSCH ======================= */
  de: {
    pages: {
      home:    { title: "Startseite",  description: "Platzhalter: Unabhängige Filmproduktion für Lang- und Kurzfilme." },
      films:   { title: "Filme",       description: "Platzhalter: Unsere Langfilme und Kurzfilme." },
      about:   { title: "Über uns",    description: "Platzhalter: Über unser Team und unsere Arbeitsweise." },
      imprint: { title: "Impressum",   description: "" },
      privacy: { title: "Datenschutz", description: "" }
    },
    nav: {
      home: "Startseite", films: "Filme", about: "Über uns",
      imprint: "Impressum", privacy: "Datenschutz",
      menuOpen: "Menü öffnen", menuClose: "Menü schließen",
      langLabel: "Sprache wechseln zu Englisch", mainNav: "Hauptnavigation",
      skip: "Zum Inhalt springen"
    },
    home: {
      hero: {
        kicker: "Filmproduktion · Platzhalterstadt",
        title: "Geschichten, die nachglühen",
        text: "Platzhaltertext: Wir entwickeln und produzieren Filme mit Haltung, Humor und Herz – vom ersten Funken bis zur Premiere.",
        cta: "Unsere Filme"
      },
      intro: {
        title: "Wir machen Filme mit Wärme",
        paragraphs: [
          "Platzhaltertext: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          "Platzhaltertext: Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        ],
        cta: "Mehr über uns"
      },
      quote: {
        text: "„Platzhalterzitat: Ein guter Film wärmt noch lange nach dem Abspann.“",
        cite: "– Platzhalter-Name, Festivaljury"
      },
      contact: {
        title: "Lass uns reden",
        text: "Platzhaltertext: Du hast eine Idee, ein Drehbuch oder eine Frage? Wir freuen uns auf deine Nachricht.",
        cta: "E-Mail schreiben"
      }
    },
    films: {
      title: "Filme",
      intro: "Platzhaltertext: Eine Auswahl unserer Produktionen – drei Langfilme und zwei Kurzfilme.",
      /* Dokumentarfilme gibt es im Hintergrund weiter (Typ "documentary"):
         Sobald unten ein Eintrag mit type: "documentary" steht, erscheint der Filter automatisch. */
      filters: { all: "Alle", feature: "Langfilm", documentary: "Dokumentarfilm", short: "Kurzfilm" },
      types:   { feature: "Langfilm", documentary: "Dokumentarfilm", short: "Kurzfilm" },
      empty: "Keine Filme in dieser Kategorie.",
      items: [
        { title: "Beispielfilm Eins",  year: "2025", type: "feature", genre: "Drama",     logline: "Platzhalter: Eine Familie, ein Sommer und ein Geheimnis, das nicht länger schweigen will." },
        { title: "Beispielfilm Zwei",  year: "2024", type: "feature", genre: "Roadmovie", logline: "Platzhalter: Zwei Fremde, ein kaputter Bus und eine Reise ohne Ziel." },
        { title: "Beispielfilm Drei",  year: "2023", type: "feature", genre: "Komödie",   logline: "Platzhalter: Ein Missverständnis wächst sich zum Chaos aus." },
        { title: "Beispielfilm Vier",  year: "2024", type: "short",   genre: "Komödie",   logline: "Platzhalter: Ein Missverständnis wächst sich in fünfzehn Minuten zum Chaos aus." },
        { title: "Beispielfilm Fünf",  year: "2021", type: "short",   genre: "Experimentell", logline: "Platzhalter: Bilder, Klänge und Erinnerungen in einer einzigen Einstellung." }
        /* Beispiel für eine Dokumentation (zusätzlich ein Bild in config.js ergänzen):
        , { title: "Beispiel-Doku", year: "2022", type: "documentary", genre: "Gesellschaft", logline: "Platzhalter: …" } */
      ]
    },
    about: {
      title: "Über uns",
      intro: "Platzhaltertext: Wir sind ein kleines, unabhängiges Team aus zwei Filmemacher:innen.",
      mission: {
        title: "Mission Statement",
        text: "Platzhaltertext: Wir erzählen Geschichten mit Haltung, Nähe und Handwerk – Filme, die noch lange nach dem Abspann nachwirken."
      },
      team: {
        title: "Vita",
        vitaTitle: "Vita",
        members: [
          { name: "Leon Nachname", role: "Regie & Buch", text: "Platzhaltertext: Kurzbiografie in ein bis zwei Sätzen.",
            vita: [
              { year: "0000", text: "Platzhalter: Ausbildung / Studium" },
              { year: "0000", text: "Platzhalter: Erster Kurzfilm" },
              { year: "0000", text: "Platzhalter: Erster Langfilm" }
            ] },
          { name: "Franzi Nachname", role: "Produktion", text: "Platzhaltertext: Kurzbiografie in ein bis zwei Sätzen.",
            vita: [
              { year: "0000", text: "Platzhalter: Ausbildung / Studium" },
              { year: "0000", text: "Platzhalter: Erste Produktion" },
              { year: "0000", text: "Platzhalter: Gründung der Produktionsfirma" }
            ] }
        ]
      }
    },
    imprint: {
      title: "Impressum",
      sections: [
        { h: "Angaben gemäß § 5 DDG", p: ["Morgenglut Filmproduktion GmbH<br>Musterstraße 1<br>12345 Musterstadt<br>Deutschland"] },
        { h: "Vertreten durch", p: ["Vorname Nachname, Geschäftsführung"] },
        { h: "Kontakt", p: ["Telefon: +49 (0) 123 456789<br>E-Mail: hallo@example.com"] },
        { h: "Registereintrag", p: ["Eintragung im Handelsregister.<br>Registergericht: Amtsgericht Musterstadt<br>Registernummer: HRB 00000"] },
        { h: "Umsatzsteuer-ID", p: ["Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE000000000"] },
        { h: "Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)", p: ["Vorname Nachname, Anschrift wie oben"] },
        { h: "Haftung für Inhalte", p: ["Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich."] },
        { h: "Haftung für Links", p: ["Unser Angebot enthält ggf. Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben."] },
        { h: "Urheberrecht", p: ["Die durch die Seitenbetreiber erstellten Inhalte und Werke unterliegen dem deutschen Urheberrecht."] }
      ]
    },
    privacy: {
      title: "Datenschutzerklärung",
      sections: [
        { h: "1. Verantwortlicher", p: ["Morgenglut Filmproduktion GmbH, Musterstraße 1, 12345 Musterstadt, E-Mail: hallo@example.com"] },
        { h: "2. Hosting und Server-Logfiles", p: ["Beim Aufruf dieser Website werden automatisch Informationen (z. B. IP-Adresse, Datum, Uhrzeit, aufgerufene Seite) in Server-Logfiles gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO."] },
        { h: "3. Schriftarten", p: ["Diese Website verwendet ausschließlich Systemschriften, die bereits auf deinem Gerät installiert sind. Es werden keine Schriften geladen und keine Daten an Schriftdienste übertragen."] },
        { h: "4. Externe Inhalte", p: ["Diese Website lädt keine Inhalte, Skripte oder Bilder von externen Servern Dritter."] },
        { h: "5. Spracheinstellung", p: ["Deine gewählte Sprache wird lokal in deinem Browser (localStorage) gespeichert. Es werden keine Daten an uns übertragen."] },
        { h: "6. Kontaktaufnahme", p: ["Wenn du uns per E-Mail kontaktierst, speichern wir deine Angaben zur Bearbeitung deiner Anfrage."] },
        { h: "7. Deine Rechte", p: ["Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren."] }
      ]
    },
    footer: {
      tagline: "Unabhängige Filmproduktion",
      contactTitle: "Kontakt",
      legalTitle: "Rechtliches",
      address: "Musterstraße 1<br>12345 Musterstadt",
      rights: "Alle Rechte vorbehalten."
    }
  },

  /* ======================= ENGLISH ======================= */
  en: {
    pages: {
      home:    { title: "Home",           description: "Placeholder: Independent production company for feature films and shorts." },
      films:   { title: "Films",          description: "Placeholder: Our feature films and shorts." },
      about:   { title: "About us",       description: "Placeholder: About our team and the way we work." },
      imprint: { title: "Legal Notice",   description: "" },
      privacy: { title: "Privacy Policy", description: "" }
    },
    nav: {
      home: "Home", films: "Films", about: "About us",
      imprint: "Legal Notice", privacy: "Privacy Policy",
      menuOpen: "Open menu", menuClose: "Close menu",
      langLabel: "Switch language to German", mainNav: "Main navigation",
      skip: "Skip to content"
    },
    home: {
      hero: {
        kicker: "Film production · Placeholder City",
        title: "Stories that glow on",
        text: "Placeholder text: We develop and produce films with attitude, humour and heart – from the first spark to the premiere.",
        cta: "Our films"
      },
      intro: {
        title: "We make films with warmth",
        paragraphs: [
          "Placeholder text: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          "Placeholder text: Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        ],
        cta: "More about us"
      },
      quote: {
        text: "“Placeholder quote: A good film keeps you warm long after the credits roll.”",
        cite: "– Placeholder Name, festival jury"
      },
      contact: {
        title: "Let's talk",
        text: "Placeholder text: Do you have an idea, a script or a question? We'd love to hear from you.",
        cta: "Send an email"
      }
    },
    films: {
      title: "Films",
      intro: "Placeholder text: A selection of our productions – three feature films and two shorts.",
      /* Documentaries still exist in the background (type "documentary"):
         as soon as an item with type: "documentary" is added below, its filter appears automatically. */
      filters: { all: "All", feature: "Feature", documentary: "Documentary", short: "Short" },
      types:   { feature: "Feature", documentary: "Documentary", short: "Short" },
      empty: "No films in this category.",
      items: [
        { title: "Sample Film One",   year: "2025", type: "feature", genre: "Drama",      logline: "Placeholder: A family, a summer and a secret that refuses to stay silent." },
        { title: "Sample Film Two",   year: "2024", type: "feature", genre: "Road movie", logline: "Placeholder: Two strangers, a broken-down bus and a journey without a destination." },
        { title: "Sample Film Three", year: "2023", type: "feature", genre: "Comedy",     logline: "Placeholder: A misunderstanding grows into chaos." },
        { title: "Sample Film Four",  year: "2024", type: "short",   genre: "Comedy",     logline: "Placeholder: A misunderstanding grows into chaos within fifteen minutes." },
        { title: "Sample Film Five",  year: "2021", type: "short",   genre: "Experimental", logline: "Placeholder: Images, sounds and memories in a single shot." }
        /* Example for a documentary (also add an image in config.js):
        , { title: "Sample Doc", year: "2022", type: "documentary", genre: "Society", logline: "Placeholder: …" } */
      ]
    },
    about: {
      title: "About us",
      intro: "Placeholder text: We are a small, independent team of two filmmakers.",
      mission: {
        title: "Mission statement",
        text: "Placeholder text: We tell stories with attitude, closeness and craft – films that linger long after the credits."
      },
      team: {
        title: "Bio",
        vitaTitle: "Bio",
        members: [
          { name: "Leon Lastname", role: "Direction & Writing", text: "Placeholder text: Short bio in one or two sentences.",
            vita: [
              { year: "0000", text: "Placeholder: Education / studies" },
              { year: "0000", text: "Placeholder: First short film" },
              { year: "0000", text: "Placeholder: First feature film" }
            ] },
          { name: "Franzi Lastname", role: "Production", text: "Placeholder text: Short bio in one or two sentences.",
            vita: [
              { year: "0000", text: "Placeholder: Education / studies" },
              { year: "0000", text: "Placeholder: First production" },
              { year: "0000", text: "Placeholder: Founding of the production company" }
            ] }
        ]
      }
    },
    imprint: {
      title: "Legal Notice",
      sections: [
        { h: "Information pursuant to § 5 DDG", p: ["Morgenglut Filmproduktion GmbH<br>Musterstrasse 1<br>12345 Musterstadt<br>Germany"] },
        { h: "Represented by", p: ["First Last, Managing Director"] },
        { h: "Contact", p: ["Phone: +49 (0) 123 456789<br>Email: hallo@example.com"] },
        { h: "Commercial register", p: ["Entry in the commercial register.<br>Court: Local Court Musterstadt<br>Register number: HRB 00000"] },
        { h: "VAT ID", p: ["VAT identification number pursuant to § 27a UStG: DE000000000"] },
        { h: "Responsible for content (§ 18 (2) MStV)", p: ["First Last, address as above"] },
        { h: "Liability for content", p: ["As a service provider we are responsible for our own content on these pages in accordance with general laws."] },
        { h: "Liability for links", p: ["Our site may contain links to external third-party websites over whose content we have no influence."] },
        { h: "Copyright", p: ["The content and works created by the site operators are subject to German copyright law."] }
      ]
    },
    privacy: {
      title: "Privacy Policy",
      sections: [
        { h: "1. Controller", p: ["Morgenglut Filmproduktion GmbH, Musterstrasse 1, 12345 Musterstadt, email: hallo@example.com"] },
        { h: "2. Hosting and server log files", p: ["When you visit this website, information (e.g. IP address, date, time, requested page) is automatically stored in server log files. The legal basis is Art. 6 (1) (f) GDPR."] },
        { h: "3. Fonts", p: ["This website uses only system fonts that are already installed on your device. No fonts are downloaded and no data is transmitted to font services."] },
        { h: "4. External content", p: ["This website does not load any content, scripts or images from third-party servers."] },
        { h: "5. Language setting", p: ["Your selected language is stored locally in your browser (localStorage). No data is transmitted to us."] },
        { h: "6. Contact", p: ["If you contact us by email, we store your details to process your enquiry."] },
        { h: "7. Your rights", p: ["You have the right to access, rectification, erasure, restriction of processing, data portability and objection. You may also lodge a complaint with a data protection supervisory authority."] }
      ]
    },
    footer: {
      tagline: "Independent film production",
      contactTitle: "Contact",
      legalTitle: "Legal",
      address: "Musterstrasse 1<br>12345 Musterstadt",
      rights: "All rights reserved."
    }
  }
};
