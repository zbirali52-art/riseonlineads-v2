import { faqs } from '../data/pricing';

export class FAQ {
  render(): string {
    return `
      <div class="max-w-3xl mx-auto space-y-3" data-faq-list>
        ${faqs.map((faq, i) => `
          <div class="glass rounded-2xl overflow-hidden reveal stagger-${(i % 6) + 1}" data-faq-item>
            <button class="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left group" data-faq-toggle>
              <span class="font-semibold text-white text-fluid-base group-hover:text-rise-orange transition-colors">${faq.q}</span>
              <span class="shrink-0 w-8 h-8 rounded-lg bg-rise-surface-elevated border border-rise-border flex items-center justify-center transition-all duration-300 group-hover:bg-rise-orange/20 group-hover:border-rise-orange/40">
                <svg class="w-4 h-4 text-rise-text-muted group-hover:text-rise-orange transition-all duration-300" data-faq-icon fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14M5 12h14"/>
                </svg>
              </span>
            </button>
            <div class="grid transition-all duration-500 ease-expo-out grid-rows-[0fr]" data-faq-body>
              <div class="overflow-hidden">
                <p class="px-5 sm:px-6 pb-6 text-rise-text-muted text-fluid-sm leading-relaxed">
                  ${faq.a}
                </p>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  mount(): void {
    document.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('[data-faq-item]');
        const body = item?.querySelector('[data-faq-body]') as HTMLElement;
        const icon = item?.querySelector('[data-faq-icon]') as SVGElement;
        if (!body) return;

        const isOpen = body.classList.contains('grid-rows-[1fr]');

        document.querySelectorAll('[data-faq-body]').forEach((b) => {
          b.classList.remove('grid-rows-[1fr]');
          b.classList.add('grid-rows-[0fr]');
        });
        document.querySelectorAll('[data-faq-icon]').forEach((i) => {
          i.classList.remove('rotate-45');
        });

        if (!isOpen) {
          body.classList.remove('grid-rows-[0fr]');
          body.classList.add('grid-rows-[1fr]');
          icon?.classList.add('rotate-45');
        }
      });
    });
  }
}
