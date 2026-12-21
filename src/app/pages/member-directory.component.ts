import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BILDER, bildUrl } from '../data/stadtteil-bilder';
import { MemberService } from '../services/member.service';
import { Member, MEMBER_KATEGORIEN, formatTelefon, memberContactPerson, memberDisplayName } from '../models/member.model';

interface DirectoryEntry {
  member: Member;
  name: string;
  person: string;
  letter: string;
  searchText: string;
}

const UMLAUT: Record<string, string> = { Ä: 'A', Ö: 'O', Ü: 'U' };

@Component({
  selector: 'app-member-directory',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="dir-hero" [style.background-image]="heroBackground">
      <div class="dir-hero-text">
        <p class="eyebrow">Mitglieder des HGV Stuttgart-Ost</p>
        <h1>Einkaufen, essen, machen lassen – hier im Osten</h1>
        <p>
          Apotheken, Handwerksbetriebe, Restaurants, Praxen und Läden aus dem Stuttgarter Osten.
          Sie alle sind Mitglied im Handels- und Gewerbeverein.
        </p>
      </div>
      <div class="dir-stats">
        <div><strong>{{ entries().length }}</strong><span>Mitglieder</span></div>
        <div><strong>{{ withWebsite() }}</strong><span>mit Webseite</span></div>
      </div>
    </section>

    <section class="dir-tools">
      <input
        type="search"
        class="search-input"
        placeholder="Geschäft, Branche, Straße oder Name suchen …"
        [ngModel]="searchTerm()"
        (ngModelChange)="searchTerm.set($event)"
        aria-label="Mitglieder durchsuchen"
      />
      <div class="chips" role="group" aria-label="Nach Kategorie filtern">
        <button type="button" class="chip" [class.active]="!kategorie()" (click)="kategorie.set('')">Alle</button>
        @for (k of kategorien(); track k) {
          <button type="button" class="chip" [class.active]="kategorie() === k" (click)="kategorie.set(k)">{{ k }}</button>
        }
      </div>
    </section>

    @if (loading()) {
      <div class="state">Mitglieder werden geladen …</div>
    } @else if (filtered().length === 0) {
      <div class="state">
        Kein Treffer.
        <button type="button" class="link-btn" (click)="reset()">Filter zurücksetzen</button>
      </div>
    } @else {
      @if (!filterActive()) {
      <nav class="alphabet" aria-label="Alphabetisch springen">
        @for (l of alphabet; track l) {
          @if (letters().has(l)) {
            <a [href]="'#buchstabe-' + l" (click)="jump($event, l)">{{ l }}</a>
          } @else {
            <span>{{ l }}</span>
          }
        }
      </nav>
      }

      <p class="result-count">
        {{ filtered().length }} {{ filtered().length === 1 ? 'Eintrag' : 'Einträge' }}, alphabetisch sortiert
      </p>

      @for (g of groups(); track g.letter) {
        <section class="letter-group" [id]="'buchstabe-' + g.letter">
          @if (g.letter) {
            <h2 class="letter">{{ g.letter }}</h2>
          }
          <div class="member-grid">
            @for (e of g.entries; track e.member.id) {
              <article class="member-card" [attr.data-kat]="e.member.kategorie || ''">
                <header>
                  @if (e.member.branche) {
                    <span class="branche">{{ e.member.branche }}</span>
                  }
                  <h3>{{ e.name }}</h3>
                  @if (e.person) {
                    <p class="person">{{ e.person }}</p>
                  }
                </header>

                <ul class="facts">
                  @if (e.member.strasse) {
                    <li>
                      <span class="ico" aria-hidden="true">📍</span>
                      <a [href]="mapsUrl(e.member)" target="_blank" rel="noopener">
                        {{ e.member.strasse }}<br />{{ e.member.plz }} {{ e.member.ort }}
                      </a>
                    </li>
                  }
                  @if (e.member.telefon) {
                    <li>
                      <span class="ico" aria-hidden="true">📞</span>
                      <a [href]="'tel:' + telHref(tel(e.member))">{{ tel(e.member) }}</a>
                    </li>
                  }
                  @if (e.member.email) {
                    <li>
                      <span class="ico" aria-hidden="true">✉️</span>
                      <a [href]="'mailto:' + e.member.email">{{ e.member.email }}</a>
                    </li>
                  }
                </ul>

                @if (e.member.webseite) {
                  <a class="web-btn" [href]="e.member.webseite" target="_blank" rel="noopener">
                    {{ host(e.member.webseite) }} <span aria-hidden="true">↗</span>
                  </a>
                }
              </article>
            }
          </div>
        </section>
      }
    }

    <aside class="join">
      <div>
        <h2>Ihr Geschäft fehlt oder ein Eintrag stimmt nicht?</h2>
        <p>Sagen Sie uns Bescheid, dann korrigieren wir das. Oder werden Sie Mitglied im HGV Stuttgart-Ost.</p>
      </div>
      <div class="join-actions">
        <a routerLink="/kontakt" class="btn btn-secondary">Eintrag melden</a>
        <a routerLink="/anmeldung" class="btn btn-primary">Mitglied werden</a>
      </div>
    </aside>
  `,
  styles: [
    `
      :host { display: block; padding: var(--space-lg) 0 var(--space-2xl); }

      .dir-hero {
        display: flex; gap: var(--space-xl); align-items: flex-end; justify-content: space-between;
        flex-wrap: wrap; padding: var(--space-2xl) var(--space-xl); border-radius: var(--radius-lg);
        color: #fff; margin-bottom: var(--space-lg);
        background-color: #0a3c38; background-position: center 40%; background-size: cover;
      }
      .dir-hero-text { max-width: 640px; }
      .eyebrow { margin: 0 0 var(--space-xs); text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.8rem; font-weight: 600; color: var(--color-primary-light); }
      .dir-hero h1 { margin: 0 0 var(--space-sm); font-size: clamp(1.6rem, 3.5vw, 2.4rem); line-height: 1.15; color: #fff; }
      .dir-hero p { margin: 0; font-size: 1.05rem; opacity: 0.95; }
      .dir-stats { display: flex; gap: var(--space-md); }
      .dir-stats div {
        background: rgba(255, 255, 255, 0.14); backdrop-filter: blur(4px); border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: var(--radius-md); padding: var(--space-sm) var(--space-md); text-align: center; min-width: 110px;
      }
      .dir-stats strong { display: block; font-size: 1.8rem; line-height: 1.1; }
      .dir-stats span { font-size: 0.8rem; opacity: 0.9; }

      .dir-tools { padding: var(--space-sm) 0; display: grid; gap: var(--space-sm); }
      .search-input { max-width: 560px; }
      .chips { display: flex; flex-wrap: wrap; gap: 0.4rem; }
      .chip {
        border: 1px solid var(--color-border); background: var(--color-surface); color: var(--color-text);
        border-radius: var(--radius-full); padding: 0.35rem 0.9rem; font: inherit; font-size: 0.85rem; cursor: pointer; transition: var(--transition);
      }
      .chip:hover { border-color: var(--color-primary); color: var(--color-primary); }
      .chip.active { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }

      .alphabet { display: flex; flex-wrap: wrap; gap: 0.15rem; margin: var(--space-md) 0 var(--space-xs); }
      .alphabet a, .alphabet span { width: 2rem; height: 2rem; display: grid; place-items: center; border-radius: var(--radius-sm); font-weight: 600; font-size: 0.9rem; }
      .alphabet a { color: var(--color-primary); background: var(--color-primary-light); }
      .alphabet a:hover { background: var(--color-primary); color: #fff; }
      .alphabet span { color: var(--color-text-light); }

      .result-count { margin: 0 0 var(--space-md); color: var(--color-text-muted); font-size: 0.9rem; }
      .state { text-align: center; padding: var(--space-2xl) 0; color: var(--color-text-muted); }
      .link-btn { background: none; border: none; color: var(--color-primary); font: inherit; cursor: pointer; text-decoration: underline; }

      .letter-group { scroll-margin-top: 100px; margin-bottom: var(--space-xl); }
      .letter { font-size: 1.6rem; color: var(--color-primary); margin: 0 0 var(--space-sm); padding-bottom: 0.25rem; border-bottom: 2px solid var(--color-primary-light); }
      .member-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: var(--space-md); }

      .member-card {
        --kat: var(--color-primary);
        background: var(--color-surface); border: 1px solid var(--color-border); border-top: 4px solid var(--kat);
        border-radius: var(--radius-md); padding: var(--space-md) var(--space-md) var(--space-md);
        display: flex; flex-direction: column; gap: var(--space-sm); box-shadow: var(--shadow-sm); transition: var(--transition);
      }
      .member-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-2px); }
      .member-card[data-kat='Einkaufen'] { --kat: #d97706; }
      .member-card[data-kat='Essen & Trinken'] { --kat: #dc2626; }
      .member-card[data-kat='Gesundheit & Pflege'] { --kat: #0284c7; }
      .member-card[data-kat='Handwerk & Bau'] { --kat: #57534e; }
      .member-card[data-kat='Dienstleistungen'] { --kat: #7c3aed; }
      .member-card[data-kat='Freizeit, Sport & Wellness'] { --kat: #db2777; }
      .member-card[data-kat='Auto & Mobilität'] { --kat: #2563eb; }
      .member-card[data-kat='Banken & Institutionen'] { --kat: #0f766e; }

      .branche { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--kat); }
      .member-card h3 { margin: 0.15rem 0 0; font-size: 1.15rem; line-height: 1.3; }
      .person { margin: 0.15rem 0 0; color: var(--color-text-muted); font-size: 0.9rem; }

      .facts { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.35rem; font-size: 0.92rem; }
      .facts li { display: flex; gap: 0.5rem; align-items: flex-start; }
      .facts a { color: var(--color-text); }
      .facts a:hover { color: var(--color-primary); text-decoration: underline; }
      .ico { width: 1.2rem; flex: none; text-align: center; }

      .web-btn {
        margin-top: auto; align-self: flex-start; display: inline-flex; gap: 0.35rem; align-items: center;
        padding: 0.45rem 0.9rem; border-radius: var(--radius-full); background: var(--color-primary-light);
        color: var(--color-primary-hover); font-weight: 600; font-size: 0.85rem; word-break: break-all;
      }
      .web-btn:hover { background: var(--color-primary); color: #fff; }

      .join {
        margin-top: var(--space-2xl); padding: var(--space-xl); border-radius: var(--radius-lg);
        background: var(--color-accent-light); border: 1px solid #fde68a;
        display: flex; gap: var(--space-lg); align-items: center; justify-content: space-between; flex-wrap: wrap;
      }
      .join h2 { margin: 0 0 0.25rem; font-size: 1.25rem; }
      .join p { margin: 0; color: var(--color-text-muted); }
      .join-actions { display: flex; gap: var(--space-sm); flex-wrap: wrap; }

      @media (max-width: 600px) {
        .dir-hero { padding: var(--space-xl) var(--space-md); }
      }
    `,
  ],
})
export class MemberDirectoryComponent {
  private readonly memberService = inject(MemberService);
  private readonly route = inject(ActivatedRoute);

  readonly heroBackground =
    'linear-gradient(100deg, rgba(10, 60, 56, 0.92) 0%, rgba(15, 118, 110, 0.72) 60%, rgba(15, 118, 110, 0.35) 100%), ' +
    `url("${bildUrl(BILDER.eduardPfeifferPlatzBrunnen)}")`;

  readonly alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  members = signal<Member[]>([]);
  searchTerm = signal('');
  kategorie = signal('');
  loading = signal(true);

  entries = computed<DirectoryEntry[]>(() =>
    this.members()
      .map((member) => {
        const name = memberDisplayName(member);
        const person = memberContactPerson(member);
        const first = name.charAt(0).toUpperCase();
        const letter = UMLAUT[first] ?? (/[A-Z]/.test(first) ? first : '#');
        const searchText = [name, person, member.branche, member.kategorie, member.strasse, member.plz, member.ort]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return { member, name, person, letter, searchText };
      })
      .sort((a, b) => a.name.localeCompare(b.name, 'de', { sensitivity: 'base' }))
  );

  kategorien = computed(() => {
    const present = new Set(this.entries().map((e) => e.member.kategorie).filter(Boolean));
    return MEMBER_KATEGORIEN.filter((k) => present.has(k));
  });

  withWebsite = computed(() => this.entries().filter((e) => e.member.webseite).length);

  filtered = computed(() => {
    const terms = this.searchTerm().toLowerCase().trim().split(/\s+/).filter(Boolean);
    const kat = this.kategorie();
    return this.entries().filter(
      (e) => (!kat || e.member.kategorie === kat) && terms.every((t) => e.searchText.includes(t))
    );
  });

  filterActive = computed(() => !!this.kategorie() || !!this.searchTerm().trim());

  groups = computed(() => {
    if (this.filterActive()) return [{ letter: '', entries: this.filtered() }];
    const map = new Map<string, DirectoryEntry[]>();
    for (const e of this.filtered()) {
      if (!map.has(e.letter)) map.set(e.letter, []);
      map.get(e.letter)!.push(e);
    }
    return [...map.entries()].map(([letter, entries]) => ({ letter, entries }));
  });

  letters = computed(() => new Set(this.groups().map((g) => g.letter)));

  constructor() {
    const kat = this.route.snapshot.queryParamMap.get('kategorie');
    if (kat) this.kategorie.set(kat);
    this.loadMembers();
  }

  async loadMembers() {
    try {
      this.loading.set(true);
      this.members.set(await this.memberService.getAll());
    } catch (err) {
      console.error('Fehler beim Laden der Mitglieder:', err);
      this.members.set([]);
    } finally {
      this.loading.set(false);
    }
  }

  reset() {
    this.searchTerm.set('');
    this.kategorie.set('');
  }

  jump(event: Event, letter: string) {
    event.preventDefault();
    document.getElementById('buchstabe-' + letter)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  mapsUrl(m: Member): string {
    const q = `${m.strasse ?? ''}, ${m.plz ?? ''} ${m.ort ?? ''}`;
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  }

  tel(m: Member): string {
    return formatTelefon(m.telefon, m.ort);
  }

  telHref(tel: string): string {
    return tel.replace(/[^\d+]/g, '');
  }

  host(url: string): string {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return url;
    }
  }
}
