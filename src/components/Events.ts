import { events } from '../data/events';
import { icons } from '../utils/icons';

export function Events(): string {
  return `
    <section id="events" class="section">
      <div class="container">
        <div class="events">
          <div class="container">
            <header class="events__head" data-reveal>
              <span class="pill events__pill section__tag">Workshops</span>
              <h2 class="events__title">Workshop and Events</h2>
              <p class="events__lead">
                Join us for our upcoming workshops, retreats, and one-off events
                designed to deepen your practice and expand your wellbeing.
              </p>
            </header>

            <div class="events__grid">
              ${events
                .map(
                  (e, i) => `
                    <article class="event" data-reveal data-delay="${i + 1}">
                      <img class="event__img" src="${e.image}" alt="${e.title}" loading="lazy" />
                      <div class="event__overlay">
                        <h3 class="event__title">${e.title}</h3>
                        <a href="#" class="event__cta">
                          ${e.cta}
                          <span aria-hidden="true" style="display:inline-flex;width:14px;height:14px;">${icons.arrowUpRight}</span>
                        </a>
                      </div>
                    </article>
                  `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
