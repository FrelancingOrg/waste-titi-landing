/* =============================================
   WASTE TITI — Landing Page Script
   ============================================= */

/* ---- NAV scroll behavior ---- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ---- Mobile nav toggle ---- */
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('mobile-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

/* ---- HERO entrance animation (Anime.js) ---- */
const heroTimeline = anime.timeline({ easing: 'easeOutExpo' });

heroTimeline
  .add({ targets: '.hero-badge',    opacity: [0, 1], translateY: [20, 0], duration: 700 })
  .add({ targets: '.hero-title',    opacity: [0, 1], translateY: [30, 0], duration: 800 }, '-=400')
  .add({ targets: '.hero-subtitle', opacity: [0, 1], translateY: [20, 0], duration: 700 }, '-=500')
  .add({ targets: '.hero-ctas',     opacity: [0, 1], translateY: [20, 0], duration: 600 }, '-=400')
  .add({ targets: '.hero-stats',    opacity: [0, 1], translateY: [16, 0], duration: 600 }, '-=300')
  .add({
    targets: '#phone-back',
    opacity: [0, 1], translateX: [60, 0],
    rotate: [2, 8],
    duration: 900, easing: 'easeOutBack'
  }, '-=700')
  .add({
    targets: '#phone-front',
    opacity: [0, 1], translateX: [-40, 0],
    rotate: [-2, -5],
    duration: 900, easing: 'easeOutBack'
  }, '-=700');

/* ---- Phone floating animation (infinite) ---- */
anime({
  targets: '#phone-front .phone',
  translateY: [-8, 8],
  duration: 3200,
  easing: 'easeInOutSine',
  direction: 'alternate',
  loop: true
});
anime({
  targets: '#phone-back .phone',
  translateY: [0, 14],
  duration: 3800,
  easing: 'easeInOutSine',
  direction: 'alternate',
  loop: true
});

/* ---- Scroll reveal ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    let tx = 0, ty = 40;
    if (el.classList.contains('reveal--right')) { tx = 50; ty = 0; }
    if (el.classList.contains('reveal--left'))  { tx = -50; ty = 0; }
    anime({ targets: el, opacity: [0, 1], translateX: [tx, 0], translateY: [ty, 0], duration: 700, easing: 'easeOutExpo' });
    revealObserver.unobserve(el);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal--right, .reveal--left').forEach(el => revealObserver.observe(el));

/* ---- Screen Carousel ---- */
class Carousel {
  constructor(screenId) {
    this.screen = document.getElementById(screenId);
    if (!this.screen) return;
    this.slides  = Array.from(this.screen.querySelectorAll('.slide'));
    this.dots    = Array.from(document.querySelectorAll('[data-screen="' + screenId + '"]'));
    this.labels  = this._getLabels(screenId);
    this.current = 0;
    this.timer   = null;
    this.dots.forEach((dot, i) => dot.addEventListener('click', () => { this.goTo(i); this.restart(); }));
    this.screen.addEventListener('mouseenter', () => this.pause());
    this.screen.addEventListener('mouseleave', () => this.restart());
    this.start();
  }
  _getLabels(id) {
    const labelId = id === 'prod-screen' ? 'prod-label' : 'coll-label';
    const c = document.getElementById(labelId);
    return c ? Array.from(c.querySelectorAll('.cl')) : [];
  }
  goTo(i) {
    [this.slides, this.dots, this.labels].forEach(arr => arr[this.current] && arr[this.current].classList.remove('active'));
    this.current = i;
    [this.slides, this.dots, this.labels].forEach(arr => arr[this.current] && arr[this.current].classList.add('active'));
  }
  next()    { this.goTo((this.current + 1) % this.slides.length); }
  start()   { this.timer = setInterval(() => this.next(), 3200); }
  pause()   { clearInterval(this.timer); }
  restart() { this.pause(); this.start(); }
}

new Carousel('prod-screen');
new Carousel('coll-screen');

/* ---- Smooth anchor navigation ---- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (navLinks && navLinks.classList.contains('mobile-open')) navLinks.classList.remove('mobile-open');
    }
  });
});

/* ---- Coming Soon Modal ---- */
function openComingSoonModal() {
  const modal = document.getElementById('coming-soon-modal');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeComingSoonModal() {
  const modal = document.getElementById('coming-soon-modal');
  modal.hidden = true;
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeComingSoonModal();
});
