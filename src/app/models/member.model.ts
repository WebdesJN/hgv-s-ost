export interface Member {
  id: string;
  /** Geschäfts- oder Firmenname, so wie er im Verzeichnis erscheint */
  firma?: string | null;
  /** Kurze Branchenangabe, z. B. „Apotheke“ */
  branche?: string | null;
  /** Oberkategorie für den Filter, z. B. „Gesundheit & Pflege“ */
  kategorie?: string | null;
  webseite?: string | null;
  /** Ansprechperson */
  vorname: string;
  nachname: string;
  email?: string;
  telefon?: string;
  strasse?: string;
  plz?: string;
  ort?: string;
  mitgliedsnummer?: string;
  eintrittsdatum?: string;
  aktiv: boolean;
  bild_url?: string;
  created_at?: string;
  updated_at?: string;
}

export const MEMBER_KATEGORIEN = [
  'Einkaufen',
  'Essen & Trinken',
  'Gesundheit & Pflege',
  'Handwerk & Bau',
  'Dienstleistungen',
  'Freizeit, Sport & Wellness',
  'Auto & Mobilität',
  'Banken & Institutionen',
] as const;

/** Name, unter dem das Mitglied angezeigt und sortiert wird. */
export function memberDisplayName(m: Member): string {
  return (m.firma?.trim() || `${m.vorname ?? ''} ${m.nachname ?? ''}`.trim()) || 'Ohne Namen';
}

/**
 * Telefonnummer mit Vorwahl. In der alten Liste fehlt sie oft:
 * „2622103“ → „0711 2622103“, „17682270097“ → „0176 82270097“, „7151561009“ → „07151 561009“.
 * Außerhalb Stuttgarts ohne erkennbare Vorwahl bleibt die Nummer unverändert.
 */
export function formatTelefon(telefon: string | undefined, ort?: string): string {
  const t = (telefon ?? '').trim();
  if (!t || t.startsWith('0') || t.startsWith('+')) return t;
  const digits = t.replace(/\D/g, '');
  if (digits.startsWith('1') && (digits.length === 10 || digits.length === 11)) {
    return `0${digits.slice(0, 3)} ${digits.slice(3)}`;
  }
  if (digits.startsWith('7151')) return `0${digits.slice(0, 4)} ${digits.slice(4)}`;
  if (!ort || ort.trim().toLowerCase() === 'stuttgart') return `0711 ${t}`;
  return t;
}

/** Ansprechperson – nur wenn sie nicht schon der Anzeigename ist. */
export function memberContactPerson(m: Member): string {
  if (!m.firma?.trim()) return '';
  return `${m.vorname ?? ''} ${m.nachname ?? ''}`.trim();
}
