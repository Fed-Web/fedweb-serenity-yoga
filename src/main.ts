import './styles/main.css';

import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Classes } from './components/Classes';
import { Trainers } from './components/Trainers';
import { Events } from './components/Events';
import { Testimonial } from './components/Testimonial';
import { Faq } from './components/Faq';
import { Cta } from './components/Cta';
import { Footer } from './components/Footer';
import { FloatingChat } from './components/FloatingChat';

import { initNav } from './behaviors/nav';
import { initReveal } from './behaviors/reveal';
import { initFaq } from './behaviors/faq';

import { $ } from './utils/dom';

/**
 * Render the app shell — components are pure functions returning HTML strings.
 */
function render(): void {
  const app = $('#app');
  app.innerHTML = `
    ${Nav()}
    <main>
      ${Hero()}
      ${Classes()}
      ${Trainers()}
      ${Events()}
      ${Testimonial()}
      ${Faq()}
      ${Cta()}
    </main>
    ${Footer()}
    ${FloatingChat()}
  `;
}

function bind(): void {
  initNav();
  initReveal();
  initFaq();
}

function bootstrap(): void {
  render();
  bind();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
