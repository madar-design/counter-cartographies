import '../styles/tokens.css';
import '../styles/main.css';
import { FORM_URL, CONTACT_EMAIL } from './config.js';

// Wire every "Apply" link to the form URL from config.js.
document.querySelectorAll('[data-apply-link]').forEach((link) => {
  link.href = FORM_URL;
});

// Wire the contact link from config.js.
document.querySelectorAll('[data-contact-link]').forEach((link) => {
  link.href = `mailto:${CONTACT_EMAIL}`;
  link.textContent = CONTACT_EMAIL;
});

// Footer year.
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// Map preview: load Three.js only when the canvas exists, as its own chunk.
const canvas = document.querySelector('[data-map-preview]');
if (canvas) {
  import('./preview.js').then(({ initPreview }) => initPreview(canvas));
}
