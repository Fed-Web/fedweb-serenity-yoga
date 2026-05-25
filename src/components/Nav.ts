import { SITE } from '../config/site';
import { navLinks } from '../data/nav';

export function Nav(): string {
  const links = navLinks
    .map((l) => `<a class="nav__link" href="${l.href}">${l.label}</a>`)
    .join('');

  return `
    <header class="nav" data-nav>
      <div class="container">
        <div class="nav__bar">
          <a class="nav__brand" href="#top" aria-label="${SITE.brand} home">
            <span class="nav__brand-mark" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9"/>
                <path d="M8 14c1.5 2 6.5 2 8 0M8 10c1.5-2 6.5-2 8 0"/>
              </svg>
            </span>
            ${SITE.brand}
          </a>
          <nav class="nav__menu" aria-label="Primary">${links}</nav>
          <a href="#cta" class="btn btn--ghost nav__cta">Book a class</a>
          <button class="nav__burger" aria-label="Open menu" data-drawer-open>
            <span aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </header>

    <aside class="drawer" data-drawer aria-hidden="true">
      <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Mobile menu">
        <button class="icon-btn drawer__close" aria-label="Close menu" data-drawer-close>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <a class="nav__brand" href="#top">
          <span class="nav__brand-mark" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8 14c1.5 2 6.5 2 8 0M8 10c1.5-2 6.5-2 8 0"/></svg>
          </span>
          ${SITE.brand}
        </a>
        <nav class="drawer__list" aria-label="Mobile">
          ${navLinks.map((l) => `<a class="drawer__link" href="${l.href}">${l.label}</a>`).join('')}
          <a class="drawer__link" href="#cta" style="margin-top: .5rem; background: var(--color-ink); color: #fff; text-align: center;">Book a class</a>
        </nav>
      </div>
    </aside>
  `;
}
