// ── Mobile menu ──
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');

function setMenu(open) {
  links.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}

toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

// ── Floating section nav on the coach pages ──
const subnav = document.querySelector('.subnav');
if (subnav) {
  const subToggle = subnav.querySelector('.subnav-toggle');
  const items = [...subnav.querySelectorAll('a')].map(link => ({ link, section: document.querySelector(link.hash) }));
  let current;

  const setSubnav = open => {
    subnav.classList.toggle('open', open);
    subToggle.setAttribute('aria-expanded', String(open));
  };

  // Mark the section in view, and name it on the small-screen button.
  const markCurrent = () => {
    const line = innerHeight * 0.4;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const next = atEnd ? items.at(-1) : items.findLast(i => i.section.getBoundingClientRect().top <= line);
    if (next === current) return;
    current?.link.removeAttribute('aria-current');
    current = next;
    current?.link.setAttribute('aria-current', 'true');
    subToggle.textContent = current ? current.link.textContent : 'On this page';
  };

  subToggle.addEventListener('click', () => setSubnav(!subnav.classList.contains('open')));
  document.addEventListener('click', e => { if (!e.target.closest('.subnav-toggle')) setSubnav(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && subnav.classList.contains('open')) { setSubnav(false); subToggle.focus(); }
  });
  addEventListener('scroll', markCurrent, { passive: true });
  addEventListener('resize', markCurrent);
  markCurrent();
}

// ── Scroll fade-in ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
