import { caseStudies, aggregateStats } from '../data/caseStudies';
import { services } from '../data/services';
import { Counter } from '../components/Counter';
import { VideoPlayer } from '../components/VideoPlayer';
import { ROICalculator } from '../components/ROICalculator';
import { AnimationObserver } from '../utils/animations';
import type { Page } from '../utils/types';

export class HomePage implements Page {
  private obs: AnimationObserver;

  constructor(obs: AnimationObserver) {
    this.obs = obs;
  }

  render(): string {
    const featured = caseStudies.slice(0, 3);
    return `
      <!-- ===== HERO ===== -->
      <section class="relative min-h-screen flex items-center overflow-hidden mesh-bg" aria-labelledby="hero-title">
        <div class="absolute inset-0 grid-overlay opacity-50"></div>

        <!-- Floating Orbs -->
        <div class="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-rise-orange/12 via-transparent to-transparent blur-3xl animate-floaty"></div>
        <div class="absolute -bottom-60 -left-60 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-success/12 via-transparent to-transparent blur-3xl animate-floaty" style="animation-delay: -3.5s;"></div>

        <div class="container-r relative z-10 pt-16 pb-20">
          <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div class="space-y-6">
              <div class="reveal stagger-1 flex items-center gap-4">
                <span class="eyebrow">Marketing for Land Clearing & Forestry Mulching</span>
              </div>

              <h1 id="hero-title" class="reveal stagger-2 font-display font-bold tracking-tight text-white leading-[1.05] text-balance" style="font-size: clamp(2.5rem, 1.8rem + 3.5vw, 4.25rem)">
                We Build the <span class="text-gradient-orange">Lead Engine</span> That Fills Your Schedule
              </h1>

              <p class="reveal stagger-3 body-lg max-w-xl text-balance">
                Google Ads, Meta Ads, SEO & websites engineered exclusively for land clearing contractors. Real revenue growth — not vanity metrics.
              </p>

              <div class="reveal stagger-4 flex flex-wrap items-center gap-4">
                <a href="/contact" class="btn-primary magnetic" data-link>
                  Start a Project
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                  </svg>
                </a>
                <a href="/results" class="btn-secondary" data-link>
                  See Real Results
                </a>
              </div>

              <div class="reveal stagger-5 flex flex-wrap items-center gap-8 text-rise-text-muted text-sm">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>40+ contractors served</span>
                </div>
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>$17.4M+ revenue generated</span>
                </div>
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>847 jobs booked</span>
                </div>
              </div>
            </div>

            <div class="reveal stagger-3 relative">
              <div class="relative aspect-video rounded-2xl overflow-hidden bg-rise-surface-elevated border border-rise-border/50 shadow-glow-orange">
                ${VideoPlayer.render({
                  youtubeId: featured[0].videoId,
                  poster: featured[0].thumbnail,
                  title: featured[0].name,
                })}
                <div class="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-rise-dark to-transparent">
                  <div class="flex flex-wrap items-center justify-between gap-4">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-gradient-to-br from-rise-orange/30 to-rise-orange/10 border border-rise-orange/30 flex items-center justify-center text-sm font-bold text-rise-orange mono">
                        ${featured[0].avatar}
                      </div>
                      <div>
                        <p class="font-semibold text-white">${featured[0].name}</p>
                        <p class="text-xs text-rise-text-muted">${featured[0].location} • ${featured[0].roi} ROI</p>
                      </div>
                    </div>
                    <div class="flex items-center gap-4 text-rise-text-muted text-sm mono">
                      <span>${Number(featured[0].revenueAfter.replace(/[$,M]/g, '')).toLocaleString()}+ revenue</span>
                      <span>${featured[0].jobs} jobs</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Trust badges strip -->
              <div class="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                ${[
                  { label: 'Avg ROI', value: `${aggregateStats.averageRoi}x` },
                  { label: 'Cost / Booked Job', value: '$340' },
                  { label: 'Lead-to-Job Rate', value: '12%' },
                  { label: 'Retention Rate', value: '94%' },
                ].map((s, i) => `
                  <div class="reveal stagger-${4 + i} glass rounded-xl p-4 sm:p-5 border-rise-border/50 text-center">
                    <p class="font-display font-bold text-fluid-xl text-white mono">${s.value}</p>
                    <p class="text-rise-text-muted text-xs uppercase tracking-[0.08em] mt-1 leading-tight">${s.label}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Scroll indicator -->
        <div class="absolute bottom-10 left-1/2 -translate-x-1/2 animate-floaty" style="animation-duration: 2.5s;">
          <svg class="w-6 h-6 text-rise-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
        </div>
      </section>

      <!-- ===== LIVE METRICS TICKER ===== -->
      <section class="py-10 bg-rise-surface/40 border-y border-rise-border/50" aria-label="Live metrics">
        <div class="container-r">
          <div class="flex flex-wrap items-center justify-between gap-6 md:gap-10">
            ${[
              { label: 'Revenue Generated', value: aggregateStats.totalRevenue, prefix: '$', suffix: '+', fmt: (n: number) => (n / 1e6).toFixed(1) + 'M' },
              { label: 'Jobs Booked', value: aggregateStats.totalJobs, suffix: '+' },
              { label: 'Qualified Leads', value: aggregateStats.totalLeads, suffix: '+' },
              { label: 'Average ROI', value: Math.round(aggregateStats.averageRoi * 10), decimals: 1, suffix: 'x' },
              { label: 'Active Clients', value: aggregateStats.clientsServed, suffix: '+' },
            ].map((stat, i) => `
              <div class="reveal stagger-${i + 1} flex flex-col items-center text-center min-w-[120px]">
                ${Counter.render({ target: stat.value, prefix: stat.prefix ?? '', suffix: stat.suffix ?? '', decimals: stat.decimals ?? 0, duration: 1800 })}
                <p class="text-rise-text-muted text-xs uppercase tracking-[0.1em] mt-2">${stat.label}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ===== SERVICES OVERVIEW ===== -->
      <section class="section bg-rise-surface/30" aria-labelledby="services-title">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-16">
            <span class="eyebrow mb-4 inline-block">What We Do</span>
            <h2 id="services-title" class="h2 mb-4">Every Channel. One Industry. Zero Waste.</h2>
            <p class="body-lg">Pick one channel or all four. Every dollar is tracked from click to closed job.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            ${services.map((svc, i) => `
              <article class="card-interactive reveal stagger-${(i % 6) + 1} group">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 border border-rise-orange/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                  <svg class="w-6 h-6 text-rise-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    ${this.getServiceIcon(svc.icon)}
                  </svg>
                </div>
                <h3 class="font-display font-semibold text-fluid-xl text-white mb-3">${svc.name}</h3>
                <p class="text-rise-text-muted text-fluid-sm mb-5 line-clamp-3">${svc.description}</p>
                <a href="/services#${svc.id}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-rise-orange hover:text-orange-400 transition-colors group" data-link>
                  Learn more
                  <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                  </svg>
                </a>
              </article>
            `).join('')}
          </div>

          <div class="reveal stagger-7 text-center mt-12">
            <a href="/services" class="btn-outline" data-link>View All Services</a>
          </div>
        </div>
      </section>

      <!-- ===== FEATURED CASE STUDIES ===== -->
      <section class="section" aria-labelledby="results-title">
        <div class="container-r">
          <div class="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span class="eyebrow mb-4 inline-block">Proof</span>
              <h2 id="results-title" class="h2 mb-2">Real Numbers from Real Contractors</h2>
              <p class="body-lg max-w-xl">Every case study below is a verified client. No anonymized "agency case studies." Names, numbers, and faces.</p>
            </div>
            <a href="/results" class="btn-secondary shrink-0" data-link>View All Results</a>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${featured.map((cs, i) => this.renderCaseCard(cs, i)).join('')}
          </div>
        </div>
      </section>

      <!-- ===== ROI CALCULATOR ===== -->
      <section class="section bg-rise-surface/30" aria-labelledby="calc-title">
        <div class="container-r">
          <div class="reveal max-w-2xl mx-auto text-center mb-12">
            <span class="eyebrow mb-4 inline-block">Projection</span>
            <h2 id="calc-title" class="h2 mb-4">What Could 12 Months With Rise Look Like?</h2>
            <p class="body-lg">Adjust the sliders. Numbers update in real time based on our client benchmarks.</p>
          </div>
          <div class="max-w-6xl mx-auto">
            ${new ROICalculator().render()}
          </div>
        </div>
      </section>

      <!-- ===== CTA BAND ===== -->
      <section class="section relative overflow-hidden" aria-labelledby="cta-title">
        <div class="absolute inset-0 mesh-bg"></div>
        <div class="absolute -top-1/2 -right-1/2 w-full h-full max-w-[600px] max-h-[600px] rounded-full bg-gradient-to-br from-rise-orange/15 via-transparent to-transparent blur-3xl"></div>
        <div class="container-r relative z-10">
          <div class="reveal text-center max-w-3xl mx-auto">
            <span class="eyebrow mb-4 inline-block">Ready to Grow?</span>
            <h2 id="cta-title" class="h2 mb-5">Let's Build Your Lead Engine</h2>
            <p class="body-lg mb-8">90-day onboarding. Full account ownership. No long-term lock-in. The conversation is free — the insights are not.</p>
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/contact" class="btn-primary magnetic text-lg px-10 py-4" data-link>
                Book a Strategy Call
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </a>
              <a href="/pricing" class="btn-secondary text-lg px-10 py-4" data-link>View Pricing</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  private getServiceIcon(name: string): string {
    const icons: Record<string, string> = {
      search: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
      facebook: '<path stroke-linecap="round" stroke-linejoin="round" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>',
      music: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 19V5l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-2c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/>',
      seo: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
      globe: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>',
      pen: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>',
    };
    return icons[name] ?? icons.search;
  }

  private renderCaseCard(cs: any, i: number): string {
    return `
      <article class="card-interactive reveal stagger-${i + 1} p-0 overflow-hidden flex flex-col">
        <div class="relative aspect-[16/10] overflow-hidden">
          <img src="${cs.thumbnail}" alt="${cs.name}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-expo-out group-hover:scale-105" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-rise-dark via-rise-dark/70 to-transparent"></div>
          <div class="absolute top-4 left-4">
            <span class="px-3 py-1 rounded-lg bg-rise-orange/30 border border-rise-orange/20 text-xs font-semibold text-rise-orange mono">${cs.roi} ROI</span>
          </div>
        </div>
        <div class="p-6 flex-1 flex flex-col">
          <div class="grid grid-cols-2 gap-3 mb-4">
            <div class="bg-rise-surface/60 rounded-xl p-3 border border-rise-border/40">
              <p class="text-[11px] uppercase tracking-wider text-rise-text-muted font-semibold mb-1">Revenue</p>
              <p class="font-display font-bold text-white text-fluid-base mono">${cs.revenueAfter}</p>
              <p class="text-xs text-rise-text-dim mt-0.5">from ${cs.revenueBefore}</p>
            </div>
            <div class="bg-rise-surface/60 rounded-xl p-3 border border-rise-border/40">
              <p class="text-[11px] uppercase tracking-wider text-rise-text-muted font-semibold mb-1">Jobs</p>
              <p class="font-display font-bold text-rise-orange text-fluid-base mono">${cs.jobs}</p>
              <p class="text-xs text-rise-text-dim mt-0.5">${cs.leads} leads</p>
            </div>
          </div>
          <p class="text-rise-text-muted text-fluid-sm leading-relaxed mb-4 flex-1">"${cs.testimonial}"</p>
          <button class="flex items-center gap-1.5 text-sm font-semibold text-rise-orange hover:text-orange-400 transition-colors" data-open-video="${cs.videoId}">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            Watch Story
          </button>
        </div>
      </article>
    `;
  }

  mount(): void {
    Counter.mountAll(document);
    VideoPlayer.mountVideoModal();
    VideoPlayer.mountInlinePlayers();
    VideoPlayer.mountAutoplay();
    new ROICalculator().mount();
    this.obs.recalculate();
  }

  unmount(): void {}
}