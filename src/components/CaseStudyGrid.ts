import { caseStudies } from '../data/caseStudies';
import type { CaseStudy } from '../utils/types';
import { VideoPlayer } from './VideoPlayer';

export class CaseStudyGrid {
  private filter: CaseStudy['category'] | 'all' = 'all';
  private expanded: string | null = null;

  render(): string {
    const categories: Array<{ id: CaseStudy['category'] | 'all'; label: string }> = [
      { id: 'all', label: 'All Results' },
      { id: 'land-clearing', label: 'Land Clearing' },
      { id: 'forestry-mulching', label: 'Forestry Mulching' },
      { id: 'excavation', label: 'Site Prep' },
    ];

    return `
      <div class="space-y-10">
        <div class="flex flex-wrap items-center gap-3 reveal">
          ${categories.map((cat, i) => `
            <button
              class="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                this.filter === cat.id
                  ? 'bg-rise-orange text-white shadow-glow-orange'
                  : 'bg-rise-surface-elevated text-rise-text-muted hover:text-white hover:bg-rise-surface-hover border border-rise-border'
              }"
              data-case-filter="${cat.id}"
            >
              ${cat.label}
            </button>
          `).join('')}
          <span class="ml-auto text-sm text-rise-text-muted mono" data-case-count>${caseStudies.length} case studies</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" data-case-grid>
          ${caseStudies.map((cs, i) => this.renderCard(cs, i)).join('')}
        </div>
      </div>
    `;
  }

  private renderCard(cs: CaseStudy, index: number): string {
    return `
      <article
        class="card-interactive card overflow-hidden !p-0 group relative flex flex-col reveal stagger-${(index % 6) + 1}"
        data-case-card
        data-category="${cs.category}"
      >
        <div class="relative aspect-[16/10] overflow-hidden">
          <img
            src="${cs.thumbnail}"
            alt="${cs.name} project results"
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-expo-out group-hover:scale-110"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-rise-dark via-rise-dark/50 to-transparent"></div>
          <div class="absolute top-4 left-4 flex items-center gap-2">
            <span class="px-3 py-1 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-xs font-semibold text-white/90 mono">
              ${cs.roi} ROI
            </span>
          </div>
          <div class="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
            <div>
              <h3 class="font-display font-bold text-white text-fluid-lg leading-tight">${cs.name}</h3>
              <p class="text-rise-text-muted text-sm mt-1 flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                ${cs.location}
              </p>
            </div>
          </div>
        </div>

        <div class="p-6 flex-1 flex flex-col">
          <div class="grid grid-cols-2 gap-4 mb-5">
            <div class="bg-rise-dark/60 rounded-xl p-3.5 border border-rise-border/40">
              <p class="text-[11px] uppercase tracking-wider text-rise-text-muted font-semibold mb-1">Revenue</p>
              <p class="font-display font-bold text-white text-fluid-base mono">${cs.revenueAfter}</p>
              <p class="text-xs text-rise-text-dim mt-0.5">from ${cs.revenueBefore}</p>
            </div>
            <div class="bg-rise-dark/60 rounded-xl p-3.5 border border-rise-border/40">
              <p class="text-[11px] uppercase tracking-wider text-rise-text-muted font-semibold mb-1">Jobs Booked</p>
              <p class="font-display font-bold text-rise-orange text-fluid-base mono">${cs.jobs}</p>
              <p class="text-xs text-rise-text-dim mt-0.5">${cs.leads} leads</p>
            </div>
          </div>

          <p class="text-rise-text-muted text-fluid-sm leading-relaxed mb-5 flex-1">
            "${cs.testimonial}"
          </p>

          <div class="flex items-center justify-between gap-3 pt-4 border-t border-rise-border/50">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-full bg-gradient-to-br from-rise-orange/30 to-rise-orange/10 border border-rise-orange/30 flex items-center justify-center text-xs font-bold text-rise-orange mono">
                ${cs.avatar}
              </div>
              <span class="text-sm text-rise-text-muted">Client since ${2021 + (index % 5)}</span>
            </div>
            <button
              class="flex items-center gap-1.5 text-sm font-semibold text-rise-orange hover:text-orange-400 transition-colors"
              data-open-video="${cs.videoId}"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              Watch
            </button>
          </div>
        </div>
      </article>
    `;
  }

  mount(): void {
    const grid = document.querySelector('[data-case-grid]');
    const count = document.querySelector('[data-case-count]');

    document.querySelectorAll('[data-case-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-case-filter') as CaseStudy['category'] | 'all';
        this.filter = filter;

        document.querySelectorAll('[data-case-filter]').forEach((b) => {
          b.classList.remove('bg-rise-orange', 'text-white', 'shadow-glow-orange');
          b.classList.add('bg-rise-surface-elevated', 'text-rise-text-muted', 'border', 'border-rise-border');
        });
        btn.classList.add('bg-rise-orange', 'text-white', 'shadow-glow-orange');
        btn.classList.remove('bg-rise-surface-elevated', 'text-rise-text-muted', 'border', 'border-rise-border');

        let visible = 0;
        document.querySelectorAll<HTMLElement>('[data-case-card]').forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.style.display = match ? 'flex' : 'none';
          if (match) visible++;
        });

        if (count) count.textContent = `${visible} case ${visible === 1 ? 'study' : 'studies'}`;
      });
    });

    VideoPlayer.mountVideoModal();
  }
}
