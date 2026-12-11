import { config } from './config.js';
import { initNav } from './nav.js';
import { initForms } from './forms.js';
import { initDemoVideo } from './demo.js';

document.documentElement.style.setProperty('--project-name', `"${config.projectName}"`);
document.documentElement.style.setProperty('--contact-email', `"${config.contactEmail}"`);

document.getElementById('brandName').textContent = config.projectName;
document.getElementById('footerBrandName').textContent = config.projectName;
document.getElementById('footerProjectName').textContent = config.projectName;
document.getElementById('currentYear').textContent = new Date().getFullYear();

const contactHref = `mailto:${config.contactEmail}`;
[document.getElementById('contactEmailLink'), document.getElementById('footerContactLink')].forEach((node) => {
  node.textContent = config.contactEmail;
  node.href = contactHref;
});

[document.getElementById('navWebsiteLink'), document.getElementById('heroWebsiteLink')].forEach((node) => {
  if (!node) return;
  if (!config.websiteUrl) { node.hidden = true; return; }
  node.href = config.websiteUrl;
});

const appAccessLink = document.getElementById('appAccessLink');
if (appAccessLink && config.appUrl) {
  appAccessLink.href = config.appUrl;
}

initNav();

initForms();

initDemoVideo();

// Ombre du header au scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Apparition progressive des blocs (désactivée si mouvement réduit)
const revealTargets = document.querySelectorAll(
  '.section-heading, .step-card, .feature-card, .stat-card, .sources-list li, .oss-panel, .engage-card, .card, .video-frame, .compare-honesty, .faq-list details, .method-note'
);
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach((el, i) => {
    el.style.setProperty('--reveal-delay', `${(i % 4) * 70}ms`);
    io.observe(el);
  });
}

// Sélecteur de public : filtre les fonctionnalités (étudiants / enseignants)
const featureGrid = document.getElementById('featureGrid');
const filterButtons = document.querySelectorAll('.audience-filter [data-filter]');
function applyAudienceFilter(filter) {
  if (!featureGrid) return;
  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === filter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  featureGrid.querySelectorAll('.feature-card').forEach((card) => {
    const audiences = (card.dataset.audience || '').split(' ');
    const show = filter === 'all' || audiences.includes(filter);
    card.hidden = !show;
    // Une carte masquée alors qu'elle n'est pas encore apparue reste visible quand on la ré-affiche
    if (show) card.classList.add('is-visible');
  });
}
filterButtons.forEach((btn) => btn.addEventListener('click', () => applyAudienceFilter(btn.dataset.filter)));
document.querySelectorAll('[data-audience-link]').forEach((link) =>
  link.addEventListener('click', () => applyAudienceFilter(link.dataset.audienceLink))
);
