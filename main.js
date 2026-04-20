/* ═══════════════════════════════════════════
   DiziAds.in – Global JavaScript
   ═══════════════════════════════════════════ */

// ── STARFIELD ──
(function () {
  const canvas = document.getElementById('stars');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function init() {
    stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + .2,
      o: Math.random() * .6 + .1,
      sp: Math.random() * .25 + .04,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(160,215,255,${s.o})`;
      ctx.fill();
      s.y += s.sp;
      s.o += (Math.random() - .5) * .015;
      s.o  = Math.min(.8, Math.max(.05, s.o));
      if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); init(); });
  resize(); init(); draw();
})();


// ── HAMBURGER MENU ──
(function () {
  const btn  = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    const spans = btn.querySelectorAll('span');
    if (menu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
})();


// ── ACTIVE NAV LINK ──
(function () {
  const links = document.querySelectorAll('nav a, .mobile-menu a');
  const page  = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();


// ── SCROLL REVEAL ──
(function () {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
})();


// ── CONTACT FORM (Formspree AJAX) ──
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending…'; btn.disabled = true;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        form.style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';
      } else {
        btn.textContent = '❌ Error. Try again.'; btn.disabled = false;
      }
    } catch {
      btn.textContent = '❌ Network error. Try again.'; btn.disabled = false;
    }
  });
})();


// ── COUNTER ANIMATION ──
function animateCount(el) {
  const target = parseFloat(el.dataset.count);
  const isFloat = el.dataset.float === '1';
  const suffix  = el.dataset.suffix || '';
  const prefix  = el.dataset.prefix || '';
  let start = null;
  const dur = 1600;
  function step(ts) {
    if (!start) start = ts;
    const pct = Math.min((ts - start) / dur, 1);
    const ease = 1 - Math.pow(1 - pct, 3);
    const val = isFloat ? (ease * target).toFixed(1) : Math.floor(ease * target);
    el.textContent = prefix + val + suffix;
    if (pct < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCount(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: .5 });
  counters.forEach(c => obs.observe(c));
})();
