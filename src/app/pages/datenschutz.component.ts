import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-datenschutz',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="datenschutz-section">
      <div class="datenschutz-header">
        <h1>Datenschutzerklärung</h1>
        <p class="subtitle">HGV Stuttgart Ost e.V.</p>
      </div>

      <div class="datenschutz-content">
        <h2>Verantwortlicher</h2>
        <p>
          Handels- und Gewerbeverein Stuttgart-Ost e.V. (HGV)<br />
          Ostendstraße 35, 70190 Stuttgart<br />
          <a href="mailto:info&#64;hgv-s-ost.de">info&#64;hgv-s-ost.de</a> ·
          <a href="tel:+4971123190898">0711 23 19 08 98</a>
        </p>
        <p>Angaben zur Vertretung finden Sie im <a routerLink="/impressum">Impressum</a>.</p>

        <h2>Besuch der Website</h2>
        <p>
          GitHub Pages liefert diese Website aus. Bei jedem Abruf erhält GitHub technische
          Verbindungsdaten und protokolliert die IP-Adresse zum Schutz vor Missbrauch.
          Unser berechtigtes Interesse ist der sichere und zuverlässige Betrieb der Website
          (Art. 6 Abs. 1 Buchst. f DSGVO).
          <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>
        </p>
        <p>
          Für die Schriftart Inter lädt Ihr Browser Schriftdateien von Google Fonts.
          Dabei erhält Google Ihre IP-Adresse und technische Angaben zur Anfrage.
          <a href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung von Google</a>
        </p>

        <h2>Aktuelles und Mitgliederverzeichnis</h2>
        <p>
          Für Beiträge, Bilder und das <a routerLink="/mitglieder">Mitgliederverzeichnis</a>
          ruft Ihr Browser Daten von Supabase ab. Dabei werden Ihre IP-Adresse und die angefragte
          Ressource an den Dienst übermittelt. Bei extern eingebundenen Beitragsbildern erhält
          auch der jeweilige Bildanbieter die Anfrage.
        </p>
        <p>
          Wir stellen unsere Mitgliedsbetriebe öffentlich vor, damit Interessierte sie finden und
          kontaktieren können. Je nach Eintrag sind Firma, Branche, Ansprechperson, Adresse,
          Telefonnummer, E-Mail-Adresse und Website öffentlich sichtbar. Grundlage ist unser
          berechtigtes Interesse an der Darstellung der Mitgliedsbetriebe und der Information
          über das Vereinsleben (Art. 6 Abs. 1 Buchst. f DSGVO). Für eine Korrektur oder Entfernung
          Ihres Eintrags <a routerLink="/kontakt">kontaktieren Sie uns bitte</a>.
        </p>
        <p>
          Für den geschützten Verwaltungsbereich prüft Supabase die Anmeldedaten und speichert
          Sitzungsinformationen im lokalen Speicher des Browsers. Sie halten die Anmeldung
          aufrecht. Melden Sie sich auf gemeinsam genutzten Geräten nach der Arbeit ab.
          <a href="https://supabase.com/privacy">Datenschutzerklärung von Supabase</a>
        </p>
        <p>
          Bei der Nutzung dieser Dienste können Daten auch außerhalb des Europäischen
          Wirtschaftsraums verarbeitet werden, insbesondere in den USA. Informationen zu
          den jeweiligen Übermittlungen finden Sie in den verlinkten Datenschutzhinweisen.
        </p>

        <h2>Kontakt und Mitgliedsantrag</h2>
        <p>
          Bei allgemeinen Anfragen verwenden wir Ihre Kontaktdaten und Ihre Nachricht, um
          Ihnen zu antworten (Art. 6 Abs. 1 Buchst. f DSGVO). Geht es um die Anbahnung oder
          Durchführung einer Mitgliedschaft, gilt Art. 6 Abs. 1 Buchst. b DSGVO.
        </p>
        <p>
          Das <a routerLink="/anmeldung">Beitrittsformular</a> übergibt Ihre Eingaben einschließlich
          der Bankverbindung an Ihr E-Mail-Programm. Der Verein erhält die Angaben erst, wenn
          Sie die Nachricht versenden. Sie können den Antrag auch auf Papier abgeben.
          Wir verwenden die Daten zur Bearbeitung des Antrags, zur Mitgliederverwaltung
          und zum Beitragseinzug. Bei Lastschrift erhalten die beteiligten Banken die
          erforderlichen Zahlungsdaten.
        </p>

        <h2>Externe Links</h2>
        <p>
          Links zu Google Maps, den Websites von Mitgliedern und den Bildquellen führen zu
          anderen Anbietern. Wenn Sie einen Kartenlink öffnen, wird die ausgewählte
          Geschäftsadresse als Suchanfrage an Google Maps übermittelt.
        </p>

        <h2>Speicherdauer</h2>
        <p>
          Wir löschen Anfragen nach abschließender Bearbeitung und Mitgliedsdaten, sobald
          sie nach Ende der Mitgliedschaft und Abrechnung der Beiträge nicht mehr benötigt
          werden. Für Unterlagen mit gesetzlichen Aufbewahrungspflichten gilt die jeweilige
          gesetzliche Frist (Art. 6 Abs. 1 Buchst. c DSGVO).
        </p>

        <h2>Ihre Rechte</h2>
        <p>
          Unter den gesetzlichen Voraussetzungen können Sie Auskunft, Berichtigung, Löschung,
          Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen. Eine erteilte
          Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen.
        </p>
        <p>
          <strong>Widerspruchsrecht nach Art. 21 DSGVO</strong><br />
          Soweit wir Daten aufgrund berechtigter Interessen verarbeiten, können Sie aus Gründen,
          die sich aus Ihrer besonderen Situation ergeben, widersprechen. Schreiben Sie uns
          zum Beispiel an <a href="mailto:info&#64;hgv-s-ost.de">info&#64;hgv-s-ost.de</a>.
        </p>
        <p>
          Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, etwa beim
          <a href="https://www.baden-wuerttemberg.datenschutz.de/beschwerde/">Landesbeauftragten
          für den Datenschutz und die Informationsfreiheit Baden-Württemberg</a>.
        </p>
      </div>
    </section>
  `,
  styles: [
    `
      .datenschutz-section {
        max-width: 800px;
        margin: 0 auto;
        padding: var(--space-lg) 0;
      }
      .datenschutz-header {
        text-align: center;
        margin-bottom: var(--space-xl);
      }
      .datenschutz-header h1 {
        margin: 0 0 var(--space-xs);
        color: var(--color-primary);
        font-size: 2rem;
      }
      .subtitle {
        margin: 0;
        color: var(--color-text-muted);
        font-size: 1rem;
      }
      .datenschutz-content {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
        box-shadow: var(--shadow-sm);
        line-height: 1.6;
        color: var(--color-text);
      }
      .datenschutz-content h2 {
        margin-top: 0;
        margin-bottom: var(--space-sm);
        color: var(--color-primary);
        font-size: 1.25rem;
      }
      .datenschutz-content p {
        margin: 0 0 var(--space-md);
        font-size: 0.95rem;
        color: var(--color-text);
      }
    `,
  ],
})
export class DatenschutzComponent {}