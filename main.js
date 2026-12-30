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

// ── Coach dropdowns ──
// They open on hover (CSS); the arrow button covers touch, keyboard and phones.
const dropdowns = [...document.querySelectorAll('.has-sub')];

function setDropdown(item, open) {
  item.classList.toggle('open', open);
  item.querySelector('.sub-toggle').setAttribute('aria-expanded', String(open));
}

dropdowns.forEach(item => {
  item.querySelector('.sub-toggle').addEventListener('click', () => {
    const open = !item.classList.contains('open');
    dropdowns.forEach(other => setDropdown(other, other === item && open));
  });
  // Picking a section closes the dropdown even though the mouse is still over it.
  item.querySelector('.submenu').addEventListener('click', () => {
    setDropdown(item, false);
    item.classList.add('dismissed');
  });
  item.addEventListener('mouseleave', () => item.classList.remove('dismissed'));
});
document.addEventListener('click', e => {
  if (!e.target.closest('.has-sub')) dropdowns.forEach(item => setDropdown(item, false));
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  dropdowns.forEach(item => {
    if (item.classList.contains('open') && item.contains(document.activeElement)) item.querySelector('.sub-toggle').focus();
    setDropdown(item, false);
    if (item.matches(':hover')) item.classList.add('dismissed');
  });
});

// ── Back to top (appears after one screen of scrolling) ──
const toTop = document.querySelector('.to-top');
if (toTop) {
  const showToTop = () => toTop.classList.toggle('visible', scrollY > innerHeight * 0.8);
  addEventListener('scroll', showToTop, { passive: true });
  showToTop();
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
