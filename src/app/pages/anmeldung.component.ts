import { Component } from '@angular/core';

@Component({
  selector: 'app-anmeldung',
  standalone: true,
  imports: [],
  styles: [
    `
      .anmeldung-section {
        max-width: 700px;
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
      .anmeldung-form {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        gap: var(--space-md);
      }
      .form-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: var(--space-md);
      }
      .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
      }
      .form-group.full {
        grid-column: 1 / -1;
      }
      label {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--color-text);
      }
      .required {
        color: var(--color-error);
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
      }
      input:focus,
      select:focus,
      textarea:focus {
        outline: none;
        border-color: var(--color-primary);
        box-shadow: 0 0 0 3px var(--color-primary-light);
      }
      textarea {
        resize: vertical;
        min-height: 100px;
      }
      .form-hinweis {
        background: var(--color-warning-bg);
        border: 1px solid var(--color-warning);
        border-radius: var(--radius-md);
        padding: var(--space-sm) var(--space-md);
        margin-top: var(--space-sm);
      }
      .form-hinweis p {
        margin: 0;
        font-size: 0.9rem;
        color: var(--color-text);
      }
      button.btn-primary {
        width: fit-content;
        margin-top: var(--space-sm);
      }
    `,
  ],
  template: `
    <section class="anmeldung-section">
      <div class="anmeldung-header">
        <h1>Mitglied werden</h1>
        <p class="subtitle">Anmeldung beim HGV Stuttgart Ost e.V.</p>
      </div>

      <form class="anmeldung-form" (submit)="onSubmit($event)">
        <div class="form-grid">
          <div class="form-group">
            <label for="vorname">Vorname <span class="required">*</span></label>
            <input type="text" id="vorname" name="vorname" required />
          </div>
          <div class="form-group">
            <label for="nachname"
              >Nachname <span class="required">*</span></label
            >
            <input type="text" id="nachname" name="nachname" required />
          </div>
          <div class="form-group">
            <label for="email"
              >E-Mail-Adresse <span class="required">*</span></label
            >
            <input type="email" id="email" name="email" required />
          </div>
          <div class="form-group">
            <label for="telefon">Telefon</label>
            <input type="tel" id="telefon" name="telefon" />
          </div>
          <div class="form-group">
            <label for="strasse">Straße & Hausnummer</label>
            <input type="text" id="strasse" name="strasse" />
          </div>
          <div class="form-group">
            <label for="plz">PLZ</label>
            <input type="text" id="plz" name="plz" />
          </div>
          <div class="form-group">
            <label for="ort">Ort</label>
            <input type="text" id="ort" name="ort" />
          </div>
          <div class="form-group">
            <label for="geburtsdatum">Geburtsdatum</label>
            <input type="date" id="geburtsdatum" name="geburtsdatum" />
          </div>
          <div class="form-group">
            <label for="mitgliedschaft">Art der Mitgliedschaft</label>
            <select id="mitgliedschaft" name="mitgliedschaft">
              <option value="Einzelperson">Einzelperson</option>
              <option value="Familie">Familie</option>
              <option value="Firma / Gewerbe">Firma / Gewerbe</option>
              <option value="Fördermitglied">Fördermitglied</option>
            </select>
          </div>
        </div>

        <div class="form-group full">
          <label for="nachricht">Nachricht / Bemerkungen</label>
          <textarea id="nachricht" name="nachricht" rows="4"></textarea>
        </div>

        <div class="form-hinweis">
          <p>
            <strong>Hinweis:</strong> Mit Absenden wird Ihr
            Standard-E-Mail-Programm geöffnet. Die Anmeldung wird als E-Mail an
            <strong>info&#64;hgv-s-ost.de</strong> vorbereitet. Bitte prüfen Sie
            die Inhalte und senden Sie die E-Mail ab.
          </p>
        </div>

        <button type="submit" class="btn btn-primary">
          Anmeldung per E-Mail vorbereiten
        </button>
      </form>
    </section>
  `,
})
export class AnmeldungComponent {
  onSubmit(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const vorname = formData.get('vorname') as string;
    const nachname = formData.get('nachname') as string;
    const email = formData.get('email') as string;
    const telefon = formData.get('telefon') as string;
    const strasse = formData.get('strasse') as string;
    const plz = formData.get('plz') as string;
    const ort = formData.get('ort') as string;
    const geburtsdatum = formData.get('geburtsdatum') as string;
    const mitgliedschaft = formData.get('mitgliedschaft') as string;
    const nachricht = formData.get('nachricht') as string;

    const subject = `Vereinsanmeldung - ${vorname} ${nachname}`;

    const body = [
      'HGV Stuttgart Ost e.V. - Vereinsanmeldung',
      '',
      `Vorname: ${vorname}`,
      `Nachname: ${nachname}`,
      `E-Mail: ${email}`,
      `Telefon: ${telefon || 'nicht angegeben'}`,
      `Straße: ${strasse || 'nicht angegeben'}`,
      `PLZ: ${plz || 'nicht angegeben'}`,
      `Ort: ${ort || 'nicht angegeben'}`,
      `Geburtsdatum: ${geburtsdatum || 'nicht angegeben'}`,
      `Art der Mitgliedschaft: ${mitgliedschaft || 'nicht angegeben'}`,
      '',
      'Nachricht / Bemerkungen:',
      nachricht || 'keine',
      '',
      '---',
      'Diese E-Mail wurde über das Anmeldeformular auf hgv-s-ost.de generiert.',
    ].join('%0A');

    const mailtoLink = `mailto:info@hgv-s-ost.de?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailtoLink;
  }
}
