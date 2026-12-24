import { AnimationObserver } from '../utils/animations';
import type { Page } from '../utils/types';

export class PricingPage implements Page {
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
            <a href="/pricing" class="text-rise-orange font-semibold" data-link>Pricing</a>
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
      <section class="py-20" aria-labelledby="pricing-title">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-16">
            <span class="eyebrow mb-4 inline-block">What You Get</span>
            <h1 id="pricing-title" class="h2 mb-4 text-3xl">Transparent Pricing for Land Clearing Companies</h1>
            <p class="text-rise-text-muted text-lg">Simple, predictable pricing. No hidden fees. No long-term lock-in.</p>
          </div>
        </div>
      </section>

      <!-- ===== PRICING TIERS ===== -->
      <section class="py-12 bg-rise-surface" aria-labelledby="tiers-title">
        <div class="container-r">
          <div class="reveal grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal">
              <div class="h-12 w-12 rounded-2xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 border border-rise-orange/20 flex items-center justify-center mx-auto mb-6">
                <svg class="w-6 h-6 text-rise-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/>
                </svg>
              </div>
              <h2 class="font-display font-bold text-fluid-2xl text-center mb-4">Starter</h2>
              <p class="text-rise-text-muted text-sm mb-8">Perfect for new contractors</p>
              <ul class="space-y-3 mb-8 text-rise-text-muted">
                <li class="font-semibold text-white">Google Ads setup & management</li>
                <li class="font-semibold text-white">Meta Ads setup & management</li>
                <li class="font-semibold text-white">SEO fundamentals</li>
                <li class="font-semibold text-white">Landing page builder</li>
              </ul>
              <div class="border-t border-rise-border/50 pt-6">
                <p class="font-display font-bold text-3xl text-white mono">$2,500/mo</p>
                <p class="text-rise-text-muted text-sm">Setup + monthly management</p>
              </div>
              <a href="/contact" class="btn-primary mt-4 w-full" data-link>Start Starter Tier</a>
            </article>

            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal">
              <div class="h-12 w-12 rounded-2xl bg-gradient-to-br from-rise-success/20 to-rise-success/5 border border-rise-success/20 flex items-center justify-center mx-auto mb-6">
                <svg class="w-6 h-6 text-rise-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-5a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h2 class="font-display font-bold text-fluid-2xl text-center mb-4">Growth</h2>
              <p class="text-rise-text-muted text-sm mb-8">For established companies scaling up</p>
              <ul class="space-y-3 mb-8 text-rise-text-muted">
                <li class="font-semibold text-white">Everything in Starter +</li>
                <li class="font-semibold text-white">TikTok Ads management</li>
                <li class="font-semibold text-weekly detailed ROI reporting</li>
                <li class="font-semibold text-white">Dedicated account manager</li>
              </ul>
              <div class="border-t border-rise-border/50 pt-6">
                <p class="font-display font-bold text-3xl text-white mono">$5,000/mo</p>
                <p class="text-rise-text-muted text-sm">Setup + monthly management</p>
              </div>
              <a href="/contact" class="btn-primary mt-4 w-full" data-link>Start Growth Tier</a>
            </article>

            <article class="card-interactive p-6 rounded-2xl bg-rise-surface/60 border border-rise-border/40 reveal">
              <div class="h-12 w-12 rounded-2xl bg-gradient-to-br from-rise-info/20 to-rise-info/5 border border-rise-info/20 flex items-center justify-center mx-auto mb-6">
                <svg class="w-6 h-6 text-rise-info" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 19V5l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/>
                </svg>
              </div>
              <h2 class="font-display font-bold text-fluid-2xl text-center mb-4">Scale</h2>
              <p class="text-rise-text-muted text-sm mb-8">For companies dominating their market</p>
              <ul class="space-y-3 mb-8 text-rise-text-muted">
                <li class="font-semibold text-white">Everything in Growth +</li>
                <li class="font-semibold text-white">Full-channel strategy</li>
                <li class="font-semibold text-white">Custom analytics dashboard</li>
                <li class="font-semibold text-white">24/7 priority support</li>
              </ul>
              <div class="border-t border-rise-border/50 pt-6">
                <p class="font-display font-bold text-3xl text-white mono">$8,500/mo</p>
                <p class="text-rise-text-muted text-sm">Setup + monthly management</p>
              </div>
              <a href="/contact" class="btn-primary mt-4 w-full" data-link>Start Scale Tier</a>
            </article>
          </div>
        </div>
      </section>

      <!-- ===== FAQ ===== -->
      <section class="py-12 bg-rise-surface/30" aria-labelledby="faq-title">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-16">
            <span class="eyebrow mb-4 inline-block">Questions?</span>
            <h2 id="faq-title" class="h2 mb-4">Frequently Asked Questions</h2>
            <p class="text-rise-text-muted text-lg">We've got answers. If you don't see your question here, just ask.</p>
          </div>

          <div class="reveal grid grid-cols-1 lg:grid-cols-2 gap-4">
            <article class="card-interactive p-5 rounded-2xl bg-rise-surface/60 border border-rise-border/40">
              <h3 class="font-display font-semibold text-white mb-3">What industries do you specialize in?</h3>
              <p class="text-rise-text-muted">We work exclusively with land clearing and forestry mulching companies. That's our focus and our expertise.</p>
            </article>

            <article class="card-interactive p-5 rounded-2xl bg-rise-surface/60 border border-rise-border/40">
              <h3 class="font-display font-semibold text-white mb-3">How long until we see results?</h3>
              <p class="text-rise-text-muted">Most clients see meaningful leads within 30-45 days of onboarding, with optimal ROI at 90 days.</p>
            </article>

            <article class="card-interactive p-5 rounded-2xl bg-rise-surface/60 border border-rise-border/40">
              <h3 class="font-display font-semibold text-white mb-3">Do you require long-term contracts?</h3>
              <p class="text-rise-text-muted">No. We believe in earning your business every month. 90-day onboarding, month-to-month thereafter.</p>
            </article>

            <article class="card-interactive p-5 rounded-2xl bg-rise-surface/60 border border-rise-border/40">
              <h3 class="font-display font-semibold text-white mb-3">What makes you different from other agencies?</h3>
              <p class="text-rise-text-muted">We're specialists, not generalists. Every strategy, campaign, and report is built specifically for land clearing companies. No vanity metrics.</p>
            </article>
          </div>
        </div>
      </section>

      <!-- ===== CTA ===== -->
      <section class="section relative overflow-hidden" aria-labelledby="cta2-title">
        <div class="absolute inset-0 mesh-bg"></div>
        <div class="absolute -top-1/2 -right-1/2 w-full h-full max-w-[600px] max-h-[600px] rounded-full bg-gradient-to-br from-rise-orange/15 via-transparent to-transparent blur-3xl"></div>
        <div class="container-r relative z-10">
          <div class="reveal text-center max-w-3xl mx-auto">
            <span class="eyebrow mb-4 inline-block">Ready to Grow?</span>
            <h2 id="cta2-title" class="h2 mb-5">Let's Build Your Lead Engine</h2>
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

      <script type="module" src="/src/main.ts"></script>
    `;
  }

  mount(): void {
    this.obs.recalculate();
  }

  unmount(): void {}
}