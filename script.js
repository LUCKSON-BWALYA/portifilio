/* ═══════════════════════════════════════════════════════
   PORTFOLIO — script.js
   Author: Bwalya Luckson
═══════════════════════════════════════════════════════ */

'use strict';

/* ── DOM REFERENCES ─────────────────────────────────── */
const html         = document.documentElement;
const navbar       = document.getElementById('navbar');
const themeToggle  = document.getElementById('themeToggle');
const themeIcon    = document.getElementById('themeIcon');
const burger       = document.getElementById('burger');
const navLinks     = document.getElementById('navLinks');
const allNavLinks  = document.querySelectorAll('.nav-link');
const filterBtns   = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');
const contactForm  = document.getElementById('contactForm');
const toast        = document.getElementById('toast');
const yearEl       = document.getElementById('year');
const revealEls    = document.querySelectorAll('.reveal');
const skillBars    = document.querySelectorAll('.sb-fill');

/* ── YEAR ───────────────────────────────────────────── */
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ══════════════════════════════════════════
   THEME TOGGLE
══════════════════════════════════════════ */
(function initTheme() {
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  applyTheme(saved);
})();

themeToggle.addEventListener('click', () => {
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('portfolio-theme', next);
});

function applyTheme(theme) {
  html.dataset.theme = theme;
  themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

/* ══════════════════════════════════════════
   MOBILE NAVIGATION
══════════════════════════════════════════ */
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});

// Close on link click
allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
  }
});

/* ══════════════════════════════════════════
   SCROLL: NAVBAR SHADOW + ACTIVE LINK
══════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  // Navbar shadow on scroll
  navbar.style.boxShadow = window.scrollY > 10
    ? '0 1px 24px rgba(0,0,0,0.18)'
    : '';

  // Active nav link based on visible section
  let current = '';
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top <= 90) current = section.id;
  });

  allNavLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run once on load

/* ══════════════════════════════════════════
   SCROLL REVEAL (IntersectionObserver)
══════════════════════════════════════════ */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      // Stagger siblings inside grids / timelines
      const siblings = el.closest('.projects-grid, .certs-grid, .skills-layout, .timeline');
      if (siblings) {
        const items = [...siblings.querySelectorAll('.reveal')];
        const idx   = items.indexOf(el);
        el.style.transitionDelay = `${idx * 0.07}s`;
      }

      el.classList.add('in-view');

      // Animate skill bars when their group becomes visible
      el.querySelectorAll('.sb-fill').forEach(bar => {
        setTimeout(() => {
          bar.style.width = bar.dataset.w + '%';
        }, 300);
      });

      revealObserver.unobserve(el);
    });
  },
  { threshold: 0.13 }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ══════════════════════════════════════════
   PROJECT FILTER
══════════════════════════════════════════ */
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? 'flex' : 'none';
      if (match) {
        // Re-trigger entry animation
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = '';
      }
    });
  });
});

/* ══════════════════════════════════════════
   CONTACT FORM
══════════════════════════════════════════ */
contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  const original = btn.innerHTML;

  // Loading state
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
  btn.disabled = true;

  // Simulate async send (replace with real fetch/email service)
  setTimeout(() => {
    btn.innerHTML = original;
    btn.disabled = false;
    contactForm.reset();
    showToast();
  }, 1400);
});

function showToast() {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ══════════════════════════════════════════
   SMOOTH SCROLL (fallback for older browsers)
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 12;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ══════════════════════════════════════════
   KEYBOARD ACCESSIBILITY
══════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.focus();
  }
});
