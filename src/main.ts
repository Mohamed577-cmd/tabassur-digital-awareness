import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/responsive.css';

import { header } from './sections/header';
import { hero } from './sections/hero';
import { era } from './sections/era';
import { opportunitiesSection } from './sections/opportunities';
import { risksSection } from './sections/risks';
import { deepfakesSection } from './sections/deepfakes';
import { comparisonSection } from './sections/comparison';
import { protectionSection } from './sections/protection';
import { ethicsSection } from './sections/ethics';
import { conclusion } from './sections/conclusion';

const app = document.getElementById('app');
if (!app) throw new Error('Root element #app not found');

app.innerHTML = [
  header(),
  `<main id="main">`,
  hero(),
  era(),
  opportunitiesSection(),
  risksSection(),
  deepfakesSection(),
  comparisonSection(),
  protectionSection(),
  ethicsSection(),
  conclusion(),
  `</main>`,
].join('\n');

function initNavigation(): void {
  const toggle = document.getElementById('menu-toggle') as HTMLButtonElement | null;
  const mobileNav = document.getElementById('mobile-nav') as HTMLElement | null;
  const siteHeader = document.getElementById('site-header');
  if (!toggle || !mobileNav || !siteHeader) return;

  const setMenu = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'إغلاق قائمة الأقسام' : 'فتح قائمة الأقسام');
    mobileNav.hidden = !open;
    siteHeader.classList.toggle('menu-open', open);
    document.body.classList.toggle('nav-locked', open);
  };

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && toggle.getAttribute('aria-expanded') === 'true') setMenu(false);
  });

  const progressBar = document.getElementById('reading-progress-bar');
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.navLink || ''))
    .filter((el): el is HTMLElement => Boolean(el));

  let ticking = false;
  const update = (): void => {
    const scrollTop = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? Math.min(scrollTop / max, 1) : 0})`;
    siteHeader.classList.toggle('is-scrolled', scrollTop > 24);

    let activeId = '';
    const line = scrollTop + window.innerHeight * 0.32;
    for (const sec of sections) {
      if (sec.offsetTop <= line) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.navLink === activeId);
    });
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}

function initReveals(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = document.querySelectorAll<HTMLElement>('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
  );
  elements.forEach((el) => observer.observe(el));
}

function initMediumTabs(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-medium-tab]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-medium-panel]'));
  if (!tabs.length || !panels.length) return;

  const activate = (id: string, focus = false): void => {
    tabs.forEach((tab) => {
      const active = tab.dataset.mediumTab === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach((panel) => {
      const active = panel.dataset.mediumPanel === id;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab.dataset.mediumTab || ''));
    tab.addEventListener('keydown', (e) => {
      let next = index;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index + 1) % tabs.length;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;
      e.preventDefault();
      activate(tabs[next].dataset.mediumTab || '', true);
    });
  });
}

initNavigation();
initReveals();
initMediumTabs();
