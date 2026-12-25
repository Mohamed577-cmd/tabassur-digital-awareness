import { nav, site } from '../data/content';

export function header(): string {
  const links = nav
    .map(
      (item) => `
      <li>
        <a href="#${item.id}" class="nav-link" data-nav-link="${item.id}">
          <span class="nav-code mono" dir="ltr">${item.code}</span>
          <span>${item.short}</span>
        </a>
      </li>`
    )
    .join('');

  return `
  <div class="reading-progress" aria-hidden="true"><span id="reading-progress-bar"></span></div>
  <header class="site-header" id="site-header">
    <div class="header-inner container">
      <a href="#top" class="brand" aria-label="تبصّر — العودة إلى البداية">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 36 36"><rect x="1" y="1" width="34" height="34" rx="4" fill="none" stroke="currentColor" stroke-opacity=".55"/><path d="M11 25V11h6.2c4.2 0 6.8 2.4 6.8 6.2s-2.6 6.2-6.8 6.2H14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="25" r="2" fill="#36D9F5"/></svg>
        </span>
        <span class="brand-text">
          <span class="brand-name">${site.brand}</span>
          <span class="brand-sub">${site.subtitle}</span>
        </span>
      </a>

      <nav class="desktop-nav" aria-label="أقسام المنصة">
        <ul>${links}</ul>
      </nav>

      <button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="فتح قائمة الأقسام">
        <span></span><span></span>
      </button>
    </div>

    <nav class="mobile-nav" id="mobile-nav" aria-label="أقسام المنصة" hidden>
      <ul>${links}</ul>
      <div class="mobile-nav-foot mono" dir="ltr">TABASSUR · DIGITAL AWARENESS</div>
    </nav>
  </header>`;
}
