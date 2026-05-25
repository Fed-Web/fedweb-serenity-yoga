import { $all, on } from '../utils/dom';

/**
 * Accordion behavior for FAQ items.
 */
export function initFaq(): void {
  const items = $all('[data-faq]');
  items.forEach((item) => {
    const btn = item.querySelector<HTMLButtonElement>('[data-faq-btn]');
    if (!btn) return;
    on(btn, 'click', () => {
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });
}
