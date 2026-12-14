(() => {
  const root = document.documentElement;

  /* ---- Light / dark theme toggle (remembers the choice) ---- */
  const toggle = document.getElementById('theme-toggle');

  const syncToggle = () => {
    const isDark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  };

  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
    syncToggle();
  });
  syncToggle();

  /* ---- Highlight the nav link for the section in view ---- */
  const links = [...document.querySelectorAll('.nav__link')];
  const targets = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setCurrent = id => {
    links.forEach(link => {
      link.toggleAttribute('aria-current', link.getAttribute('href') === '#' + id);
      if (link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'true');
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setCurrent(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(section => observer.observe(section));
  }

  /* ---- Show a labelled yellow block if a photo file is missing ---- */
  document.querySelectorAll('.media img').forEach(img => {
    const markMissing = () => img.closest('.media').classList.add('is-missing');
    img.addEventListener('error', markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing();
  });
})();
