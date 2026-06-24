/* ── Nav scroll reveal ── */
(function () {
  const nav = document.getElementById('nav');
  function onScroll() {
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Scroll-reveal ── */
const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── Carousel ── */
(function () {
  const track = document.getElementById('carouselTrack');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.card'));
  const PER_PAGE = 2;
  let page = 0;
  const pages = Math.ceil(cards.length / PER_PAGE);

  function render() {
    cards.forEach((c, i) => {
      const show = i >= page * PER_PAGE && i < (page + 1) * PER_PAGE;
      c.style.display = show ? '' : 'none';
    });
  }

  document.getElementById('prevBtn').addEventListener('click', () => {
    page = (page - 1 + pages) % pages;
    render();
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    page = (page + 1) % pages;
    render();
  });

  render();
})();

/* ── Hamburger menu ── */
(function () {
  const nav = document.getElementById('nav');
  const btn = nav.querySelector('.nav-hamburger');
  if (!btn) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = nav.classList.toggle('nav--open');
    btn.setAttribute('aria-expanded', open);
  });

  nav.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('nav--open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) {
      nav.classList.remove('nav--open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ── Contact form ── */
const contactForm = document.getElementById('contactForm');
if (contactForm) contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  const orig = btn.textContent;
  btn.textContent = 'Sent ✓';
  btn.style.background = '#1e6b2e';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = '';
    btn.disabled = false;
    this.reset();
  }, 3000);
});


const comingSoonCards = document.querySelectorAll('.coming-soon');
const comingSoonModal = document.getElementById('comingSoonModal');
const comingSoonText = document.getElementById('comingSoonText');
const comingSoonClose = document.getElementById('comingSoonClose');

if (comingSoonCards.length && comingSoonModal && comingSoonText) {
  comingSoonCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const message =
        card.dataset.message ||
        'This project page is coming soon. In the meantime, feel free to explore the other projects.';
      comingSoonText.textContent = message;
      comingSoonModal.classList.add('is-open');
      comingSoonModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeComingSoonModal = () => {
    comingSoonModal.classList.remove('is-open');
    comingSoonModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (comingSoonClose) {
    comingSoonClose.addEventListener('click', closeComingSoonModal);
  }

  comingSoonModal.addEventListener('click', (e) => {
    if (e.target === comingSoonModal) {
      closeComingSoonModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && comingSoonModal.classList.contains('is-open')) {
      closeComingSoonModal();
    }
  });
}

document.querySelectorAll('.clickable-row').forEach(row => {
  row.addEventListener('click', () => {
    const href = row.dataset.href;
    if (href) window.open(href, '_blank');
  });
});