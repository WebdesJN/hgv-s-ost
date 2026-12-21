/**
 * Vorläufige Fotos aus Stuttgart-Ost von Wikimedia Commons (freie Lizenzen).
 * Verkleinerte Kopien liegen in public/bilder/. Sobald eigene Fotos vorliegen, hier austauschen.
 * Die Namensnennung erscheint im Bildnachweis im Footer – bei CC BY / CC BY-SA ist sie Pflicht.
 */
export interface StadtteilBild {
  /** Dateiname in public/bilder/ */
  lokal: string;
  /** Originaldatei bei Wikimedia Commons (Quelle für den Bildnachweis) */
  datei: string;
  titel: string;
  autor: string;
  lizenz: string;
  lizenzUrl: string;
  /** Hinweis auf eigene Bearbeitung, z. B. „zugeschnitten“ (bei CC BY-SA anzugeben) */
  bearbeitung?: string;
}

const LIZENZ = {
  'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/deed.de',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/deed.de',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/deed.de',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/deed.de',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/deed.de',
} as const;

function bild(
  lokal: string,
  datei: string,
  titel: string,
  autor: string,
  lizenz: keyof typeof LIZENZ,
  bearbeitung?: string,
): StadtteilBild {
  return { lokal, datei, titel, autor, lizenz, lizenzUrl: LIZENZ[lizenz], bearbeitung };
}

export const BILDER = {
  ostVomFernsehturm: bild('ost-vom-fernsehturm.jpg', 'Stuttgart-Ost vom Fernsehturm.jpg', 'Stuttgart-Ost vom Fernsehturm', 'Andreas Praefcke', 'CC BY 3.0'),
  uhlandshoehe: bild('uhlandshoehe-sternwarte.jpg', 'Sternenwarte Uhlandhöhe 2015-12-05.JPG', 'Sternwarte auf der Uhlandshöhe', 'Aerial video capture', 'CC BY-SA 4.0'),
  gaisburg: bild('gaisburg.jpg', 'StgtGaisburg05.jpg', 'Gaisburg', 'Ziegler175', 'CC0'),
  bergerKirche: bild('berger-kirche.jpg', 'Berger Kirche.jpg', 'Berger Kirche', 'Giftzwerg 88', 'CC BY-SA 3.0'),
  gerokstrasse: bild('gerokstrasse.jpg', 'Stadtbahn Stuttgart Gerokstraße 3007.JPG', 'Stadtbahn an der Gerokstraße', 'Joma2411', 'CC BY-SA 4.0'),
  eduardPfeifferPlatzBrunnen: bild('eduard-pfeiffer-platz-brunnen.jpg', 'Jünglings-Brunnen, Eduard-Pfeiffer-Platz, Stuttgart.jpg', 'Jünglingsbrunnen am Eduard-Pfeiffer-Platz', 'Fyrtaarn', 'CC BY-SA 4.0'),
  eduardPfeifferPlatzDenkstein: bild('eduard-pfeiffer-platz-denkstein.jpg', 'Denkstein, Eduard-Pfeiffer-Platz, Stuttgart.jpg', 'Denkstein am Eduard-Pfeiffer-Platz', 'Fyrtaarn', 'CC BY-SA 4.0', 'zugeschnitten'),
} satisfies Record<string, StadtteilBild>;

export const ALLE_BILDER: StadtteilBild[] = Object.values(BILDER);

/** Pfad zur lokalen Kopie (relativ zum base href). */
export function bildUrl(b: StadtteilBild): string {
  return `bilder/${b.lokal}`;
}

/** Seite der Datei bei Wikimedia Commons (Quelle für den Bildnachweis). */
export function bildQuelle(b: StadtteilBild): string {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(b.datei.replace(/ /g, '_'))}`;
}
