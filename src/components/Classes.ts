import { classes } from '../data/classes';
import { icons } from '../utils/icons';

function videoCard(c: typeof classes[number], i: number): string {
  return `
    <article class="media-card media-card--shade" data-reveal data-delay="${i + 1}">
      <img src="${c.image}" alt="${c.alt}" class="media-card__img" loading="lazy" />
      <div class="media-card__top">
        <span class="pill pill--ghost">${c.badge}</span>
        <button class="icon-btn icon-btn--lg" aria-label="Play video">
          ${icons.arrowUpRight}
        </button>
      </div>
      <div class="media-card__bottom">
        <h3 class="media-card__title">${c.title ?? ''}</h3>
      </div>
    </article>
  `;
}

function joinCard(c: typeof classes[number], i: number): string {
  return `
    <article class="media-card media-card--shade" data-reveal data-delay="${i + 1}">
      <img src="${c.image}" alt="${c.alt}" class="media-card__img" loading="lazy" />
      <div class="class-card__join">
        <span class="pill pill--ghost" style="align-self: flex-start;">${c.badge}</span>
        <h3 class="media-card__title" style="margin-top: 30%;">${c.title}</h3>
        <form class="class-card__form" onsubmit="event.preventDefault();">
          <input type="email" placeholder="Your email" aria-label="Your email" required />
          <button type="submit">Get started</button>
        </form>
      </div>
    </article>
  `;
}

export function Classes(): string {
  return `
    <section id="classes" class="classes">
      <div class="container">
        <div class="classes__grid">
          ${classes
            .map((c, i) => (c.kind === 'join' ? joinCard(c, i) : videoCard(c, i)))
            .join('')}
        </div>
      </div>
    </section>
  `;
}
