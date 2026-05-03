/* ── Sticky nav shadow ───────────────────────────────────────── */
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
}

/* ── Mobile hamburger ────────────────────────────────────────── */
const toggle   = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
    }
  });
}

/* ── Article topic filter ────────────────────────────────────── */
const filterBtns  = document.querySelectorAll('.filter-btn');
const articleCards = document.querySelectorAll('.article-card');
if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const topic = btn.dataset.topic;
      articleCards.forEach(card => {
        if (topic === 'all' || card.dataset.topic === topic) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ── Form submit handler ─────────────────────────────────────── */
document.querySelectorAll('.js-form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const successEl = form.querySelector('.form-success');
    if (successEl) {
      form.querySelectorAll('.form-group').forEach(g => g.style.display = 'none');
      form.querySelector('.form-row') && (form.querySelector('.form-row').style.display = 'none');
      form.querySelector('button[type="submit"]').style.display = 'none';
      successEl.classList.add('visible');
    }
  });
});

/* ── URL-based topic pre-filter (articles page) ──────────────── */
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const topic  = params.get('topic');
  if (topic) {
    const btn = document.querySelector(`.filter-btn[data-topic="${topic}"]`);
    if (btn) btn.click();
  }
});
