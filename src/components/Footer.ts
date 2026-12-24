export class Footer {
  render(): string {
    return `
      <footer class="bg-rise-surface/50 border-t border-rise-border/50" data-footer>
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            <div class="lg:col-span-2">
              <a href="/" class="flex items-center gap-3 mb-6" data-link aria-label="Rise Online Advertising Home">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-rise-orange to-rise-orange-dark flex items-center justify-center shadow-glow-orange">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                  </svg>
                </div>
                <span class="font-display font-bold text-xl text-white">Rise</span>
              </a>
              <p class="text-rise-text-muted text-fluid-base max-w-xs mb-6">
                Marketing agency exclusively for land clearing & forestry mulching companies. We help you dominate your market with proven systems.
              </p>
              <div class="flex items-center gap-6 text-rise-text-muted text-sm">
                <a href="tel:+18302823824" class="hover:text-white transition-colors flex items-center gap-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  (830) 282-3824
                </a>
                <a href="mailto:hello@riseonlineads.com" class="hover:text-white transition-colors flex items-center gap-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  hello@riseonlineads.com
                </a>
              </div>
            </div>

            <div>
              <h4 class="font-semibold text-white mb-4">Services</h4>
              <nav class="space-y-3" aria-label="Services">
                <a href="/services/seo" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>SEO</a>
                <a href="/services/websites" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>Websites</a>
                <a href="/services/google-ads" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>Google Ads</a>
                <a href="/services/facebook-ads" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>Facebook Ads</a>
                <a href="/services/tiktok-ads" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>TikTok Ads</a>
                <a href="/services/logo-design" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>Logo Design</a>
              </nav>
            </div>

            <div>
              <h4 class="font-semibold text-white mb-4">Company</h4>
              <nav class="space-y-3" aria-label="Company">
                <a href="/about" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>About Us</a>
                <a href="/results" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>Results</a>
                <a href="/pricing" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>Pricing</a>
                <a href="/clearpath" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>ClearPath</a>
                <a href="/contact" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm" data-link>Contact</a>
              </nav>
            </div>

            <div>
              <h4 class="font-semibold text-white mb-4">Resources</h4>
              <nav class="space-y-3" aria-label="Resources">
                <a href="#" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm">Case Studies</a>
                <a href="#" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm">Blog</a>
                <a href="#" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm">ROI Calculator</a>
                <a href="#" class="block text-rise-text-muted hover:text-white transition-colors text-fluid-sm">Free Audit</a>
              </nav>
            </div>
          </div>

          <div class="mt-12 pt-8 border-t border-rise-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <p class="text-rise-text-muted text-sm">
              &copy; ${new Date().getFullYear()} Rise Online Advertising. All rights reserved.
            </p>
            <div class="flex items-center gap-6">
              <a href="#" class="text-rise-text-muted hover:text-white transition-colors" aria-label="Facebook">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" class="text-rise-text-muted hover:text-white transition-colors" aria-label="Instagram">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.127-1.282-.072-1.688-.072-4.948z"/><path d="M12 6.861c1.984 0 3.588 1.61 3.588 3.594 0 1.984-1.604 3.594-3.588 3.594-1.984 0-3.588-1.61-3.588-3.594 0-1.984 1.604-3.594 3.588-3.594zm0 10.287c-2.63 0-4.77-2.132-4.77-4.754 0-2.63 2.14-4.754 4.77-4.754 2.63 0 4.77 2.124 4.77 4.754 0 2.63-2.14 4.77-4.77 4.754z"/></svg>
              </a>
              <a href="#" class="text-rise-text-muted hover:text-white transition-colors" aria-label="LinkedIn">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="#" class="text-rise-text-muted hover:text-white transition-colors" aria-label="YouTube">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  mount(): void {}
  unmount(): void {}
}
