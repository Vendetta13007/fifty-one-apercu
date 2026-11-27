// Diaporama du hero : change de photo à intervalle régulier.
// Ne tourne pas si le visiteur préfère moins d'animations, se met en pause hors écran
// ou onglet caché, et propose un bouton pause.
(() => {
  const root = document.querySelector('[data-slideshow]');
  if (!root) return;
  const slides = [...root.querySelectorAll('.slide')];
  const button = root.querySelector('.toggle');
  if (slides.length < 2 || !button) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const interval = Number(root.dataset.interval) || 4000;
  let index = 0;
  let timer = null;
  let userPaused = false;
  let visible = true;

  // Précharge la photo suivante, et n'enchaîne que sur une photo déjà chargée :
  // le fondu ne tombe jamais sur un écran vide, même sur une connexion lente.
  const img = (i) => slides[i].querySelector('img');
  const decoded = new Set([0]);
  const warm = (i) => {
    const el = img(i);
    if (!el || decoded.has(i)) return;
    el.loading = 'eager';
    el.decode().then(() => decoded.add(i)).catch(() => { /* image indisponible : on la sautera */ });
  };
  const ready = (i) => decoded.has(i);

  const next = () => {
    const target = (index + 1) % slides.length;
    if (!ready(target)) { warm(target); return; } // pas encore prête : on retente au prochain battement
    slides[index].classList.remove('is-active');
    index = target;
    slides[index].classList.add('is-active');
    warm((index + 1) % slides.length);
  };

  const start = () => { if (!timer && !userPaused && visible && !document.hidden) timer = setInterval(next, interval); };
  const stop = () => { clearInterval(timer); timer = null; };

  const sync = () => {
    const playing = !userPaused;
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', playing ? button.dataset.labelPause : button.dataset.labelPlay);
  };

  button.hidden = false;
  button.addEventListener('click', () => {
    userPaused = !userPaused;
    userPaused ? stop() : start();
    sync();
  });

  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible ? start() : stop();
  }, { threshold: 0.2 }).observe(root);

  warm(1);
  sync();
  start();
})();
