import type { Page } from './types';

interface PageModule {
  render(): string;
  mount(): void;
  unmount(): void;
}

export class Router {
  private currentPage: PageModule | null = null;
  private navbar: any;
  private footer: any;

  constructor(
    private pages: Record<string, PageModule>,
    navbar: any,
    footer: any
  ) {
    this.navbar = navbar;
    this.footer = footer;
  }

  init(): void {
    window.addEventListener('popstate', () => this.navigate(window.location.pathname));
    document.addEventListener('click', (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[data-link]');
      if (link) {
        e.preventDefault();
        this.navigate(link.getAttribute('href')!);
      }
    });
    this.navigate(window.location.pathname);
  }

  navigate(path: string): void {
    const page = this.pages[path] || this.pages['/'];
    if (this.currentPage) {
      this.currentPage.unmount();
    }
    this.currentPage = page;

    const app = document.getElementById('app')!;
    app.innerHTML = `
      ${this.navbar.render()}
      <main>${page.render()}</main>
      ${this.footer.render()}
    `;

    this.navbar.mount();
    page.mount();
    this.footer.mount();

    window.scrollTo(0, 0);
    history.pushState({}, '', path);
  }
}
