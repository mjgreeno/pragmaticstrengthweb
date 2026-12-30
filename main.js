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

// ── Section nav on the coach pages: mark the section in view ──
const subnav = document.querySelector('.subnav ul');
if (subnav) {
  const items = [...subnav.querySelectorAll('a')].map(link => ({ link, section: document.querySelector(link.hash) }));
  let current;

  const markCurrent = () => {
    const line = innerHeight * 0.4;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const next = atEnd ? items.at(-1) : items.findLast(i => i.section.getBoundingClientRect().top <= line);
    if (next === current) return;
    current?.link.removeAttribute('aria-current');
    current = next;
    if (!current) return;
    current.link.setAttribute('aria-current', 'true');
    const { offsetLeft, offsetWidth } = current.link;
    subnav.scrollTo({ left: offsetLeft - (subnav.clientWidth - offsetWidth) / 2 }); // keep it visible on phones
  };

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
