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

/* ══════════════════════════════════════════════════════════════
   CALCULATORS
══════════════════════════════════════════════════════════════ */
const $c = id => document.getElementById(id);
const $fmt = n => (isNaN(n) || !isFinite(n)) ? '—' : '$' + Math.round(Math.abs(n)).toLocaleString('en-US');
const $num = n => (isNaN(n) || !isFinite(n)) ? '—' : Math.round(Math.abs(n)).toLocaleString('en-US');
function setVal(id, v) { const el = $c(id); if (el) el.textContent = v; }

/* ── Tab switching ───────────────────────────────────────────── */
document.querySelectorAll('.calc-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.add('active');
  });
});

/* ── Roth IRA ────────────────────────────────────────────────── */
function calcRoth() {
  const age    = +$c('r-age').value;
  const contrib = +$c('r-contrib').value || 0;
  const rate   = +$c('r-rate').value / 100;
  const retire = +$c('r-retire').value;

  setVal('r-age-v',    age);
  setVal('r-rate-v',   (+$c('r-rate').value).toFixed(1) + '%');
  setVal('r-retire-v', retire);

  const yrs = Math.max(0, retire - age);
  const fv = rate > 0 ? contrib * ((Math.pow(1+rate, yrs) - 1) / rate) : contrib * yrs;
  const contributed = contrib * yrs;
  const growth = Math.max(0, fv - contributed);

  const yrs25 = Math.max(0, retire - 25);
  const fv25  = rate > 0 ? contrib * ((Math.pow(1+rate, yrs25) - 1) / rate) : contrib * yrs25;
  const advantage = Math.max(0, fv - fv25);

  setVal('r-out-balance', $fmt(fv));
  setVal('r-out-yrs',     yrs);
  setVal('r-out-contrib', $fmt(contributed));
  setVal('r-out-growth',  $fmt(growth));

  const advRow = $c('r-adv-row');
  if (advRow) {
    if (age < 25 && advantage > 0) {
      setVal('r-out-adv', $fmt(advantage));
      advRow.style.display = 'flex';
    } else {
      advRow.style.display = 'none';
    }
  }
}

/* ── Budget 50/30/20 ─────────────────────────────────────────── */
function calcBudget() {
  const income = +$c('b-income').value || 0;
  setVal('b-out-needs',    $fmt(income * 0.5));
  setVal('b-out-wants',    $fmt(income * 0.3));
  setVal('b-out-savings',  $fmt(income * 0.2));
  setVal('b-note-savings', $fmt(income * 0.2));
}

/* ── Compound Interest ───────────────────────────────────────── */
function calcCompound() {
  const principal = +$c('ci-principal').value || 0;
  const monthly   = +$c('ci-monthly').value   || 0;
  const rate      = +$c('ci-rate').value / 100 / 12;
  const months    = +$c('ci-years').value * 12;

  setVal('ci-rate-v',  (+$c('ci-rate').value).toFixed(1) + '%');
  setVal('ci-years-v', $c('ci-years').value + ' yrs');

  const fv = rate > 0
    ? principal * Math.pow(1+rate, months) + monthly * ((Math.pow(1+rate, months) - 1) / rate)
    : principal + monthly * months;
  const invested = principal + monthly * months;
  const interest = Math.max(0, fv - invested);
  const pct      = fv > 0 ? Math.round((interest / fv) * 100) : 0;

  setVal('ci-out-balance',  $fmt(fv));
  setVal('ci-out-invested', $fmt(invested));
  setVal('ci-out-interest', $fmt(interest));
  setVal('ci-out-pct',      pct + '%');
}

/* ── Loan Calculator ─────────────────────────────────────────── */
function calcLoan() {
  const amount = +$c('l-amount').value || 0;
  const rate   = +$c('l-rate').value / 100 / 12;
  const months = +$c('l-term').value;

  setVal('l-rate-v', (+$c('l-rate').value).toFixed(1) + '%');

  if (!amount || !rate || !months) return;

  const pmt      = amount * rate * Math.pow(1+rate, months) / (Math.pow(1+rate, months) - 1);
  const total    = pmt * months;
  const interest = total - amount;

  setVal('l-out-pmt',      $fmt(pmt));
  setVal('l-out-total',    $fmt(total));
  setVal('l-out-interest', $fmt(interest));
  setVal('l-out-pct',      (interest / amount * 100).toFixed(1) + '%');
}

/* ── Credit Card Payoff ──────────────────────────────────────── */
function calcCredit() {
  const balance = +$c('cc-balance').value || 0;
  const apr     = +$c('cc-apr').value / 100 / 12;
  const payment = +$c('cc-payment').value || 0;
  const warn    = $c('cc-warn');
  const note    = $c('cc-note');

  setVal('cc-apr-v', (+$c('cc-apr').value).toFixed(1) + '%');
  if (note) note.style.display = 'none';

  const minInt = balance * apr;
  if (!balance || !payment) { if (warn) warn.style.display = 'none'; return; }

  if (payment <= minInt) {
    if (warn) {
      warn.textContent = `Your ${$fmt(payment)}/month payment doesn't cover the ${$fmt(minInt)} monthly interest — you'll never pay this off. Try increasing your payment.`;
      warn.style.display = 'block';
    }
    setVal('cc-out-months', '∞'); setVal('cc-out-interest', '—'); setVal('cc-out-total', '—');
    return;
  }
  if (warn) warn.style.display = 'none';

  const months  = Math.ceil(-Math.log(1 - (apr * balance) / payment) / Math.log(1 + apr));
  const total   = payment * months;
  const interest = total - balance;

  const pmt2    = payment + 50;
  const months2 = Math.ceil(-Math.log(1 - (apr * balance) / pmt2) / Math.log(1 + apr));
  const saved   = Math.max(0, total - pmt2 * months2);
  const savedMo = Math.max(0, months - months2);

  setVal('cc-out-months',   $num(months));
  setVal('cc-out-interest', $fmt(interest));
  setVal('cc-out-total',    $fmt(total));

  if (note && saved > 0) {
    note.textContent = `Paying $50 more/month saves ${$fmt(saved)} in interest and pays it off ${savedMo} month${savedMo !== 1 ? 's' : ''} sooner.`;
    note.style.display = 'block';
  }
}

/* ── Init on page load ───────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  if ($c('r-age')) { calcRoth(); calcBudget(); calcCompound(); calcLoan(); calcCredit(); }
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
