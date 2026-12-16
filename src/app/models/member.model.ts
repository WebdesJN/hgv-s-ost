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

/** Ansprechperson – nur wenn sie nicht schon der Anzeigename ist. */
export function memberContactPerson(m: Member): string {
  if (!m.firma?.trim()) return '';
  return `${m.vorname ?? ''} ${m.nachname ?? ''}`.trim();
}
