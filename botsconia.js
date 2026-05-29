/* ── SCROLL PROGRESS ── */
const scrollBar = document.getElementById('scroll-bar');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  scrollBar.style.width = (scrolled / maxScroll * 100) + '%';
}, { passive: true });

/* ── NAV SCROLL SHADOW ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── MOBILE BURGER ── */
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
let drawerOpen = false;
burger.addEventListener('click', () => {
  drawerOpen = !drawerOpen;
  drawer.classList.toggle('open', drawerOpen);
  burger.setAttribute('aria-expanded', drawerOpen);
  const spans = burger.querySelectorAll('span');
  if (drawerOpen) {
    spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
drawer.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    drawerOpen = false;
    drawer.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ── REVEAL ON SCROLL ── */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => revealObserver.observe(el));

/* ── MARQUEE DUPLICATE for infinite loop ── */
// Already doubled in HTML, no JS needed

/* ── SMOOTH SCROLL for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── SERVICE CARD micro interaction: stagger reveal ── */
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.06}s`;
});

/* ── WORKFLOW NODES: animate on hover parent ── */
const howVisual = document.querySelector('.how-visual');
if (howVisual) {
  let tick = 0;
  const statuses = howVisual.querySelectorAll('.w-node-status');
  setInterval(() => {
    tick++;
    statuses.forEach((s, i) => {
      if ((tick + i) % 5 === 0 && s.classList.contains('ready')) {
        s.classList.replace('ready', 'running');
        setTimeout(() => { s.classList.replace('running', 'active'); }, 1200);
      }
    });
  }, 2000);
}
