import { SITE } from '../config/site';
import { footerColumns, contact } from '../data/footer';
import { icons } from '../utils/icons';

export function Footer(): string {
  const columns = footerColumns
    .map(
      (col) => `
        <div class="footer__col">
          <h4>${col.heading}</h4>
          <ul>
            ${col.links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}
          </ul>
        </div>
      `
    )
    .join('');

  return `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div>
            <a class="footer__brand" href="#top">
              <span class="footer__brand-mark" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14c1.5 2 6.5 2 8 0M8 10c1.5-2 6.5-2 8 0"/></svg>
              </span>
              ${SITE.brand}
            </a>
            <p style="color: rgba(244,241,238,0.65); font-size: var(--fs-sm); max-width: 36ch;">
              Sign up for offerings, schedules, and weekly mindfulness tips delivered straight to your inbox.
            </p>
            <form class="footer__news" onsubmit="event.preventDefault();">
              <input type="email" placeholder="Your email address" aria-label="Email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>

          ${columns}

          <div class="footer__col">
            <h4>${contact.heading}</h4>
            <ul>
              <li>${contact.street}</li>
              <li>${contact.city}</li>
              <li>${contact.zip}</li>
              <li><a href="tel:${contact.phone.replace(/\s/g, '')}">Phone: ${contact.phone}</a></li>
              <li><a href="mailto:${contact.email}">Email: ${contact.email}</a></li>
            </ul>
            <div class="footer__socials" style="margin-top: var(--space-4);">
              <a href="#" aria-label="Instagram">${icons.instagram}</a>
              <a href="#" aria-label="Facebook">${icons.facebook}</a>
              <a href="#" aria-label="Twitter">${icons.twitter}</a>
            </div>
          </div>
        </div>

        <div class="footer__bar">
          <span>${SITE.copyright}</span>
          <div style="display: inline-flex; gap: 1rem;">
            <a href="#">Privacy policy</a>
            <a href="#">Terms of service</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
