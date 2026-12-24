import { caseStudies, aggregateStats } from '../data/caseStudies';
import { AnimationObserver } from '../utils/animations';
import type { Page } from '../utils/types';

export class ResultsPage implements Page {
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
          </a>
          <nav class="hidden md:flex items-center gap-8">
            <a href="/" class="text-rise-text-muted hover:text-white transition-colors" data-link>Home</a>
            <a href="/results" class="text-rise-orange font-semibold" data-link>Results</a>
            <a href="/services" class="text-rise-text-muted hover:text-white transition-colors" data-link>Services</a>
            <a href="/pricing" class="text-rise-text-muted hover:text-white transition-colors" data-link>Pricing</a>
            <a href="/about" class="text-rise-text-muted hover:text-white transition-colors" data-link>About</a>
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

      <!-- ===== HERO / MAIN ===== -->
      <main class="pt-20 pb-12">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-16">
            <span class="eyebrow mb-4 inline-block">Proof</span>
            <h1 class="h2 mb-4">Real Numbers from Real Land Clearing Companies</h1>
            <p class="text-rise-text-muted text-2xl">Verified results from contractors we've helped grow</p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- Aggregate Stats -->
            <div class="reveal grid-cols-2 gap-6">
              <div class="reveal stagger-1">
                <div class="h-12 w-12 rounded-2xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 border border-rise-orange/20 flex items-center justify-center">
                  <svg class="w-6 h-6 text-rise-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/>
                  </svg>
                </div>
                <div>
                  <p class="font-display font-bold text-fluid-xl text-white mono">$${aggregateStats.totalRevenue.toLocaleString()}+ revenue</p>
                  <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em]">Total Revenue</p>
                </div>
              </div>
              <div class="reveal stagger-2">
                <div class="h-12 w-12 rounded-2xl bg-gradient-to-br from-rise-success/20 to-rise-success/5 border border-rise-success/20 flex items-center justify-center">
                  <svg class="w-6 h-6 text-rise-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-5a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <p class="font-display font-bold text-fluid-xl text-white mono">${aggregateStats.totalJobs}+ jobs</p>
                  <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em]">Jobs Booked</p>
                </div>
              </div>
              <div class="reveal stagger-3">
                <div class="h-12 w-12 rounded-2xl bg-gradient-to-br from-rise-info/20 to-rise-info/5 border border-rise-info/20 flex items-center justify-center">
                  <svg class="w-6 h-6 text-rise-info" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 19V5l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/>
                  </svg>
                </div>
                <div>
                  <p class="font-display font-bold text-fluid-xl text-white mono">${aggregateStats.totalLeads}+ leads</p>
                  <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em]">Qualified Leads</p>
                </div>
              </div>
            </div>
            <div class="reveal stagger-4 flex items-center justify-center gap-6">
              <div class="glass rounded-xl p-4 border border-rise-border/50">
                <p class="font-display font-bold text-fluid-xl text-white mono">${Math.round(aggregateStats.averageRoi * 10)}</p>
                <p class="text-rise-text-muted text-xs uppercase tracking-[0.08em]">Average ROI</p>
              </div>
              <div class="glass rounded-xl p-4 border border-rise-border/50">
                <p class="font-display font-bold text-fluid-xl text-white mono">12%</p>
                <p class="text-rise-text-muted text-xs uppercase tracking-[0.08em]">Lead-to-Job Rate</p>
              </div>
              <div class="glass rounded-xl p-4 border border-rise-border/50">
                <p class="font-display font-bold text-fluid-xl text-white mono">94%</p>
                <p class="text-rise-text-muted text-xs uppercase tracking-[0.08em]">Retention Rate</p>
              </div>
            </div>
          </div>

          <!-- Case Studies Grid -->
          <div class="reveal mt-12 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            ${caseStudies.slice(0, 6).map((cs, i) => this.renderCaseSummary(cs, i)).join('')}
          </div>

          <div class="reveal mt-8 text-center">
            <a href="/" class="btn-secondary" data-link>Back to Home</a>
            <a href="/results" class="btn-primary magnetic mt-4" data-link>View All Case Studies</a>
          </div>
        </div>
      </main>

      <!-- ===== FOOTER ===== -->
      <footer class="border-t border-rise-border/50 bg-rise-surface py-12">
        <div class="container-r">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div class="reveal">
              <h4 class="font-display font-semibold text-white mb-4">Rise Online Advertising</h4>
              <p class="text-rise-text-muted">Specialized Land Clearing & Forestry Mulching Marketing & Advertising Agency</p>
            </div>
            <div class="reveal">
              <h5 class="font-display font-medium text-white mb-4">Navigation</h5>
              <ul class="space-y-3 text-rise-text-muted">
                <li><a href="/" class="hover:text-white transition-colors" data-link>Home</a></li>
                <li><a href="/results" class="hover:text-white transition-colors" data-link>Results</a></li>
                <li><a href="/services" class="hover:text-white transition-colors" data-link>Services</a></li>
                <li><a href="/pricing" class="hover:text-white transition-colors" data-link>Pricing</a></li>
              </ul>
            </div>
            <div class="reveal">
              <h5 class="font-display font-medium text-white mb-4">Company</h5>
              <ul class="space-y-3 text-rise-text-muted">
                <li><a href="/about" class="hover:text-white transition-colors" data-link>About</a></li>
                <li><a href="/clearpath" class="hover:text-white transition-colors" data-link">ClearPath</a></li>
              </ul>
            </div>
            <div class="reveal">
              <h5 class="font-display font-medium text-white mb-4">Contact</h5>
              <ul class="space-y-3 text-rise-text-muted">
                <li>(830) 282-3824</li>
                <li>jacob@riseonlineads.com</li>
                <li>Mon-Sun: Open 24hr</li>
              </ul>
            </div>
          </div>
          <div class="mt-8 pt-8 border-t border-rise-border/50 text-center">
            <p class="text-xs">© 2026 Rise Online Advertising. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <script type="module" src="/src/main.ts"></script>
    `;
  }

  private renderCaseSummary(cs: any, i: number): string {
    return `
      <article class="card-interactive p-5 sm:p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 hover:scale-101 transition-transform group-hover:border-rise-orange/30">
        <div class="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p class="text-xs uppercase tracking-wider text-rise-text-dim mb-1">${cs.category}</p>
            <h3 class="font-display font-semibold text-white">${cs.name}</h3>
          </div>
          <div class="text-right">
            <p class="font-display font-bold text-rise-orange text-lg mono">${cs.roi} ROI</p>
            <p class="text-xs text-rise-text-muted">${cs.jobs} jobs • ${cs.leads} leads</p>
          </div>
        </div>
        <p class="text-rise-text-muted text-sm leading-relaxed">${cs.testimonial}</p>
        <button class="mt-4 w-full text-sm font-semibold text-rise-orange hover:text-orange-400 transition-colors" data-open-video="${cs.videoId}">
          Watch Story
        </button>
      </article>
    `;
  }

  mount(): void {
    Counter.mountAll(document);
    VideoPlayer.mountVideoModal();
    VideoPlayer.mountInlinePlayers();
    VideoPlayer.mountAutoplay();
    this.obs.recalculate();
  }

  unmount(): void {}
}