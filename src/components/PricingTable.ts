import { pricingTiers } from '../data/pricing';

export class PricingTable {
  private annual = true;

  render(): string {
    return `
      <div class="space-y-12">
        <div class="flex justify-center reveal">
          <div class="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-rise-surface-elevated border border-rise-border">
            <button class="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${!this.annual ? 'bg-rise-orange text-white shadow-glow-orange' : 'text-rise-text-muted hover:text-white'}" data-billing="monthly">
              Monthly
            </button>
            <button class="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${this.annual ? 'bg-rise-orange text-white shadow-glow-orange' : 'text-rise-text-muted hover:text-white'}" data-billing="annual">
              Annual
              <span class="ml-1.5 text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/20 text-white">−20%</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          ${pricingTiers.map((tier, i) => `
            <div class="relative reveal stagger-${i + 1} ${tier.popular ? 'lg:-translate-y-4' : ''}">
              ${tier.popular ? `
                <div class="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span class="px-4 py-1.5 rounded-full bg-gradient-to-r from-rise-orange to-rise-orange-dark text-xs font-bold uppercase tracking-wider text-white shadow-glow-orange">
                    Most Popular
                  </span>
                </div>
              ` : ''}

              <div class="card h-full flex flex-col ${tier.popular ? 'border-rise-orange/50 shadow-glow-orange' : ''}">
                <div class="mb-6">
                  <h3 class="font-display font-bold text-fluid-xl text-white mb-2">${tier.name}</h3>
                  <p class="text-rise-text-muted text-fluid-sm">
                    ${tier.name === 'Starter' ? 'Get your first qualified leads flowing fast.' :
                      tier.name === 'Growth' ? 'Scale across multiple channels with automation.' :
                      'Own every channel and dominate your market.'}
                  </p>
                </div>

                <div class="mb-6 pb-6 border-b border-rise-border/50">
                  <div class="flex items-baseline gap-2">
                    <span class="font-display font-bold text-fluid-3xl text-white mono">$<span data-price="${tier.priceMonthly}">${this.annual ? Math.round(tier.priceAnnual / 12).toLocaleString() : tier.priceMonthly.toLocaleString()}</span></span>
                    <span class="text-rise-text-muted text-fluid-sm">/month</span>
                  </div>
                  <p class="text-xs text-rise-text-dim mt-2 mono" data-billing-note>
                    ${this.annual ? `Billed $${tier.priceAnnual.toLocaleString()} annually` : 'Billed month to month'}
                  </p>
                </div>

                <ul class="space-y-3 mb-8 flex-1">
                  ${tier.features.map(f => `
                    <li class="flex items-start gap-3 text-fluid-sm text-rise-text-muted">
                      <svg class="w-5 h-5 text-success shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span>${f}</span>
                    </li>
                  `).join('')}
                </ul>

                <a href="/contact" class="${tier.popular ? 'btn-primary' : 'btn-secondary'} w-full" data-link>
                  ${tier.cta}
                </a>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="reveal text-center">
          <p class="text-rise-text-muted text-fluid-base">
            All plans include a 90-day onboarding, full account ownership, and no long-term lock-in.
          </p>
        </div>
      </div>
    `;
  }

  mount(): void {
    document.querySelectorAll('[data-billing]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-billing') as 'monthly' | 'annual';
        this.annual = mode === 'annual';

        document.querySelectorAll('[data-billing]').forEach((b) => {
          b.classList.remove('bg-rise-orange', 'text-white', 'shadow-glow-orange');
          b.classList.add('text-rise-text-muted');
        });
        btn.classList.add('bg-rise-orange', 'text-white', 'shadow-glow-orange');
        btn.classList.remove('text-rise-text-muted');

        document.querySelectorAll<HTMLElement>('[data-price]').forEach((el) => {
          const monthly = Number(el.dataset.price);
          const tier = pricingTiers.find(t => t.priceMonthly === monthly);
          if (!tier) return;
          const value = this.annual ? Math.round(tier.priceAnnual / 12) : tier.priceMonthly;
          el.textContent = value.toLocaleString();
        });

        document.querySelectorAll<HTMLElement>('[data-billing-note]').forEach((el, i) => {
          const tier = pricingTiers[i];
          if (!tier) return;
          el.textContent = this.annual
            ? `Billed $${tier.priceAnnual.toLocaleString()} annually`
            : 'Billed month to month';
        });
      });
    });
  }
}
