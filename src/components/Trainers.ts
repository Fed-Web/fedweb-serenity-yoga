import { trainers } from '../data/trainers';
import { icons } from '../utils/icons';

export function Trainers(): string {
  return `
    <section id="trainers" class="trainers section">
      <div class="container">
        <div class="trainers__grid">
          <div class="trainers__intro" data-reveal>
            <span class="pill">Instructors</span>
            <h2 class="trainers__title">Meet Our Expert Instructors</h2>
            <a href="#" class="btn btn--ghost" style="width: fit-content;">
              View all
              <span aria-hidden="true">${icons.arrowUpRight}</span>
            </a>
          </div>
          ${trainers
            .map(
              (t, i) => `
                <article class="trainer" data-reveal data-delay="${i + 1}">
                  <img class="trainer__img" src="${t.image}" alt="Portrait of ${t.name}" loading="lazy" />
                  <span class="trainer__name">${t.name}</span>
                </article>
              `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
