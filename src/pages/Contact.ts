import { AnimationObserver } from '../utils/animations';
import { VideoPlayer } from '../components/VideoPlayer';
import type { Page } from '../utils/types';

export class ContactPage implements Page {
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

      <!-- ===== CONTACT SECTION ===== -->
      <section class="py-24 bg-rise-surface" aria-labelledby="contact-title">
        <div class="container-r">
          <div class="reveal grid lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
            <div>
              <span class="eyebrow mb-4 inline-block">Get in Touch</span>
              <h1 id="contact-title" class="h2 mb-6 text-3xl">Let's Build Your Lead Engine</h1>
              <p class="text-rise-text-muted text-lg mb-8">90-day onboarding. Full account ownership. No long-term lock-in. The conversation is free — the insights are not.</p>

              <div class="grid grid-cols-2 gap-4 mb-8">
                <div class="reveal">
                  <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em] mb-2">Phone</p>
                  <a href="tel:(830) 282-3824" class="font-display font-bold text-white text-lg underline underline-offset-2 hover:no-underline transition-colors">(830) 282-3824</a>
                </div>
                <div class="reveal">
                  <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em] mb-2">Email</p>
                  <a href="mailto:jacob@riseonlineads.com" class="font-display font-bold text-white text-lg underline underline-offset-2 hover:no-underline transition-colors">jacob@riseonlineads.com</a>
                </div>
              </div>

              <div class="reveal mb-8">
                <p class="text-rise-text-muted text-sm uppercase tracking-[0.1em] mb-2">Hours</p>
                <p class="font-display font-bold text-white">Mon-Sun: Open 24hr</p>
              </div>

              <form class="reveal mt-12 max-w-md">
                <div class="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label class="text-rise-text-muted text-sm uppercase tracking-[0.08em] block mb-2">Name</label>
                    <input type="text" required class="w-full rounded-2xl bg-rise-surface/60 border border-rise-border/40 px-4 py-3 text-white placeholder:text-rise-text-dim focus:outline-none focus:border-rise-orange transition-colors" placeholder="Your name">
                  </div>
                  <div>
                    <label class="text-rise-text-muted text-sm uppercase tracking-[0.08em] block mb-2">Email</label>
                    <input type="email" required class="w-full rounded-2xl bg-rise-surface/60 border border-rise-border/40 px-4 py-3 text-white placeholder:text-rise-text-dim focus:outline-none focus:border-rise-orange transition-colors" placeholder="your@email.com">
                  </div>
                </div>
                <div>
                  <label class="text-rise-text-muted text-sm uppercase tracking-[0.08em] block mb-2">Company</label>
                  <input type="text" class="w-full rounded-2xl bg-rise-surface/60 border border-rise-border/40 px-4 py-3 text-white placeholder:text-rise-text-dim focus:outline-none focus:border-rise-orange transition-colors" placeholder="Your company">
                </div>
                <div>
                  <label class="text-rise-text-muted text-sm uppercase tracking-[0.08em] block mb-2">Phone</label>
                  <input type="tel" class="w-full rounded-2xl bg-rise-surface/60 border border-rise-border/40 px-4 py-3 text-white placeholder:text-rise-text-dim focus:outline-none focus:border-rise-orange transition-colors" placeholder="(830) 123-4567">
                </div>
              </form>

              <div class="reveal mt-8">
                <button type="submit" form="contact-form" class="btn-primary magnetic w-full" data-link>
                  Send Message
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0-4h6"/>
                  </svg>
                </button>
              </div>
            </div>

            <div class="reveal flex lg:col-span-2 lg:items-center justify-center">
              <div class="relative w-full max-w-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!4v1716984559939!6m8!1m7!2sFunabashi!2m2!1d140.05521555040557!2d35.683815645587023!3f15.853386884612641!4f3.6552521723069015!5f0.7820865974328837"
                  width="600"
                  height="450"
                  style="border:0;"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="rounded-2xl bg-rise-surface/60 border border-rise-border/40"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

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

  mount(): void {
    VideoPlayer.mountVideoModal();
    VideoPlayer.mountInlinePlayers();
    VideoPlayer.mountAutoplay();
    this.obs.recalculate();
  }

  unmount(): void {}
}