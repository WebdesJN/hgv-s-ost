import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BILDER } from '../data/stadtteil-bilder';

@Component({
  selector: 'app-impressum',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="impressum-section">
      <div class="impressum-header">
        <h1>Impressum</h1>
        <p class="subtitle">Angaben gemäß § 5 DDG</p>
      </div>

      <div class="impressum-content">
        <h2>Anbieter</h2>
        <p>
          Handels- und Gewerbeverein Stuttgart-Ost e.V. (HGV)<br />
          Geschäftsstelle<br />
          Ostendstraße 35<br />
          70190 Stuttgart
        </p>

        <h2>Vertreten durch</h2>
        <p>Thomas Rudolph, 1. Vorstand</p>

        <h2>Kontakt</h2>
        <p>
          Telefon: <a href="tel:+4971123190898">0711 23 19 08 98</a><br />
          E-Mail: <a href="mailto:info&#64;hgv-s-ost.de">info&#64;hgv-s-ost.de</a>
        </p>

        <h2>Registereintrag</h2>
        <p>
          Eingetragen im Vereinsregister<br />
          Registergericht: Amtsgericht Stuttgart<br />
          Registernummer: VR 4480
        </p>

        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>
          Thomas Rudolph<br />
          Ostendstraße 35<br />
          70190 Stuttgart
        </p>

        <h2>Haftung für Links</h2>
        <p>
          Unser Angebot enthält Links zu externen Websites, etwa zu unseren Mitgliedsbetrieben. Auf deren
          Inhalte haben wir keinen Einfluss; dafür ist der jeweilige Anbieter verantwortlich. Werden uns
          Rechtsverletzungen bekannt, entfernen wir den betreffenden Link umgehend.
        </p>

        <h2>Bildnachweis</h2>
        <p>
          Hintergrundbild der Startseite „{{ hintergrund.titel }}“ von {{ hintergrund.autor }},
          Wikimedia Commons, <a [href]="hintergrund.lizenzUrl">{{ hintergrund.lizenz }}</a>.
        </p>
        <p>
          Unter „Bildnachweise“ am Seitenende finden Sie das Vereinslogo, das Foto vom Ostendplatz
          sowie die Quellen, Urheber und Lizenzen der weiteren Fotos von Wikimedia Commons.
        </p>

        <p class="hinweis">
          Informationen zum Umgang mit Ihren Daten finden Sie in unserer
          <a routerLink="/datenschutz">Datenschutzerklärung</a>.
        </p>
      </div>
    </section>
  `,
  styles: [
    `
      .impressum-section {
        max-width: 800px;
        margin: 0 auto;
        padding: var(--space-lg) 0;
      }
      .impressum-header {
        text-align: center;
        margin-bottom: var(--space-xl);
      }
      .impressum-header h1 {
        margin: 0 0 var(--space-xs);
        color: var(--color-primary);
        font-size: 2rem;
      }
      .subtitle {
        margin: 0;
        color: var(--color-text-muted);
        font-size: 1rem;
      }
      .impressum-content {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
        box-shadow: var(--shadow-sm);
        line-height: 1.6;
        color: var(--color-text);
      }
      .impressum-content h2 {
        margin-top: 0;
        margin-bottom: var(--space-sm);
        color: var(--color-primary);
        font-size: 1.25rem;
      }
      .impressum-content p {
        margin: 0 0 var(--space-md);
        font-size: 0.95rem;
        color: var(--color-text);
      }
      .impressum-content a {
        color: var(--color-primary);
      }
      .impressum-content .hinweis {
        margin: var(--space-lg) 0 0;
        color: var(--color-text-muted);
      }
    `,
  ],
})
export class ImpressumComponent {
  readonly hintergrund = BILDER.ostVomFernsehturm;
}
