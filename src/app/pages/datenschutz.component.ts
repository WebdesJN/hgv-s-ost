import { Component } from '@angular/core';

@Component({
  selector: 'app-datenschutz',
  standalone: true,
  template: `
    <section class="datenschutz-section">
      <div class="datenschutz-header">
        <h1>Datenschutzbestimmungen</h1>
        <p class="subtitle">HGV Stuttgart Ost e.V.</p>
      </div>

      <div class="datenschutz-content">
        <h2>1. Verantwortlicher</h2>
        <p>
          HGV Stuttgart Ost e.V.<br />
          Ostendstraße 35<br />
          70190 Stuttgart<br />
          E-Mail: info&#64;hgv-s-ost.de
        </p>

        <h2>2. Erhebung und Verarbeitung personenbezogener Daten</h2>
        <p>
          Wir erheben und speichern personenbezogene Daten (insbesondere Name,
          Anschrift, E-Mail-Adresse, Telefonnummer, Mitgliedsdaten und
          Zahlungsdaten) nur, wenn Sie uns diese freiwillig mitteilen – etwa im
          Rahmen einer Mitgliedschaft, einer Anfrage oder über unser
          Anmeldeformular.
        </p>

        <h2>3. Zweck der Datenverarbeitung</h2>
        <p>
          Die Daten werden ausschließlich für die Verwaltung der Mitgliedschaft,
          die Kommunikation mit Mitgliedern und Interessenten sowie für
          satzungsgemäße Vereinszwecke verwendet. Eine Weitergabe an Dritte
          erfolgt nicht, es sei denn, dies ist gesetzlich vorgeschrieben oder
          Sie haben ausdrücklich eingewilligt.
        </p>

        <h2>4. Rechtsgrundlage</h2>
        <p>
          Die Verarbeitung erfolgt auf Basis von Art. 6 Abs. 1 lit. b DSGVO
          (Vertragserfüllung bzw. vorvertragliche Maßnahmen) sowie Art. 6 Abs. 1
          lit. f DSGVO (berechtigtes Interesse des Vereins).
        </p>

        <h2>5. Speicherdauer</h2>
        <p>
          Personenbezogene Daten werden nur so lange gespeichert, wie es für den
          jeweiligen Zweck erforderlich ist oder gesetzliche Aufbewahrungsfristen
          dies vorsehen.
        </p>

        <h2>6. Ihre Rechte</h2>
        <p>
          Sie haben jederzeit ein Recht auf Auskunft, Berichtigung, Löschung,
          Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch
          gegen die Verarbeitung Ihrer personenbezogenen Daten. Richten Sie Ihre
          Anfrage bitte an <strong>info&#64;hgv-s-ost.de</strong>.
        </p>

        <h2>7. Beschwerderecht</h2>
        <p>
          Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren,
          beispielsweise beim Landesbeauftragten für den Datenschutz und die
          Informationsfreiheit Baden-Württemberg.
        </p>

        <h2>8. Kontakt</h2>
        <p>
          Bei Fragen zum Datenschutz wenden Sie sich bitte an den Verantwortlichen
          unter <strong>info&#64;hgv-s-ost.de</strong>.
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