import { icons } from '../utils/icons';

export function Cta(): string {
  return `
    <section id="cta" class="section">
      <div class="container">
        <div class="cta">
          <div class="cta__inner" data-reveal>
            <h2 class="cta__title">Improve flexibility, strength, and peace.</h2>
            <p style="color:#4a405a; max-width: 38ch;">
              Classes designed to enhance flexibility, build strength, and promote
              deep relaxation, all while easing stress and improving posture.
            </p>
            <a href="#classes" class="btn btn--dark" style="width: fit-content;">
              Get started
              <span aria-hidden="true">${icons.arrowUpRight}</span>
            </a>
          </div>

          <div class="cta__ribbon ribbon ribbon--spin" aria-hidden="true">
            <svg viewBox="0 0 600 460" preserveAspectRatio="none">
              <defs>
                <path id="cta-curve"
                  d="M60 260 C 160 60, 380 60, 540 200 C 600 260, 540 360, 380 380 C 220 400, 100 360, 60 260 Z" />
              </defs>
              <text>
                <textPath href="#cta-curve" startOffset="0">
                  designed to enhance flexibility, build strength, and promote deep relaxation, all while easing stress · for individuals at all experience levels · 
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  `;
}
