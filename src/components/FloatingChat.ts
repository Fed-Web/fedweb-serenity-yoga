import { icons } from '../utils/icons';

export function FloatingChat(): string {
  return `
    <a href="#cta" class="fab" aria-label="Talk to us">
      ${icons.chat}
    </a>
  `;
}
