(() => {
  const root = document.documentElement;
  const theme = document.querySelector('#theme');
  const setTheme = value => {
    root.dataset.theme = value;
    theme.textContent = value === 'dark' ? '☀' : '☾';
    theme.setAttribute('aria-label', value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]').content = value === 'dark' ? '#0c171b' : '#f6f5ee';
  };
  try { setTheme(localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'); } catch { setTheme('dark'); }
  theme.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch {}
  });
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#navigation');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); };
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', e => { if(e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.project')];
  const counter = document.querySelector('#result-count');
  function filter(category) {
    filters.forEach(b => { const active = b.dataset.filter === category; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
    let count = 0;
    cards.forEach(card => { const show = category === 'all' || card.dataset.category.split(' ').includes(category); card.hidden = !show; if(show) count++; });
    counter.textContent = count + (count === 1 ? ' project' : ' projects');
  }
  filters.forEach(b => b.addEventListener('click', () => filter(b.dataset.filter)));
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
    const card = cards.find(c => c.id && '#' + c.id === a.getAttribute('href'));
    if(card && card.hidden) filter('all');
  }));
  const dialog = document.querySelector('#certificate-dialog');
  const image = document.querySelector('#certificate-image');
  if(typeof dialog.showModal === 'function') {
    document.querySelectorAll('.cert').forEach(a => a.addEventListener('click', e => {
      if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      image.src = a.href;
      image.alt = a.querySelector('img').alt;
      document.querySelector('#certificate-title').textContent = image.alt;
      dialog.showModal();
    }));
    document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
  }
  const links = [...nav.querySelectorAll('a')];
  const targets = links.map(a => document.querySelector(a.getAttribute('href')));
  const progress = document.querySelector('.scroll-progress');
  let pending = false;
  function updateScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
    let active = -1;
    targets.forEach((s, i) => { if(s.getBoundingClientRect().top < 150) active = i; });
    links.forEach((a,i) => i === active ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
    pending = false;
  }
  addEventListener('scroll', () => { if(!pending) { pending = true; requestAnimationFrame(updateScroll); } }, {passive:true});
  addEventListener('resize', updateScroll);
  updateScroll();
})();
