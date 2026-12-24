import { animateCounter } from '../utils/animations';

export interface CounterOptions {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

export class Counter {
  static render(options: CounterOptions): string {
    const { prefix = '', suffix = '', decimals = 0 } = options;
    const formatter = (n: number) => {
      const fixed = n.toFixed(decimals);
      const [int, frac] = fixed.split('.');
      const formatted = Number(int).toLocaleString('en-US');
      return `${prefix}${formatted}${frac ? '.' + frac : ''}${suffix}`;
    };

    return `<span class="mono counter" data-counter='${JSON.stringify(options)}'>${formatter(0)}</span>`;
  }

  static mountAll(scope: ParentNode = document): void {
    scope.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const opts: CounterOptions = JSON.parse(el.dataset.counter!);
            animateCounter(el, opts.target, opts.duration ?? 1500, (n) => {
              const decimals = opts.decimals ?? 0;
              const prefix = opts.prefix ?? '';
              const suffix = opts.suffix ?? '';
              const fixed = n.toFixed(decimals);
              const [int, frac] = fixed.split('.');
              const formatted = Number(int).toLocaleString('en-US');
              return `${prefix}${formatted}${frac ? '.' + frac : ''}${suffix}`;
            });
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.3 });
      observer.observe(el);
    });
  }
}
