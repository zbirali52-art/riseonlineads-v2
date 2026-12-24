import { AnimationObserver } from '../utils/animations';
import type { Page } from '../utils/types';

export class AboutPage implements Page {
  private obs: AnimationObserver;

  constructor(obs: AnimationObserver) {
    this.obs = obs;
  }

  render(): string {
    return `
      <!-- ===== HEADER ===== -->
      <header class="border-b border-rise-border/50 bg-rise-surface sticky top-0 z-10 backdrop-blur-xl" aria-label="Main header">
        <div class="container-r flex items-center justify-between py-4">
          <a href="/" class="font-display font-bold text-xl text-white hover:text-rise-orange transition-colors">
            Rise Online Advertising
          </A>
          <nav class="hidden md:flex items-center gap-8">
            <a href="/" class="text-rise-text-muted hover:text-white transition-colors" data-link>Home</a>
            <a href="/results" class="text-rise-orange font-semibold" data-link>Results</a>
            <a href="/services" class="text-rise-text-muted hover:text-white transition-colors" data-link>Services</a>
            <a href="/pricing" class="text-rise-text-muted hover:text-white transition-colors" data-link>Pricing</a>
            <a href="/about" class="text-rise-orange font-semibold" data-link>About</a>
            <a href="/contact" class="btn-primary magnetic" data-link>Contact</a>
          </nav>
          <button class="md:inline-flex items-center gap-2 text-rise-text-muted hover:text-white transition-colors" data-link>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/>
            </svg>
            <span class="hidden sm:inline">Menu</span>
          </button>
        </div>
      </header>

      <!-- ===== HERO ===== -->
      <section class="py-20 bg-rise-surface" aria-labelledby="about-title">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-16">
            <span class="eyebrow mb-4 inline-block">Our Story</span>
            <h1 id="about-title" class="h2 mb-4 text-3xl">5+ Years, 40+ Contractors, $17.4M+ Revenue</h1>
            <p class="text-rise-text-muted text-lg">Specialized Land Clearing & Forestry Mulching Marketing & Advertising Agency Working With Exclusively Land Clearing Companies & Forestry Mulching Companies for 4+ Years</p>
          </div>
        </div>
      </section>

      <!-- ===== STATS ===== -->
      <section class="py-12 bg-rise-surface/30" aria-labelledby="stats-title">
        <div class="container-r">
          <div class="reveal grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div class="reveal stagger-1 text-center">
              <div class="h-16 w-16 rounded-2xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 border border-rise-orange/20 flex items-center justify-center mx-auto mb-6">
                <svg class="w-8 h-8 text-rise-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/>
                </svg>
              </div>
              <p class="font-display font-bold text-fluid-2xl text-white mono">${aggregateStats.totalRevenue / 1e6}M</p>
              <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em]">Years Active</p>
            </div>
            <div class="reveal stagger-2 text-center">
              <div class="h-16 w-16 rounded-2xl bg-gradient-to-br from-rise-success/20 to-rise-success/5 border border-rise-success/20 flex items-center justify-center mx-auto mb-6">
                <svg class="w-8 h-8 text-rise-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-5a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <p class="font-display font-bold text-fluid-2xl text-white mono">${aggregateStats.clientsServed}+</p>
              <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em]">Contractors</p>
            </div>
            <div class="reveal stagger-3 text-center">
              <div class="h-16 w-16 rounded-2xl bg-gradient-to-br from-rise-info/20 to-rise-info/5 border border-rise-info/20 flex items-center justify-center mx-auto mb-6">
                <svg class="w-8 h-8 text-rise-info" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 19V5l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/>
                </svg>
              </div>
              <p class="font-display font-bold text-fluid-2xl text-white mono">${aggregateStats.totalLeads}+</p>
              <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em]">Leads Generated</p>
            </div>
            <div class="reveal stagger-4 text-center">
              <div class="h-16 w-16 rounded-2xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 border border-rise-orange/20 flex items-center justify-center mx-auto mb-6">
                <svg class="w-8 h-8 text-rise-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/>
                </svg>
              </div>
              <p class="font-display font-bold text-fluid-2xl text-white mono">${Math.round(aggregateStats.averageRoi * 10)}x</p>
              <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em]">Average ROI</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ===== OPERATING PRINCIPLES ===== -->
      <section class="py-12" aria-labelledby="principles-title">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-20">
            <span class="eyebrow mb-4 inline-block">Our Principles</span>
            <h2 id="principles-title" class="h2 mb-4">We Believe in Measurable Growth</h2>
            <p class="text-rise-text-muted text-lg">No vanity metrics. No opaque reporting. No long-term lock-in contracts. Just real revenue growth for real land clearing companies.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal stagger-1">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 flex items-center justify-center text-rise-orange mb-4">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/></svg>
              </div>
              <h3 class="font-display font-semibold text-white mb-3">Revenue First</h3>
              <p class="text-rise-text-muted">We build systems that fill your schedule with qualified projects, not just clicks and impressions.</p>
            </article>

            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal stagger-2">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-success/20 to-rise-success/5 flex items-center justify-center text-rise-success mb-4">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-5a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <h3 class="font-display font-semibold text-white mb-3">Transparency</h3>
              <p class="text-rise-text-muted">Every dollar spent is tracked from click to closed job. You always know the ROI.</p>
            </article>

            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal stagger-3">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-info/20 to-rise-info/5 flex items-center justify-center text-rise-info mb-4">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 19V5l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/></svg>
              </div>
              <h3 class="font-display font-semibold text-white mb-3">Data-Driven</h3>
              <p class="text-rise-text-muted">We don't guess. We measure, optimize, and report real numbers that matter to your business.</p>
            </article>

            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal stagger-4">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 flex items-center justify-center text-rise-orange mb-4">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/></svg>
              </div>
              <h3 class="font-display font-semibold text-white mb-3">No Lock-In</h3>
              <p class="text-rise-text-muted">90-day onboarding. Full account ownership. The insights you gain are yours to keep forever.</p>
            </article>
          </div>
        </div>
      </section>

      <!-- ===== TEAM ===== -->
      <section class="py-12 bg-rise-surface" aria-labelledby="team-title">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-20">
            <span class="eyebrow mb-4 inline-block">Our Team</span>
            <h2 id="team-title" class="h2 mb-4">We're land clearing experts, not generic marketers.</h2>
            <p class="text-rise-text-muted text-lg">We built this agency exclusively for land clearing and forestry mulching companies. We know your industry, your numbers, and your challenges.</p>
          </div>
          <div class="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <article class="p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <div class="w-14 h-14 rounded-full bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 mx-auto mb-4 font-display font-bold text-rise-orange">JC</div>
              <p class="font-semibold text-white">Founder & Lead Strategist</p>
            </article>
            <article class="p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <div class="w-14 h-14 rounded-full bg-gradient-to-br from-rise-success/20 to-rise-success/5 mx-auto mb-4 font-display font-bold text-rise-success">Team</div>
              <p class="font-semibold text-white">Account Management</p>
            </article>
            <article class="p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <div class="w-14 h-14 rounded-full bg-gradient-to-br from-rise-info/20 to-rise-info/5 mx-auto mb-4 font-display font-bold text-rise-info">Specialists</div>
              <p class="font-semibold text-white">Ads & SEO</p>
            </article>
          </div>
        </div>
      </section>

      <script type="module" src="/src/main.ts"></script>
    `;
  }

  mount(): void {
    this.obs.recalculate();
  }

  unmount(): void {}
}