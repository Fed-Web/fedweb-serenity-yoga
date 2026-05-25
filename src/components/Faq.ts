import { faqs } from '../data/faq';
import { icons } from '../utils/icons';

export function Faq(): string {
  const items = faqs
    .map(
      (f, i) => `
        <li class="faq__item ${i === 0 ? 'is-open' : ''}" data-faq>
          <button class="faq__btn" data-faq-btn aria-expanded="${i === 0 ? 'true' : 'false'}">
            <span>${f.q}</span>
            <span class="faq__icon" aria-hidden="true">${icons.plus}</span>
          </button>
          <div class="faq__panel">
            <div>
              <p class="faq__answer">${f.a}</p>
            </div>
          </div>
        </li>
      `
    )
    .join('');

  return `
    <section id="faq" class="section">
      <div class="container">
        <div class="faq__grid">
          <header data-reveal>
            <span class="section__tag">Common questions</span>
            <h2 class="section__title" style="margin-top: var(--space-4);">
              Frequently <br/> Asked Questions <br/> (FAQ)
            </h2>
          </header>
          <ul class="faq__list" data-reveal data-delay="2">
            ${items}
          </ul>
        </div>
      </div>
    </section>
  `;
}
