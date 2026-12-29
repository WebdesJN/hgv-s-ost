import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NewsService } from '../services/news.service';
import { MemberService } from '../services/member.service';
import { NewsItem } from '../models/news.model';
import { Member, MEMBER_KATEGORIEN } from '../models/member.model';
import { BILDER, StadtteilBild, bildUrl } from '../data/stadtteil-bilder';

const KATEGORIE_ICON: Record<string, string> = {
  'Einkaufen': '🛍️',
  'Essen & Trinken': '🍽️',
  'Gesundheit & Pflege': '⚕️',
  'Handwerk & Bau': '🔧',
  'Dienstleistungen': '🤝',
  'Freizeit, Sport & Wellness': '🎾',
  'Auto & Mobilität': '🚗',
  'Banken & Institutionen': '🏛️',
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero" [style.background-image]="heroBackground">
      <div class="hero-content">
        <p class="eyebrow">Handels- und Gewerbeverein Stuttgart-Ost e.V.</p>
        <h1>Der Stuttgarter Osten lebt von seinen Geschäften</h1>
        <p class="hero-sub">
          Wir sind Einzelhändler, Handwerker, Gastronomen, Praxen und Dienstleister aus Ostheim, Gablenberg,
          Gaisburg, Berg und Stöckach. Gemeinsam setzen wir uns für einen lebendigen Stadtteil ein.
        </p>
        <div class="hero-actions">
          <a routerLink="/mitglieder" class="btn btn-accent">Mitglieder entdecken</a>
          <a routerLink="/anmeldung" class="btn btn-outline">Mitglied werden</a>
        </div>
      </div>
    </section>

    <section class="stats" aria-label="Der HGV in Zahlen">
      <div><strong>{{ memberCount() || '70+' }}</strong><span>Mitgliedsbetriebe</span></div>
      <div><strong>9</strong><span>Stadtteile im Bezirk Ost</span></div>
      <div><strong>{{ categoryCount() || 8 }}</strong><span>Branchen­gruppen</span></div>
    </section>

    <section class="block">
      <div class="section-header">
        <div>
          <h2>Was suchen Sie im Osten?</h2>
          <p class="lead">Finden Sie den passenden Betrieb in Ihrer Nachbarschaft.</p>
        </div>
        <a routerLink="/mitglieder" class="btn btn-sm btn-ghost">Alle Mitglieder →</a>
      </div>
      <div class="cat-grid">
        @for (k of categories(); track k.name) {
          <a class="cat-tile" routerLink="/mitglieder" [queryParams]="{ kategorie: k.name }">
            <span class="cat-icon" aria-hidden="true">{{ k.icon }}</span>
            <span class="cat-name">{{ k.name }}</span>
            @if (k.count) {
              <span class="cat-count">{{ k.count }} {{ k.count === 1 ? 'Betrieb' : 'Betriebe' }}</span>
            }
          </a>
        }
      </div>
    </section>

    <section class="block">
      <div class="section-header">
        <div>
          <h2>Unser Osten</h2>
          <p class="lead">Aussichtspunkte, Altbauten und kurze Wege: das ist der Stuttgarter Osten.</p>
        </div>
      </div>
      <div class="gallery">
        @for (b of galerie; track b.lokal; let i = $index) {
          <figure [class.big]="i === 0">
            <img [src]="url(b)" [alt]="b.titel" loading="lazy" />
            <figcaption>{{ b.titel }}</figcaption>
          </figure>
        }
      </div>
    </section>

    <section class="block">
      <div class="section-header">
        <h2>Aktuelles aus dem Verein</h2>
        <a routerLink="/aktuelles" class="btn btn-sm btn-ghost">Alle Beiträge →</a>
      </div>
      @if (loadingNews()) {
        <div class="news-skeleton">Beiträge werden geladen …</div>
      } @else if (latestNews().length > 0) {
        <div class="news-list">
          @for (n of latestNews(); track n.id) {
            <article class="news-card">
              @if (n.kategorie) {
                <span class="badge bg-primary">{{ n.kategorie }}</span>
              }
              <h3><a [routerLink]="['/aktuelles', n.id]">{{ n.titel }}</a></h3>
              <p class="date">{{ n.veroeffentlicht_am }}</p>
              <p class="teaser">{{ n.teaser }}</p>
              <a [routerLink]="['/aktuelles', n.id]" class="read-more">Weiterlesen →</a>
            </article>
          }
        </div>
      } @else {
        <div class="empty-state">Noch keine Beiträge vorhanden.</div>
      }
    </section>

    <section class="join">
      <div>
        <h2>Ihr Betrieb gehört in den Osten? Dann auch in den HGV.</h2>
        <p>
          Als Mitglied erscheinen Sie im Verzeichnis, sind bei Aktionen im Stadtteil dabei und
          vernetzen sich mit den Nachbarbetrieben.
        </p>
      </div>
      <div class="join-actions">
        <a routerLink="/anmeldung" class="btn btn-primary">Jetzt Mitglied werden</a>
        <a routerLink="/kontakt" class="btn btn-secondary">Kontakt</a>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; padding-bottom: var(--space-2xl); }

    .hero {
      margin: var(--space-lg) 0 0;
      min-height: 460px;
      display: flex;
      align-items: flex-end;
      border-radius: var(--radius-lg);
      background-color: #0a3c38;
      background-size: cover;
      background-position: center 60%;
      color: #fff;
      padding: var(--space-2xl) var(--space-xl);
      box-shadow: var(--shadow-lg);
    }
    .hero-content { max-width: 680px; }
    .eyebrow {
      margin: 0 0 var(--space-xs);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--color-primary-light);
    }
    .hero h1 {
      margin: 0 0 var(--space-sm);
      font-size: clamp(1.9rem, 4.5vw, 3rem);
      line-height: 1.1;
      font-weight: 800;
      color: #fff;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
    }
    .hero-sub { margin: 0 0 var(--space-lg); font-size: 1.1rem; opacity: 0.95; }
    .hero-actions { display: flex; gap: var(--space-sm); flex-wrap: wrap; }
    .btn-accent { background: var(--color-accent); color: #1c1917; }
    .btn-accent:hover { background: #fbbf24; color: #1c1917; box-shadow: var(--shadow-md); }
    .btn-outline { background: rgba(255, 255, 255, 0.12); color: #fff; border: 1px solid rgba(255, 255, 255, 0.6); }
    .btn-outline:hover { background: #fff; color: var(--color-primary-hover); }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-md);
      margin: calc(-1 * var(--space-xl)) var(--space-xl) var(--space-2xl);
      position: relative;
    }
    .stats div {
      background: var(--color-surface);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-md);
      padding: var(--space-md);
      text-align: center;
      border-bottom: 3px solid var(--color-accent);
    }
    .stats strong { display: block; font-size: 2rem; color: var(--color-primary); line-height: 1.1; }
    .stats span { font-size: 0.85rem; color: var(--color-text-muted); }

    .block { margin-bottom: var(--space-2xl); }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: var(--space-md);
      flex-wrap: wrap;
      gap: var(--space-sm);
    }
    .section-header h2 { margin: 0; font-size: 1.6rem; color: var(--color-text); }
    .lead { margin: 0.25rem 0 0; color: var(--color-text-muted); }
    .btn-sm { padding: 0.4rem 0.8rem; font-size: 0.9rem; }

    .cat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: var(--space-sm); }
    .cat-tile {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      padding: var(--space-md);
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      color: var(--color-text);
      transition: var(--transition);
    }
    .cat-tile:hover { border-color: var(--color-primary); box-shadow: var(--shadow-md); transform: translateY(-2px); color: var(--color-text); }
    .cat-icon { font-size: 1.6rem; }
    .cat-name { font-weight: 700; }
    .cat-count { font-size: 0.85rem; color: var(--color-text-muted); }

    .gallery {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      grid-auto-rows: 190px;
      gap: var(--space-sm);
    }
    .gallery figure { margin: 0; position: relative; overflow: hidden; border-radius: var(--radius-md); background: var(--color-surface-hover); }
    .gallery figure.big { grid-column: span 2; grid-row: span 2; }
    .gallery img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
    .gallery figure:hover img { transform: scale(1.04); }
    .gallery figcaption {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 1.5rem 0.75rem 0.5rem;
      color: #fff;
      font-size: 0.9rem;
      font-weight: 600;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.65));
    }

    .news-skeleton, .empty-state {
      padding: var(--space-lg);
      color: var(--color-text-muted);
      background: var(--color-surface);
      border: 1px dashed var(--color-border);
      border-radius: var(--radius-md);
      text-align: center;
    }
    .news-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: var(--space-md); }
    .news-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: var(--space-lg);
      transition: var(--transition);
    }
    .news-card:hover { box-shadow: var(--shadow-md); border-color: var(--color-border-hover); }
    .news-card .badge { margin-bottom: var(--space-sm); }
    .news-card h3 { margin: 0 0 var(--space-xs); font-size: 1.1rem; }
    .news-card h3 a { color: var(--color-text); font-weight: 600; }
    .news-card h3 a:hover { color: var(--color-primary); }
    .news-card .date { font-size: 0.85rem; color: var(--color-text-muted); margin: 0 0 var(--space-sm); }
    .news-card .teaser { font-size: 0.9rem; color: var(--color-text-muted); margin: 0 0 var(--space-md); line-height: 1.5; }
    .news-card .read-more { color: var(--color-primary); font-weight: 600; font-size: 0.875rem; }

    .join {
      padding: var(--space-xl);
      border-radius: var(--radius-lg);
      background: linear-gradient(120deg, var(--color-primary-light), #fef3c7);
      display: flex;
      gap: var(--space-lg);
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
    }
    .join h2 { margin: 0 0 0.25rem; font-size: 1.4rem; }
    .join p { margin: 0; color: var(--color-text-muted); max-width: 620px; }
    .join-actions { display: flex; gap: var(--space-sm); flex-wrap: wrap; }

    @media (max-width: 760px) {
      .hero { min-height: 380px; padding: var(--space-xl) var(--space-md); }
      .stats { margin: var(--space-md) 0 var(--space-xl); grid-template-columns: 1fr 1fr 1fr; gap: var(--space-xs); }
      .stats strong { font-size: 1.5rem; }
      .gallery { grid-template-columns: 1fr 1fr; grid-auto-rows: 150px; }
    }
  `],
})
export class HomeComponent {
  private news = inject(NewsService);
  private memberService = inject(MemberService);

  readonly heroBackground =
    'linear-gradient(180deg, rgba(10, 60, 56, 0.15) 0%, rgba(10, 60, 56, 0.55) 45%, rgba(8, 47, 44, 0.92) 100%), ' +
    `url("${bildUrl(BILDER.ostVomFernsehturm)}")`;

  readonly galerie: Pick<StadtteilBild, 'lokal' | 'titel'>[] = [
    BILDER.uhlandshoehe,
    { lokal: 'ostendplatz.jpeg', titel: 'Ostendplatz' },
    BILDER.bergerKirche,
    BILDER.eduardPfeifferPlatzDenkstein,
    BILDER.gerokstrasse,
  ];
  readonly url = bildUrl;

  latestNews = signal<NewsItem[]>([]);
  loadingNews = signal(true);
  members = signal<Member[]>([]);

  memberCount = computed(() => this.members().length);
  categories = computed(() =>
    MEMBER_KATEGORIEN.map((name) => ({
      name,
      icon: KATEGORIE_ICON[name] ?? '•',
      count: this.members().filter((m) => m.kategorie === name).length,
    })).filter((k) => k.count > 0 || this.members().every((m) => !m.kategorie))
  );
  categoryCount = computed(() => this.categories().filter((k) => k.count > 0).length);

  constructor() {
    this.loadNews();
    this.memberService.getAll().then(
      (list) => this.members.set(list),
      (err) => console.error('Fehler beim Laden der Mitglieder:', err)
    );
  }

  async loadNews() {
    try {
      this.loadingNews.set(true);
      const allNews = await this.news.getAll();
      this.latestNews.set(allNews.slice(0, 3));
    } catch (err) {
      console.error('Fehler beim Laden der neuesten Beiträge:', err);
    } finally {
      this.loadingNews.set(false);
    }
  }
}
