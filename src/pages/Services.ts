import { services } from '../data/services';
import { AnimationObserver } from '../utils/animations';
import { VideoPlayer } from '../components/VideoPlayer';
import type { Page } from '../utils/types';

export class ServicesPage implements Page {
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
            <a href="/services" class="text-rise-orange font-semibold" data-link>Services</a>
            <a href="/results" class="text-rise-text-muted hover:text-white transition-colors" data-link>Results</a>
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

      <!-- ===== MAIN ===== -->
      <main class="pt-20 pb-12">
        <div class="container-r">
          <div class="reveal text-center max-w-2xl mx-auto mb-20">
            <span class="eyebrow mb-4 inline-block">What We Do</span>
            <h1 class="h2 mb-4 text-3xl">Every Channel. One Industry. Zero Waste.</h1>
            <p class="text-rise-text-muted text-lg max-w-xl">Four engineered channels built exclusively for land clearing contractors. Pick one or run them all — each dollar is tracked from click to closed job.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            ${services.map((svc, i) => this.renderServiceCard(svc, i)).join('')}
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

  private renderServiceCard(svc: any, i: number): string {
    return `
      <article class="card-interactive reveal stagger-${(i % 6) + 1} group">
        <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-rise-orange/20 to-rise-orange/5 border border-rise-orange/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
          <svg class="w-6 h-6 text-rise-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            ${this.getServiceIcon(svc.icon)}
          </svg>
        </div>
        <h3 class="font-display font-semibold text-fluid-xl text-white mb-3">${svc.name}</h3>
        <p class="text-rise-text-muted text-fluid-sm mb-5 line-clamp-3">${svc.description}</p>
        <a href="#" class="inline-flex items-center gap-1.5 text-sm font-semibold text-rise-orange hover:text-orange-400 transition-colors group">
          Learn more
          <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
          </svg>
        </a>
      </article>
    `;
  }

  private getServiceIcon(name: string): string {
    const icons: Record<string, string> = {
      search: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
      facebook: '<path stroke-linecap="round" stroke-linejoin="round" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>',
      music: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 19V5l12-2v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/>',
      seo: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
      globe: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>',
      pen: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>',
    };
    return icons[name] ?? icons.search;
  }

  mount(): void {
    VideoPlayer.mountVideoModal();
    VideoPlayer.mountInlinePlayers();
    VideoPlayer.mountAutoplay();
    this.obs.recalculate();
  }

  unmount(): void {}
}