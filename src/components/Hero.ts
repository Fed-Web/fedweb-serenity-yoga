import { icons } from '../utils/icons';

export function Hero(): string {
  return `
    <section id="top" class="hero">
      <div class="container">
        <div class="hero__panel">
          <div class="hero__copy" data-reveal>
            <span class="pill">Mind-Body-Soul Balance</span>
            <h1 class="hero__title">Achieve balance in mind, body, and soul.</h1>
            <p class="hero__lead">
              Lorem ipsum dolor sit amet consectetur. Semper malesuada ut
              ullamcorper sed tortor curabitur. Find your flow with classes
              designed to help you breathe, stretch, and reset.
            </p>
            <div class="hero__actions">
              <a href="#classes" class="btn btn--dark">
                Explore classes
                <span class="btn__arrow" aria-hidden="true">${icons.arrowUpRight}</span>
              </a>
              <a href="#about" class="btn btn--ghost">Watch story</a>
            </div>
          </div>

          <div class="hero__visual" data-reveal data-delay="2">
            <img
              src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80"
              alt="A woman performing a graceful yoga stretch"
              loading="eager"
              fetchpriority="high"
            />
          </div>

          <div class="hero__ribbon ribbon ribbon--spin" aria-hidden="true">
            <svg viewBox="0 0 600 460" preserveAspectRatio="none">
              <defs>
                <path id="hero-curve"
                  d="M40 280 C 140 80, 360 80, 540 220 C 600 280, 540 380, 380 400 C 220 420, 80 380, 40 280 Z" />
              </defs>
              <text class="hero__ribbon-text">
                <textPath href="#hero-curve" startOffset="0">
                  flexibility, mental clarity, and emotional balance · while reducing stress · improved posture and strength · 
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  `;
}
