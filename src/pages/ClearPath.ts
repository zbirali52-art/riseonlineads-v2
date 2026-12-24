import { AnimationObserver } from '../utils/animations';
import { VideoPlayer } from '../components/VideoPlayer';
import type { Page } from '../utils/types';

export class ClearPathPage implements Page {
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

      <!-- ===== HERO ===== -->
      <section class="py-20" aria-labelledby="clearpath-title">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-16">
            <span class="eyebrow mb-4 inline-product">Product</span>
            <h1 id="clearpath-title" class="h2 mb-4 text-3xl">ClearPath: Your Dashboard for Growth</h1>
            <p class="text-rise-text-muted text-lg">Track every dollar from click to closed job. Full visibility into your marketing ROI.</p>
          </div>
        </div>
      </section>

      <!-- ===== FEATURES GRID ===== -->
      <section class="py-12 bg-rise-surface" aria-labelledby="features-title">
        <div class="container-r">
          <div class="reveal grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 flex items-center justify-center text-rise-orange mb-6">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/></svg>
              </div>
              <h2 class="font-display font-semibold text-white mb-4">Lead-to-Job Attribution</h2>
              <p class="text-rise-text-muted">See exactly which ads and campaigns generate booked jobs, not just clicks or form submissions.</p>
            </article>

            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-success/20 to-rise-success/5 flex items-center justify-center text-rise-success mb-6">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-5a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <h2 class="font-display font-semibold text-white mb-4">Cost Per Booked Job</h2>
              <p class="text-rise-text-muted">Calculate your real customer acquisition cost. Track spend divided by actual booked jobs.</p>
            </article>

            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-info/20 to-rise-info/5 flex items-center justify-center text-rise-info mb-6">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 19V5l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/></svg>
              </div>
              <h2 class="font-display font-semibold text-white mb-4">Revenue Attribution</h2>
              <p class="text-rise-text-muted">Connect ad spend directly to revenue. Know exactly which campaigns drive the bottom line.</p>
            </article>

            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 flex items-center justify-center text-rise-orange mb-6">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/></svg>
              </div>
              <h2 class="font-display font-semibold text-white mb-4">Call Recording & Scoring</h2>
              <p class="text-rise-text-muted">Record every call, score quality, and identify which campaigns generate high-value prospects.</p>
            </article>
          </div>
        </div>
      </section>

      <!-- ===== INTEGRATIONS ===== -->
      <section class="py-12 bg-rise-surface/30" aria-labelledby="integrations-title">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-16">
            <span class="eyebrow mb-4 inline-block">Integrations</span>
            <h2 id="integrations-title" class="h2 mb-4">Connect Your Stack</h2>
            <p class="text-rise-text-muted text-lg">ClearPath plays nice with the tools you already use.</p>
          </div>

          <div class="reveal grid grid-cols-2 md:grid-cols-4 gap-3">
            <div class="reveal p-3 rounded-xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <svg class="w-6 h-6 text-rise-orange mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <p class="text-xs text-rise-text-muted">Google Ads</p>
            </div>
            <div class="reveal p-3 rounded-xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <svg class="w-6 h-6 text-rise-orange mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
              <p class="text-xs text-rise-text-muted">Meta Ads</p>
            </div>
            <div class="reveal p-3 rounded-xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <svg class="w-6 h-6 text-rise-orange mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 19V5l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/>
              </svg>
              <p class="text-xs text-rise-text-muted">CallRail</p>
            </div>
            <div class="reveal p-3 rounded-xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <svg class="w-6 h-6 text-rise-orange mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 3v7h9v7H3V3zm4 8h4a2 2 0 012 2v4a2 2 0 01-2 2h-4v-4a2 2 0 012-2zm12 4h4a2 2 0 012 2v4a2 2 0 01-2 2h-4v-4a2 2 0 012-2z"/>
              </svg>
              <p class="text-xs text-rise-text-muted">Jobber</p>
            </div>
            <div class="reveal p-3 rounded-xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <svg class="w-6 h-6 text-rise-orange mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 3v7h9v7H3V3zm4 8h4a2 2 0 012 2v4a2 2 0 01-2 2h-4v-4a2 2 0 012-2zm12 4h4a2 2 0 012 2v4a2 2 0 01-2 2h-4v-4a2 2 0 012-2z"/>
              </svg>
              <p class="text-xs text-rise-text-muted">Housecall Pro</p>
            </div>
            <div class="reveal p-3 rounded-xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <svg class="w-6 h-6 text-rise-orange mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 110 8 4 4 0 010-8zM12 14a4 4 0 110-8 4 4 0 010 8zM8 7a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
              <p class="text-xs text-rise-text-muted">ServiceTitan</p>
            </div>
            <div class="reveal p-3 rounded-xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <svg class="w-6 h-6 text-rise-orange mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
              <p class="text-xs text-rise-text-muted">Zapier</p>
            </div>
            <div class="reveal p-3 rounded-xl bg-rise-surface/60 border border-rise-border/40 text-center">
              <svg class="w-6 h-6 text-rise-orange mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 19V5l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/>
              </svg>
              <p class="text-xs text-rise-text-muted">Webhooks</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ===== DEMO VIDEO ===== -->
      <section class="py-12" aria-labelledby="demo-title">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-16">
            <span class="eyebrow mb-4 inline-block">See It in Action</span>
            <h2 id="demo-title" class="h2 mb-4">Watch ClearPath in 60 Seconds</h2>
            <p class="text-rise-text-muted text-lg">Quick tour of the dashboard.</p>
          </div>
          <div class="reveal max-w-lg mx-auto">
            ${VideoPlayer.render({
              youtubeId: 'C8d-ERNsQDM', // First case study video as demo
              poster: 'https://i.ytimg.com/vi/C8d-ERNsQDM/maxresdefault.jpg',
              title: 'ClearPath Demo',
              accent: 'orange',
            })}
          </div>
        </div>
      </section>

      <!-- ===== CTA ===== -->
      <section class="section relative overflow-hidden" aria-labelledby="cta3-title">
        <div class="absolute inset-0 mesh-bg"></div>
        <div class="absolute -top-1/2 -right-1/2 w-full h-full max-w-[600px] max-h-[600px] rounded-full bg-gradient-to-br from-rise-orange/15 via-transparent to-transparent blur-3xl"></div>
        <div class="container-r relative z-10">
          <div class="reveal text-center max-w-3xl mx-auto">
            <span class="eyebrow mb-4 inline-block">Ready to See Your Numbers?</span>
            <h2 id="cta3-title" class="h2 mb-5">Get Access to ClearPath</h2>
            <p class="body-lg mb-8">Start your 30-day free trial. No credit card required. Full dashboard access.</p>
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/contact" class="btn-primary magnetic text-lg px-10 py-4" data-link>
                Get My Free Trial
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </a>
              <a href="/pricing" class="btn-secondary text-lg px-10 py-4" data-link>View Pricing</a>
            </div>
          </div>
        </div>
      </section>

      <script type="module" src="/src/main.ts"></script>
    `;
  }

  mount(): void {
    VideoPlayer.mountVideoModal();
    VideoPlayer.mountInlinePlayers();
    VideoPlayer.mountAutoplay();
    this.obs.recalculate();
  }

  unmount(): void {}
}