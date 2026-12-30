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

// ── Roster (data in roster-data.js) ──
const COLUMNS = { weightClass: 'Class', squat: 'Squat', bench: 'Bench', deadlift: 'Deadlift', total: 'Total', dots: 'DOTS' };

function drawRoster(key) {
  const sorted = [...window.ROSTER].sort((a, b) => (parseFloat(b[key]) || 0) - (parseFloat(a[key]) || 0));
  document.querySelectorAll('[data-roster]').forEach(table => {
    const rows = sorted.slice(0, Number(table.dataset.limit) || sorted.length).map(lifter => {
      const tr = document.createElement('tr');
      const name = document.createElement('th');
      name.scope = 'row';
      name.textContent = lifter.name;
      tr.append(name, ...Object.entries(COLUMNS).map(([col, label]) => {
        const td = document.createElement('td');
        td.textContent = lifter[col];
        td.dataset.l = label; // shown beside the value on phones
        td.classList.toggle('ranked', col === key);
        return td;
      }));
      return tr;
    });
    table.tBodies[0].replaceChildren(...rows);
  });
}

const rankBy = document.querySelector('[data-rank]');
if (rankBy) {
  const options = [['dots', 'DOTS'], ['total', 'Total'], ['squat', 'Squat'], ['bench', 'Bench'], ['deadlift', 'Deadlift']];
  options.forEach(([key, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-pressed', String(key === 'dots'));
    button.addEventListener('click', () => {
      rankBy.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      drawRoster(key);
    });
    rankBy.append(button);
  });
}
drawRoster('dots');

// No roster yet: point to BarPath instead of showing an empty table.
if (!window.ROSTER.length) {
  document.querySelectorAll('.table-wrap:has([data-roster]), [data-rank]').forEach(el => { el.hidden = true; });
  document.querySelectorAll('[data-roster-intro], #roster .section-desc').forEach(el => {
    el.textContent = 'See our lifters and their competition history on BarPath.';
  });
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
