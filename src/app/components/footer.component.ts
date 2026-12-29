import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOOTER_BILDER, OSTENDPLATZ, bildUrl, bildQuelle } from '../data/stadtteil-bilder';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <div class="footer-brand">
          <strong>HGV Stuttgart Ost</strong>
          <p class="footer-sub">Handels- und Gewerbeverein Stuttgart Ost e.V.</p>
        </div>
        <nav class="footer-nav">
          <a routerLink="/">Startseite</a>
          <a routerLink="/aktuelles">Aktuelles</a>
          <a routerLink="/mitglieder">Mitglieder</a>
          <a routerLink="/anmeldung">Mitglied werden</a>
          <a routerLink="/kontakt">Kontakt</a>
          <a routerLink="/impressum">Impressum</a>
          <a routerLink="/datenschutz">Datenschutz</a>
        </nav>
        <details class="credits">
          <summary>Bildnachweise</summary>
          <ul>
            <li><a [href]="ostendplatzUrl">{{ ostendplatz.titel }}</a> – Foto der Startseitengalerie</li>
            <li><a href="HGV LOGO.png">Vereinslogo des HGV Stuttgart-Ost</a></li>
            @for (b of bilder; track b.datei) {
              <li>
                <a [href]="quelle(b)" target="_blank" rel="noopener">{{ b.titel }}</a>
                – Foto: {{ b.autor }}, <a [href]="b.lizenzUrl" target="_blank" rel="noopener">{{ b.lizenz }}</a>, via Wikimedia Commons{{ b.bearbeitung ? ' (' + b.bearbeitung + ')' : '' }}
              </li>
            }
          </ul>
        </details>
        <p class="footer-copy">
          &copy; {{
            currentYear
          }} HGV Stuttgart Ost e.V.
        </p>
      </div>
    </footer>
  `,
  styles: [
    `
      .site-footer {
        background: var(--color-surface);
        color: var(--color-text);
        border-top: 1px solid var(--color-border);
        margin-top: auto;
      }
      .footer-inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
        padding: var(--space-lg) 0;
        text-align: center;
      }
      .footer-brand strong {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--color-primary);
      }
      .footer-sub {
        margin: 0;
        font-size: 0.85rem;
        color: var(--color-text-muted);
      }
      .footer-nav {
        display: flex;
        gap: 1.5rem;
        flex-wrap: wrap;
        justify-content: center;
      }
      .footer-nav a {
        color: var(--color-secondary);
        font-size: 0.9rem;
        font-weight: 500;
      }
      .footer-nav a:hover {
        color: var(--color-primary);
        text-decoration: underline;
      }
      .credits { font-size: 0.8rem; color: var(--color-text-muted); max-width: 760px; }
      .credits summary { cursor: pointer; }
      .credits ul { text-align: left; margin: 0.5rem 0 0; padding-left: 1.2rem; }
      .credits a { color: var(--color-text-muted); text-decoration: underline; }
      .footer-copy {
        margin: 0;
        font-size: 0.8rem;
        color: var(--color-text-light);
      }
    `,
  ],
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  readonly ostendplatz = OSTENDPLATZ;
  readonly ostendplatzUrl = bildUrl(OSTENDPLATZ);
  readonly bilder = FOOTER_BILDER;
  readonly quelle = bildQuelle;
}
