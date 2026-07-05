// === NAV SCROLL ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// === HAMBURGER ===
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});
// Close on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove('open');
  }
});

// === SCROLL ANIMATIONS ===
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.room-card, .review-card, .amenity, .gal-item, .contact-item, .about-grid > div').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});

// Stagger animation for grid items
document.querySelectorAll('.rooms-grid, .reviews-grid, .amenities-grid, .gallery-masonry').forEach(grid => {
  const items = grid.children;
  Array.from(items).forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.08}s`;
  });
});

// === CONTACT FORM → WHATSAPP ===
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(contactForm);
  const name = fd.get('name') || '-';
  const dates = fd.get('dates') || '-';
  const room = fd.get('room') || '-';
  const msg = fd.get('message') || '-';

  const text = `Halo Celyn Homestay! 👋\n\nNama: ${name}\nTanggal Menginap: ${dates}\nKamar: ${room}\nPesan: ${msg}\n\nMohon info ketersediaan ya, terima kasih!`;

  const waUrl = `https://wa.me/6281290796080?text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank');
});

// === SMOOTH SCROLL for nav links ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// === COUNTER ANIMATION for stats ===
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const text = el.textContent;
    // Only animate numeric ones
    const match = text.match(/^(\d+\.?\d*)/);
    if (!match || el.dataset.animated) return;

    const target = parseFloat(match[1]);
    const suffix = text.replace(match[1], '');
    const isDecimal = text.includes('.');
    const duration = 1200;
    const start = performance.now();

    el.dataset.animated = 'true';

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = target * eased;
      el.textContent = (isDecimal ? current.toFixed(1) : Math.round(current)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateCounters();
    statsObserver.disconnect();
  }
}, { threshold: 0.5 });

const statsBand = document.querySelector('.stats-band');
if (statsBand) statsObserver.observe(statsBand);
