import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-seehof";

const campingSeehof: CampsiteConfig = {
  name: "Camping & Appartements Seehof",
  shortName: "Seehof",
  slug: "camping-seehof",
  ort: "Kramsach",
  region: "Tirol",
  brandKind: "Camping & Appartements",
  see: "Reintalersee",
  regionLong: "Alpbachtal Seenland · Tirol · Österreich",

  heroVariant: "center",

  claim: "Dein Familiensommer am Reintalersee",
  claimEmphasis: "am Reintalersee",
  emailDetail: "eure 12.000 m² große Privatliegewiese direkt am See",
  intro:
    "Am sonnigen Ostufer des Reintalersees, eingebettet in Tirols Bergwelt: großzügige Stellplätze mit See- und Bergblick, eine 12.000 m² große Privatliegewiese und ein eigenes Café-Restaurant — Camping für die ganze Familie.",

  statement: {
    text: "Vom Stellplatz zur Liegewiese, von der Liegewiese in den wärmsten Badesee Tirols.",
    emphasis: "wärmsten Badesee Tirols",
  },

  pillars: [
    {
      title: "Eingebettet in Tirols Bergwelt",
      text: "Am sonnigen Ostufer des Reintalersees liegt der Seehof, umrahmt von den Bergen rund ums Alpbachtal.",
      image: { src: `${IMG}/hero-49ba659c6f.webp`, alt: "Luftbild vom Camping Seehof mit Stellplätzen und Reintalersee" },
    },
    {
      title: "Privatliegewiese am See",
      text: "Eine 12.000 m² große Liegewiese nur für Gäste reicht mit barrierefreiem Zugang bis ans Wasser.",
      image: { src: `${IMG}/gallery-d3df437f72.webp`, alt: "Liegewiese und Stellplätze am Reintalersee beim Seehof" },
    },
    {
      title: "Küche aus eigener Landwirtschaft",
      text: "Im Café-Restaurant Seehof kommen Schmankerl und hausgemachte Kuchen aus eigener Erzeugung auf den Tisch.",
      image: { src: `${IMG}/gallery-b179569df7.webp`, alt: "Sonnenterrasse des Café-Restaurant Seehof mit Blick auf den Reintalersee" },
    },
  ],

  usps: [
    "Direkt am Reintalersee",
    "Wärmster Badesee Tirols",
    "12.000 m² Liegewiese",
    "See- & Bergblick",
    "Ganzjährig geöffnet",
    "Eigene Landwirtschaft",
  ],

  trust: {
    heading: "Ein Platz, der das ganze Jahr offen hat",
    headingEmphasis: "das ganze Jahr",
    intro:
      "Persönlich geführt und ganzjährig geöffnet: großzügige, teils terrassierte Stellplätze mit See- und Bergblick, ein eigenes Café-Restaurant aus eigener Landwirtschaft und 12.000 m² Privatliegewiese am See.",
  },

  awards: [{ label: "BeyondCamping Auszeichnung 2024" }],

  saison: { von: "Januar", bis: "Dezember" },

  hero: {
    aerial: { src: `${IMG}/hero-78e0a073f6.webp`, alt: "Luftaufnahme vom Camping Seehof am Reintalersee in Tirol" },
  },

  breather: {
    image: { src: `${IMG}/gallery-14f3fdae47.webp`, alt: "Liegewiese mit Bäumen am Ufer des Reintalersees" },
    line: "Der Reintalersee gilt als wärmster Badesee Tirols.",
  },

  camping: {
    heading: "Camping am Ostufer des Reintalersees",
    intro:
      "Sonnig gelegen, teils von Bäumen beschattet und in Terrassen angelegt — alle Plätze mit Strom und TV-Anschluss, viele mit Blick auf See und Berge.",
    features: [
      {
        title: "Stellplätze mit See- & Bergblick",
        text: "Großzügig parzellierte Plätze, teils in Terrassen angelegt — alle mit Strom und TV-Anschluss am Platz.",
        image: { src: `${IMG}/gallery-2190e543f4.webp`, alt: "Stellplätze am Reintalersee mit Blick auf die Berge" },
      },
      {
        title: "Empfang im Blockhaus",
        text: "Der Check-in liegt im urigen Holzhaus an der Einfahrt — der Platz ist das ganze Jahr geöffnet.",
        image: { src: `${IMG}/gallery-e60d0f19bc.webp`, alt: "Rezeption im Blockhaus an der Einfahrt zum Camping Seehof" },
      },
      {
        title: "Kiosk & Café-Terrasse",
        text: "Der Kiosk versorgt dich täglich mit Brötchen und Snacks, die Sonnenterrasse mit Blick auf den See.",
        image: { src: `${IMG}/gallery-1bc2f4d83b.webp`, alt: "Kiosk im Tiroler Holzhaus mit Sonnenterrasse am Seehof" },
      },
      {
        title: "12.000 m² Privatliegewiese",
        text: "Die platzeigene Liegewiese mit barrierefreiem Seezugang steht allen Gästen kostenlos offen.",
        image: { src: `${IMG}/gallery-a0321d8b36.webp`, alt: "Privatliegewiese am Reintalersee mit Sonnenschirmen" },
      },
      {
        title: "Appartements Seehof",
        text: "Zehn Appartements mit gehobenem Komfort für alle, die lieber feste Wände als ein Vorzelt mögen.",
        image: { src: `${IMG}/gallery-804d30e16c.webp`, alt: "Wohnbereich eines Appartements im Seehof mit Massivholzmöbeln" },
      },
      {
        title: "Plätze in erster Reihe am See",
        text: "Seeplätze in der ersten Reihe direkt oberhalb des Sees — mit Strom, TV-Anschluss und teilweise Frisch- und Abwasseranschluss.",
        image: { src: `${IMG}/gallery-ce953ee3a4.webp`, alt: "Stellplätze in erster Reihe oberhalb des Reintalersees" },
      },
    ],
  },

  kinder: {
    heading: "Spielplatz, Gokarts und ein Streichelzoo",
    intro:
      "Vom Abenteuerspielplatz über die Gokarts bis zum Streichelzoo und dem flachen Seeufer — hier wird Kindern garantiert nicht langweilig.",
    features: [
      {
        title: "Abenteuerspielplatz & Gokarts",
        text: "Klettern, schaukeln und mit den Gokarts über die Wiese düsen — Spielgeräte gibt es hier reichlich.",
        image: { src: `${IMG}/gallery-0a1e98d86a.webp`, alt: "Zwei Kinder auf Gokarts beim Camping Seehof im Sommer" },
      },
      {
        title: "Streichelzoo zum Anfassen",
        text: "Im kleinen Streichelzoo warten die Ziegen darauf, von kleinen und großen Gästen gefüttert zu werden.",
        image: { src: `${IMG}/gallery-b325a68fef.webp`, alt: "Kinder füttern Ziegen im Streichelzoo am Seehof" },
      },
      {
        title: "Baden am flachen Seeufer",
        text: "Der barrierefreie Einstieg ins warme Wasser ist ideal für die ersten Schwimmversuche der Kleinen.",
        image: { src: `${IMG}/gallery-28561d62d8.webp`, alt: "Badende und Schwäne am flachen Ufer des Reintalersees" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg an den Reintalersee",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die Inntalautobahn A12 bis Ausfahrt Kramsach, am Kreisverkehr die erste Ausfahrt, dann der Beschilderung „Zu den Seen“ rund 2,5 km folgen.",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhof Brixlegg, rund 5 km entfernt — von dort per Taxi oder Bus; Abholung in Brixlegg, Rattenberg oder Kramsach auf Anfrage.",
      },
      {
        title: "Mit dem Flugzeug",
        text: "Flughafen Innsbruck rund 50 km, München etwa 130 km und Salzburg rund 180 km entfernt.",
      },
    ],
  },

  galerie: {
    heading: "Sommertage am Reintalersee",
    headingEmphasis: "Reintalersee",
    intro: "Seeluft, Liegewiese und lange Badetage — ein paar Eindrücke vom Seehof.",
    tag: "Ganzjährig geöffnet",
    moreCount: 20,
    images: [
      { src: `${IMG}/gallery-5f83df0c19.webp`, alt: "Badegäste auf der Liegewiese am Reintalersee" },
      { src: `${IMG}/gallery-568f59a806.webp`, alt: "Luftbild vom gesamten Campingareal des Seehof" },
      { src: `${IMG}/gallery-fc624f350d.webp`, alt: "Kinder am Erntewagen vor dem Restaurant Seehof mit heimischem Obst und Gemüse" },
      { src: `${IMG}/gallery-69f99b34e5.webp`, alt: "Stellplätze am Camping Seehof mit Blick auf die Tiroler Bergwelt" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am See",
    headingEmphasis: "am See",
    intro: "Wähle Zeitraum und Stellplatz — wir melden uns persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "Verfügbare Stellplätze ab € 45 pro Nacht (Richtpreis) — zzgl. Ortstaxe und Umweltabgabe; Standard- und Seeplätze auf Anfrage.",
    highlight: { title: "Direkt am Wasser", text: "Von der Liegewiese sind es nur wenige Schritte ins kühle Nass." },
    categories: [
      { id: "terrasse", label: "Terrassenplatz", perNight: 45 },
      { id: "xl-komfort", label: "XL-Komfortstellplatz", perNight: 47 },
      { id: "seeplatz", label: "Seeplatz" },
    ],
  },

  kontakt: {
    coords: { lat: 47.461454, lng: 11.907301 },
    tel: "+43 (0)5337 / 63541",
    telHref: "tel:+43533763541",
    mail: "info@camping-seehof.com",
    adresse: "Moosen 42 · 6233 Kramsach · Tirol",
  },

  languages: ["DE", "EN", "NL"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Appartements", href: "#camping" },
    ]},
    { label: "Familie", href: "#kinder" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default campingSeehof;
