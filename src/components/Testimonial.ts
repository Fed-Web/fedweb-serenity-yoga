import { avatars, quote } from '../data/testimonials';

export function Testimonial(): string {
  const bubbles = avatars
    .map(
      (src, i) =>
        `<div class="avatar-bubble" style="--i:${i};">
          <img src="${src}" alt="Student avatar" loading="lazy" />
        </div>`
    )
    .join('');

  return `
    <section id="testimonials" class="section">
      <div class="container">
        <div class="testimonial">
          <div class="testimonial__avatars" aria-hidden="true">${bubbles}</div>

          <div class="testimonial__ribbon" aria-hidden="true">
            <svg viewBox="0 0 1200 700" preserveAspectRatio="none">
              <defs>
                <path id="t-ribbon"
                  d="M0 380 C 200 200, 380 540, 600 360 C 820 180, 1000 540, 1200 380"
                  fill="none" stroke="#f48a5e" stroke-width="60" stroke-linecap="round" />
              </defs>
              <use href="#t-ribbon" />
              <text>
                <textPath href="#t-ribbon" startOffset="0">
                  Discover how our students have transformed their lives through our classes · Read their stress, improvement and joy stories · 
                </textPath>
              </text>
            </svg>
          </div>

          <div class="testimonial__inner" data-reveal>
            <span class="pill">Testimonial</span>
            <h2 class="testimonial__title">Student Testimonials</h2>
            <p class="testimonial__lead">
              See how our members have reduced stress and enhanced wellbeing with
              our support and guidance.
            </p>
          </div>

          <aside class="testimonial__quote-card" data-reveal data-delay="2">
            ${quote.body}
            <strong>${quote.name}</strong>
            <span>${quote.role}</span>
          </aside>
        </div>
      </div>
    </section>
  `;
}
