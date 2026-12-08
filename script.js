const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const langSwitch = document.getElementById('langSwitch');
let currentLang = 'es';
langSwitch.addEventListener('click', () => {
  currentLang = currentLang === 'es' ? 'en' : 'es';
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-es][data-en]').forEach((el) => {
    const value = el.getAttribute(`data-${currentLang}`);
    if (value.includes('<')) el.innerHTML = value;
    else el.textContent = value;
  });
  langSwitch.textContent = currentLang === 'es' ? 'EN' : 'ES';
});

const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.desktop-nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (e) => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
  glow.style.opacity = '1';
}, { passive: true });
window.addEventListener('pointerleave', () => glow.style.opacity = '0');

document.querySelectorAll('.project-card, .project-feature, .approach-item').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    if (window.matchMedia('(pointer: fine)').matches) {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      el.style.setProperty('--mx', `${x * 8}px`);
      el.style.setProperty('--my', `${y * 8}px`);
    }
  });
  el.addEventListener('pointerleave', () => {
    el.style.removeProperty('--mx');
    el.style.removeProperty('--my');
  });
});
