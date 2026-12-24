import { Router } from './utils/router';
import { ThemeManager } from './utils/theme';
import { AnimationObserver } from './utils/animations';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/Home';
import { ResultsPage } from './pages/Results';
import { ServicesPage } from './pages/Services';
import { PricingPage } from './pages/Pricing';
import { AboutPage } from './pages/About';
import { ContactPage } from './pages/Contact';
import { ClearPathPage } from './pages/ClearPath';

export function initApp(): void {
  const themeManager = new ThemeManager();
  themeManager.init();

  const app = document.getElementById('app')!;
  const animationObserver = new AnimationObserver();

  const navbar = new Navbar();
  const footer = new Footer();

  const pages = {
    '/': new HomePage(animationObserver),
    '/results': new ResultsPage(animationObserver),
    '/services': new ServicesPage(animationObserver),
    '/pricing': new PricingPage(animationObserver),
    '/about': new AboutPage(animationObserver),
    '/contact': new ContactPage(animationObserver),
    '/clearpath': new ClearPathPage(animationObserver),
  };

  const router = new Router(pages, navbar, footer);
  router.init();

  animationObserver.observe();

  window.addEventListener('resize', () => {
    animationObserver.recalculate();
  });
}
