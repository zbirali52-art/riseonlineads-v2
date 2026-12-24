export class ThemeManager {
  private static instance: ThemeManager;
  private theme: 'light' | 'dark' = 'dark';

  static getInstance(): ThemeManager {
    if (!ThemeManager.instance) {
      ThemeManager.instance = new ThemeManager();
    }
    return ThemeManager.instance;
  }

  init(): void {
    this.loadTheme();
    this.applyTheme();
    this.bindToggle();
  }

  private loadTheme(): void {
    try {
      const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.theme = stored || (prefersDark ? 'dark' : 'light');
    } catch {
      this.theme = 'dark';
    }
  }

  private applyTheme(): void {
    document.documentElement.classList.toggle('dark', this.theme === 'dark');
    document.documentElement.classList.toggle('light', this.theme === 'light');
  }

  private bindToggle(): void {
    document.addEventListener('click', (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const toggle = target.closest('[data-theme-toggle]');
      if (toggle) {
        this.toggle();
      }
    });
  }

  toggle(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', this.theme);
    } catch {}
    this.applyTheme();
    this.dispatchChange();
  }

  getTheme(): 'light' | 'dark' {
    return this.theme;
  }

  private dispatchChange(): void {
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: this.theme } }));
  }
}
