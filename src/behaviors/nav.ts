import { $, $$, $all, on, throttle } from '../utils/dom';

/**
 * Sticky nav background on scroll, mobile drawer toggle, and active link sync.
 */
export function initNav(): void {
  const nav = $('[data-nav]');
  const drawer = $$('[data-drawer]');

  // sticky shadow
  const updateStuck = throttle(() => {
    if (window.scrollY > 12) nav.classList.add('is-stuck');
    else nav.classList.remove('is-stuck');
  }, 50);
  updateStuck();
  on(window, 'scroll', updateStuck, { passive: true });

  // drawer
  if (drawer) {
    const open = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    };
    const close = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    };

    $all('[data-drawer-open]').forEach((b) => on(b, 'click', open));
    $all('[data-drawer-close]').forEach((b) => on(b, 'click', close));
    on(drawer, 'click', (e) => {
      if (e.target === drawer) close();
    });
    on(document, 'keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Escape') close();
    });
    $all('.drawer__link', drawer).forEach((a) => on(a, 'click', close));
  }

  // active link by section
  const links = $all<HTMLAnchorElement>('.nav__link');
  if (links.length === 0) return;

  const sections = links
    .map((l) => {
      const id = l.getAttribute('href') ?? '';
      if (!id.startsWith('#')) return null;
      return $$(id);
    })
    .filter((el): el is HTMLElement => el !== null);

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          links.forEach((l) =>
            l.classList.toggle('is-active', l.getAttribute('href') === id)
          );
        }
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach((s) => io.observe(s));
}
