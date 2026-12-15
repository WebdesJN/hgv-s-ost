import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MemberService } from '../services/member.service';
import { Member } from '../models/member.model';

@Component({
  selector: 'app-member-directory',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="directory-section">
      <div class="directory-header">
        <h1>Mitglieder-Verzeichnis</h1>
        <p class="directory-sub">Alle aktiven Mitglieder des HGV Stuttgart Ost e.V.</p>
      </div>

      <div class="search-box">
        <input
          type="text"
          placeholder="Nach Name, Ort, Telefon oder E-Mail suchen …"
          [(ngModel)]="searchTerm"
          class="search-input"
        />
      </div>

      @if (loading()) {
        <div class="loading">Lade Mitglieder …</div>
      } @else if (filteredMembers().length === 0) {
        <div class="empty">Keine Mitglieder gefunden.</div>
      } @else {
        <p class="result-count">{{ filteredMembers().length }} Mitglied{{ filteredMembers().length !== 1 ? 'er' : '' }} gefunden</p>
        <div class="member-grid">
          @for (m of filteredMembers(); track m.id) {
            <div class="member-card">
              <div class="member-avatar">
                @if (m.bild_url) {
                  <img [src]="m.bild_url" [alt]="m.vorname + ' ' + m.nachname" />
                } @else {
                  <div class="avatar-fallback">{{ initials(m) }}</div>
                }
              </div>
              <div class="member-body">
                <h3>{{ m.vorname }} {{ m.nachname }}</h3>
                @if (m.mitgliedsnummer) {
                  <span class="member-number">Mitglieds-Nr. {{ m.mitgliedsnummer }}</span>
                }
                <p class="member-ort">{{ m.plz }} {{ m.ort }}</p>
                @if (m.telefon) {
                  <p class="member-tel">📞 {{ formatPhone(m.telefon) }}</p>
                }
                @if (m.email) {
                  <p class="member-email">✉️ {{ m.email }}</p>
                }
                @if (m.eintrittsdatum) {
                  <p class="member-since">Mitglied seit {{ formatDate(m.eintrittsdatum) }}</p>
                }
              </div>
            </div>
          }
        </div>
      }
    </section>
  `,
  styles: [
    `
      .directory-section {
        max-width: 1100px;
        margin: 0 auto;
        padding: var(--space-lg) 0;
      }
      .directory-header {
        text-align: center;
        margin-bottom: var(--space-xl);
      }
      .directory-header h1 {
        margin: 0 0 var(--space-xs);
        color: var(--color-primary);
        font-size: 2rem;
      }
      .directory-sub {
        margin: 0;
        color: var(--color-text-muted);
        font-size: 1rem;
      }
      .search-box {
        max-width: 400px;
        margin: 0 auto var(--space-xl);
      }
      .search-input {
        width: 100%;
        padding: 0.75rem 1rem;
        font-size: 1rem;
        font-family: inherit;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-surface);
        color: var(--color-text);
        box-sizing: border-box;
      }
      .search-input:focus {
        outline: none;
        border-color: var(--color-primary);
        box-shadow: 0 0 0 3px var(--color-primary-light);
      }
      .result-count {
        text-align: center;
        margin: 0 0 var(--space-lg);
        font-size: 0.95rem;
        color: var(--color-text-muted);
      }
      .loading,
      .empty {
        text-align: center;
        padding: var(--space-lg);
        color: var(--color-text-muted);
        font-size: 1rem;
      }
      .member-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: var(--space-md);
      }
      .member-card {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        overflow: hidden;
        box-shadow: var(--shadow-sm);
        transition: var(--transition);
        display: flex;
        flex-direction: column;
      }
      .member-card:hover {
        box-shadow: var(--shadow-md);
        border-color: var(--color-border-hover);
        transform: translateY(-2px);
      }
      .member-avatar {
        width: 100%;
        height: 200px;
        overflow: hidden;
        background: var(--color-surface-hover);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .member-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .avatar-fallback {
        width: 90px;
        height: 90px;
        border-radius: var(--radius-full);
        background: var(--color-primary);
        color: var(--color-inverse);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.75rem;
        font-weight: 600;
      }
      .member-body {
        padding: var(--space-md);
        display: flex;
        flex-direction: column;
        gap: var(--space-xs);
      }
      .member-body h3 {
        margin: 0;
        font-size: 1.25rem;
        color: var(--color-text);
        font-weight: 600;
      }
      .member-number {
        font-size: 0.85rem;
        color: var(--color-primary);
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .member-ort {
        margin: 0;
        font-size: 0.95rem;
        color: var(--color-text-muted);
      }
      .member-tel,
      .member-email {
        margin: 0;
        font-size: 0.9rem;
        color: var(--color-text);
        display: flex;
        align-items: center;
        gap: var(--space-xs);
      }
      .member-since {
        margin: 0;
        font-size: 0.85rem;
        color: var(--color-text-muted);
        font-style: italic;
      }
      @media (max-width: 480px) {
        .member-grid {
          grid-template-columns: 1fr;
        }
        .member-avatar {
          height: 160px;
        }
      }
    `,
  ],
})
export class MemberDirectoryComponent {
  readonly memberService = inject(MemberService);
  members = signal<Member[]>([]);
  searchTerm = signal('');
  loading = signal(true);

  filteredMembers = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return this.members();
    return this.members().filter((m) =>
      m.vorname.toLowerCase().includes(term) ||
      m.nachname.toLowerCase().includes(term) ||
      m.ort?.toLowerCase().includes(term) ||
      m.plz?.toLowerCase().includes(term) ||
      m.email?.toLowerCase().includes(term) ||
      m.telefon?.toLowerCase().includes(term) ||
      m.mitgliedsnummer?.toLowerCase().includes(term)
    );
  });

  constructor() {
    this.loadMembers();
  }

  async loadMembers() {
    try {
      this.loading.set(true);
      const data = await this.memberService.getAll();
      this.members.set(data);
    } catch (err) {
      console.error('Fehler beim Laden der Mitglieder:', err);
      this.members.set([]);
    } finally {
      this.loading.set(false);
    }
  }

  initials(m: Member): string {
    return `${m.vorname.charAt(0)}${m.nachname.charAt(0)}`.toUpperCase();
  }

  formatDate(iso: string): string {
    const d = new Date(iso);
    return d.toLocaleDateString('de-DE', { year: 'numeric', month: 'long' });
  }

  formatPhone(telefon?: string): string {
    if (!telefon) return '';
    const cleaned = telefon.replace(/\s/g, '');
    if (cleaned.startsWith('0')) return telefon;
    if (/^\d{3,5}$/.test(cleaned)) return `0711 ${telefon}`;
    if (/^\d{10,11}$/.test(cleaned) && cleaned.startsWith('1')) return `0 ${telefon}`;
    return telefon;
  }
}
