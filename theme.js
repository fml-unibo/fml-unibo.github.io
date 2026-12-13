/*
 * theme.js - the light/dark switch (button #theme), as in eHeliSizer and eMultiSizer.
 * The page sets the theme before the first paint (inline script in <head>); here the button
 * switches it and remembers the choice. Until the user picks one, the page follows the system.
 */
(function () {
  const root = document.documentElement, btn = document.getElementById('theme');
  if (!btn) return;
  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  function show() {
    const dark = root.dataset.theme === 'dark';
    btn.innerHTML = dark ? SUN : MOON;
    btn.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    btn.setAttribute('aria-label', btn.title);
  }
  function set(t, store) {
    root.dataset.theme = t;
    if (store) { try { localStorage.setItem('fml-theme', t); } catch (e) { /* file:// or private mode */ } }
    show();
  }
  show();
  btn.addEventListener('click', () => set(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
  const mq = window.matchMedia && matchMedia('(prefers-color-scheme: dark)');
  if (mq && mq.addEventListener) {
    mq.addEventListener('change', (e) => {
      let stored = null;
      try { stored = localStorage.getItem('fml-theme'); } catch (err) { /* nothing */ }
      if (!stored) set(e.matches ? 'dark' : 'light', false);
    });
  }
})();
