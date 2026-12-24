export class AnimationObserver {
  private observer: IntersectionObserver | null = null;
  private elements: Set<Element> = new Set();
  private readonly prefersReducedMotion: boolean;

  constructor() {
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  observe(): void {
    if (this.prefersReducedMotion) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
      return;
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          this.elements.delete(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1,
    });

    document.querySelectorAll('.reveal').forEach((el) => {
      this.elements.add(el);
      this.observer!.observe(el);
    });
  }

  recalculate(): void {
    if (this.observer) {
      this.elements.forEach((el) => {
        this.observer!.unobserve(el);
        this.observer!.observe(el);
      });
    }
  }

  destroy(): void {
    this.observer?.disconnect();
    this.elements.clear();
  }
}

export function staggerChildren(container: Element, baseDelay = 50): void {
  const children = container.querySelectorAll('.stagger-child');
  children.forEach((child, index) => {
    (child as HTMLElement).style.transitionDelay = `${baseDelay * (index + 1)}ms`;
  });
}

export function animateCounter(
  element: HTMLElement,
  target: number,
  duration = 1500,
  formatter: (n: number) => string = (n) => n.toLocaleString()
): void {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime: number): void {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * eased);
    element.textContent = formatter(current);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = formatter(target);
    }
  }

  requestAnimationFrame(update);
}

export function magneticEffect(element: HTMLElement, strength = 0.3): void {
  element.addEventListener('mousemove', (e) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  });

  element.addEventListener('mouseleave', () => {
    element.style.transform = 'translate(0, 0)';
  });
}
