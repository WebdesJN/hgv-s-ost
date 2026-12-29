import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';
import { MEMBER_KATEGORIEN } from '../models/member.model';

@Component({
  selector: 'app-anmeldung',
  standalone: true,
  imports: [RouterLink],
  styles: [
    `
      .anmeldung-section {
        max-width: 900px;
        margin: 0 auto;
        padding: var(--space-lg) 0;
      }
      .anmeldung-header {
        text-align: center;
        margin-bottom: var(--space-xl);
      }
      .anmeldung-header h1 {
        margin: 0 0 var(--space-xs);
        color: var(--color-primary);
        font-size: 2rem;
      }
      .subtitle {
        margin: 0;
        color: var(--color-text-muted);
        font-size: 1rem;
      }
      .form-card {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
        box-shadow: var(--shadow-md);
        margin-bottom: var(--space-lg);
      }
      .form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--space-md);
      }
      @media (max-width: 640px) {
        .form-grid {
          grid-template-columns: 1fr;
        }
      }
      .form-group {
        margin-bottom: var(--space-md);
      }
      .form-group.full-width {
        grid-column: 1 / -1;
      }
      label {
        display: block;
        margin-bottom: 0.5rem;
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--color-text);
      }
      input,
      select,
      textarea {
        width: 100%;
        padding: 0.75rem 1rem;
        font-size: 1rem;
        font-family: inherit;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-surface);
        color: var(--color-text);
        transition: var(--transition);
        box-sizing: border-box;
      }
      input:focus,
      select:focus,
      textarea:focus {
        outline: none;
        border-color: var(--color-primary);
        box-shadow: 0 0 0 3px var(--color-primary-light);
      }
      .radio-group {
        display: flex;
        gap: var(--space-md);
        margin-bottom: var(--space-md);
      }
      .radio-group label {
        font-weight: 500;
        cursor: pointer;
        font-size: 0.95rem;
      }
      .checkbox-item {
        display: flex;
        align-items: flex-start;
        gap: var(--space-sm);
        margin-bottom: var(--space-md);
      }
      .checkbox-item input[type="checkbox"] {
        width: auto;
        margin-top: 0.15rem;
      }
      .checkbox-item label {
        margin-bottom: 0;
        font-weight: 500;
        cursor: pointer;
      }
      .btn {
        display: inline-flex;
        align-items: center;
        gap: var(--space-xs);
        padding: 0.85rem 1.75rem;
        font-size: 1rem;
        font-weight: 600;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-surface);
        color: var(--color-text);
        cursor: pointer;
        transition: var(--transition);
        text-decoration: none;
        font-family: inherit;
      }
      .btn:hover {
        border-color: var(--color-primary);
        color: var(--color-primary);
      }
      .btn-primary {
        background: var(--color-primary);
        color: var(--color-inverse);
        border-color: var(--color-primary);
      }
      .btn-primary:hover {
        background: var(--color-primary-hover);
        border-color: var(--color-primary-hover);
      }
      .btn-secondary {
        background: var(--color-surface);
        color: var(--color-text);
        border: 1px solid var(--color-border);
      }
      .btn-secondary:hover {
        background: var(--color-surface-hover);
        border-color: var(--color-border-hover);
      }
      .actions {
        display: flex;
        gap: var(--space-md);
        justify-content: flex-end;
        margin-top: var(--space-lg);
        flex-wrap: wrap;
      }
      .hinweis-box {
        background: var(--color-warning-bg);
        border: 1px solid var(--color-warning);
        border-radius: var(--radius-md);
        padding: var(--space-sm) var(--space-md);
        margin-top: var(--space-md);
      }
      .hinweis-box p {
        margin: 0 0 var(--space-xs);
        font-size: 0.95rem;
        color: var(--color-text);
      }
      .hinweis-box p:last-child {
        margin: 0;
      }
      .success-message {
        background: var(--color-success-bg);
        border: 1px solid var(--color-success);
        border-radius: var(--radius-md);
        padding: var(--space-md);
        margin-top: var(--space-md);
        color: var(--color-success);
        font-size: 0.95rem;
      }
    `,
  ],
  template: `
    <section class="anmeldung-section">
      <div class="anmeldung-header">
        <h1>Mitglied werden</h1>
        <p class="subtitle">Anmeldung beim HGV Stuttgart Ost e.V.</p>
      </div>

      @if (submitted) {
        <div class="success-message">
          <strong>Bitte verschicken Sie den Antrag in Ihrem E-Mail-Programm.</strong>
          Falls sich kein Entwurf öffnet, nutzen Sie bitte die
          <a href="Hgv%20Beitritt-neu%2090%20Euro.pdf" download>PDF-Vorlage</a>.
        </div>
      } @else {
        <form class="form-card" (submit)="onSubmit($event)">

          <div class="form-grid">

            <div class="form-group">
              <label for="mitgliedschaftsart">Mitgliedschaftsart *</label>
              <select id="mitgliedschaftsart" name="mitgliedschaftsart" required>
                <option value="">Bitte wählen</option>
                <option value="privat">Privatperson</option>
                <option value="firma">Firma / Gewerbe</option>
              </select>
            </div>

            <div class="form-group">
              <label for="titel">Titel</label>
              <input id="titel" name="titel" type="text" placeholder="z. B. Dr., Dipl.-Ing." />
            </div>

            <div class="form-group">
              <label for="branche">Branche / Berufsbezeichnung</label>
              <input id="branche" name="branche" type="text" placeholder="z. B. Arzt, Elektriker, Händler" />
            </div>

            <div class="form-group">
              <label for="kategorie">Kategorie</label>
              <select id="kategorie" name="kategorie">
                <option value="">– keine –</option>
                @for (k of kategorien; track k) {
                  <option [value]="k">{{ k }}</option>
                }
              </select>
            </div>

            <div class="form-group">
              <label for="vorname">Vorname *</label>
              <input id="vorname" name="vorname" type="text" required placeholder="Max" />
            </div>

            <div class="form-group">
              <label for="nachname">Nachname *</label>
              <input id="nachname" name="nachname" type="text" required placeholder="Mustermann" />
            </div>

            <div class="form-group full-width">
              <label for="firma">Firma / Unternehmen</label>
              <input id="firma" name="firma" type="text" placeholder="nur bei Firmenmitgliedschaft" />
            </div>

            <div class="form-group">
              <label for="strasse">Straße / Hausnummer *</label>
              <input id="strasse" name="strasse" type="text" required placeholder="Musterstraße 1" />
            </div>

            <div class="form-group">
              <label for="plz">PLZ *</label>
              <input id="plz" name="plz" type="text" required placeholder="70184" />
            </div>

            <div class="form-group">
              <label for="ort">Ort *</label>
              <input id="ort" name="ort" type="text" required placeholder="Stuttgart" />
            </div>

            <div class="form-group">
              <label for="geburtsdatum">Geburtsdatum</label>
              <input id="geburtsdatum" name="geburtsdatum" type="date" />
            </div>

            <div class="form-group">
              <label for="telefon">Telefon</label>
              <input id="telefon" name="telefon" type="tel" placeholder="0711 1234567" />
            </div>

            <div class="form-group">
              <label for="email">E-Mail *</label>
              <input id="email" name="email" type="email" required placeholder="max@example.de" />
            </div>

            <div class="form-group">
              <label for="homepage">Homepage / Website</label>
              <input id="homepage" name="homepage" type="url" placeholder="https://www.example.de" />
            </div>

            <div class="form-group full-width">
              <label for="beitrag">Jährlicher Mitgliedsbeitrag *</label>
              <select id="beitrag" name="beitrag" required>
                <option value="">Bitte wählen</option>
                <option value="90">90 € (Standard)</option>
                <option value="45">45 € (Ermäßigt / Student)</option>
                <option value="150">150 € (Fördermitgliedschaft Firma)</option>
              </select>
            </div>

            <div class="form-group full-width">
              <label>Zahlungsart</label>
              <div class="radio-group">
                <label>
                  <input type="radio" name="zahlungsart" value="lastschrift" checked />
                  SEPA-Lastschrift
                </label>
                <label>
                  <input type="radio" name="zahlungsart" value="ueberweisung" />
                  Überweisung
                </label>
              </div>
            </div>

            <div class="form-group full-width">
              <label for="iban">IBAN *</label>
              <input id="iban" name="iban" type="text" required placeholder="DE89 3704 0044 0532 0130 00" />
            </div>

            <div class="form-group">
              <label for="bic">BIC</label>
              <input id="bic" name="bic" type="text" placeholder="COBADEFFXXX" />
            </div>

            <div class="form-group full-width">
              <label for="kontoinhaber">Kontoinhaber</label>
              <input id="kontoinhaber" name="kontoinhaber" type="text" placeholder="Max Mustermann" />
            </div>

            <div class="checkbox-item full-width">
              <input type="checkbox" id="datenschutz" name="datenschutz" required />
              <label for="datenschutz">
                Ich habe die <a routerLink="/datenschutz" target="_blank" rel="noopener">Datenschutzerklärung</a> gelesen.
              </label>
            </div>

          </div>

          <div class="actions">
            <a class="btn btn-secondary" href="Hgv%20Beitritt-neu%2090%20Euro.pdf" download>
              📄 PDF-Vorlage herunterladen
            </a>
            <button type="submit" class="btn btn-primary">
              E-Mail-Entwurf öffnen →
            </button>
          </div>

        </form>

        <div class="hinweis-box">
          <p>
            Der E-Mail-Entwurf enthält auch Ihre Bankdaten. E-Mails sind nicht immer Ende-zu-Ende
            verschlüsselt. Sie können die PDF-Vorlage auch ausdrucken und im Verein abgeben.
          </p>
          <p>
            Bei Fragen zur Mitgliedschaft helfen wir Ihnen gerne unter
            <a href="mailto:info&#64;hgv-s-ost.de">info&#64;hgv-s-ost.de</a>
            oder telefonisch unter <a href="tel:+4971123190898">0711 23 19 08 98</a> weiter.
          </p>
        </div>
      }
    </section>
  `,
})
export class AnmeldungComponent {
  readonly kategorien = MEMBER_KATEGORIEN;
  submitted = false;

  onSubmit(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const data: Record<string, string> = {};
    for (const [key, value] of formData.entries()) {
      data[key] = value as string;
    }

    const lines: string[] = [];
    lines.push('Mitgliedsantrag – HGV Stuttgart Ost e.V.');
    lines.push('==============================');
    lines.push('');

    const labelMap: Record<string, string> = {
      mitgliedschaftsart: 'Mitgliedschaftsart',
      titel: 'Titel',
      branche: 'Branche / Berufsbezeichnung',
      kategorie: 'Kategorie',
      vorname: 'Vorname',
      nachname: 'Nachname',
      firma: 'Firma',
      strasse: 'Straße / Hausnummer',
      plz: 'PLZ',
      ort: 'Ort',
      geburtsdatum: 'Geburtsdatum',
      telefon: 'Telefon',
      email: 'E-Mail',
      homepage: 'Homepage / Website',
      beitrag: 'Jährlicher Beitrag',
      zahlungsart: 'Zahlungsart',
      iban: 'IBAN',
      bic: 'BIC',
      kontoinhaber: 'Kontoinhaber',
      datenschutz: 'Datenschutzbestimmungen',
    };

    for (const [key, value] of Object.entries(data)) {
      if (value) {
        lines.push(`${labelMap[key] || key}: ${value}`);
      }
    }

    lines.push('');
    lines.push('Gesendet über die Website (Mitglied werden).');

    const body = encodeURIComponent(lines.join('\n'));
    const subject = encodeURIComponent('Mitgliedsantrag – HGV Stuttgart Ost e.V.');
    const mailtoLink = `mailto:info@hgv-s-ost.de?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
    this.submitted = true;
  }
}

