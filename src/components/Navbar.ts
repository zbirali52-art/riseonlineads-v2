import { magneticEffect } from '../utils/animations';

export class Navbar {
  private mobileMenuOpen = false;

  render(): string {
    return `
      <header class="fixed top-0 left-0 right-0 z-50 glass border-b border-rise-border/50" data-navbar>
        <nav class="container-r mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div class="flex h-16 items-center justify-between">
            <a href="/" class="flex items-center gap-3" data-link aria-label="Rise Online Advertising Home">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-orange to-rise-orange-dark flex items-center justify-center shadow-glow-orange">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                </svg>
              </div>
              <span class="font-display font-bold text-xl text-white hidden sm:block">Rise</span>
            </a>

            <div class="hidden md:flex items-center gap-8">
              <a href="/results" class="text-fluid-sm font-medium text-rise-text-muted hover:text-white transition-colors" data-link>Results</a>
              <a href="/services" class="text-fluid-sm font-medium text-rise-text-muted hover:text-white transition-colors" data-link>Services</a>
              <a href="/pricing" class="text-fluid-sm font-medium text-rise-text-muted hover:text-white transition-colors" data-link>Pricing</a>
              <a href="/clearpath" class="text-fluid-sm font-medium text-rise-text-muted hover:text-white transition-colors" data-link>ClearPath</a>
              <a href="/about" class="text-fluid-sm font-medium text-rise-text-muted hover:text-white transition-colors" data-link>About</a>
            </div>

            <div class="hidden md:flex items-center gap-3">
              <button class="btn-secondary text-sm" data-theme-toggle aria-label="Toggle theme">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </button>
              <a href="/contact" class="btn-primary magnetic" data-link>Work With Us</a>
            </div>

            <button class="md:hidden p-2 text-rise-text-muted hover:text-white transition-colors" data-mobile-menu-toggle aria-label="Toggle menu" aria-expanded="false">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          <div class="md:hidden overflow-hidden transition-all duration-300 ease-expo-out max-h-0" data-mobile-menu>
            <div class="py-4 space-y-3 border-t border-rise-border/50">
              <a href="/results" class="block px-2 py-2 text-fluid-base font-medium text-rise-text-muted hover:text-white transition-colors" data-link>Results</a>
              <a href="/services" class="block px-2 py-2 text-fluid-base font-medium text-rise-text-muted hover:text-white transition-colors" data-link>Services</a>
              <a href="/pricing" class="block px-2 py-2 text-fluid-base font-medium text-rise-text-muted hover:text-white transition-colors" data-link>Pricing</a>
              <a href="/clearpath" class="block px-2 py-2 text-fluid-base font-medium text-rise-text-muted hover:text-white transition-colors" data-link>ClearPath</a>
              <a href="/about" class="block px-2 py-2 text-fluid-base font-medium text-rise-text-muted hover:text-white transition-colors" data-link>About</a>
              <div class="flex items-center gap-3 pt-4 border-t border-rise-border/50">
                <button class="btn-secondary flex-1 text-sm" data-theme-toggle>Toggle Theme</button>
                <a href="/contact" class="btn-primary flex-1 text-center" data-link>Work With Us</a>
              </div>
            </div>
          </div>
        </nav>
      </header>
    `;
  }

  mount(): void {
    const toggle = document.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]');
    const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
    const themeToggle = document.querySelector('[data-theme-toggle]');

    toggle?.addEventListener('click', () => {
      this.mobileMenuOpen = !this.mobileMenuOpen;
      toggle.setAttribute('aria-expanded', String(this.mobileMenuOpen));
      if (menu) {
        menu.style.maxHeight = this.mobileMenuOpen ? menu.scrollHeight + 'px' : '0';
      }
    });

    themeToggle?.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('themechange'));
    });

    document.querySelectorAll('.magnetic').forEach((el) => {
      magneticEffect(el as HTMLElement);
    });

    const navLinks = document.querySelectorAll('nav a[data-link]');
    navLinks.forEach(link => {
      if (link.getAttribute('href') === window.location.pathname) {
        link.classList.add('text-rise-orange');
      }
    });
  }

  unmount(): void {}
}
