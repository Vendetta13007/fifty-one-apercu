// Vidéo du hero : lecture automatique sauf si le visiteur préfère moins d'animations,
// bouton lecture/pause, et pause quand la vidéo sort de l'écran (économie de batterie et de données).
(() => {
  const root = document.querySelector('[data-hero-video]');
  if (!root) return;
  const video = root.querySelector('video');
  const button = root.querySelector('.video-toggle');
  if (!video || !button) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  let userPaused = reduceMotion || saveData;

  const sync = () => {
    const playing = !video.paused;
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', playing ? button.dataset.labelPause : button.dataset.labelPlay);
  };

  const tryPlay = () => video.play().catch(() => { /* lecture bloquée : l'affiche reste visible */ }).finally(sync);

  button.addEventListener('click', () => {
    if (video.paused) { userPaused = false; tryPlay(); }
    else { userPaused = true; video.pause(); sync(); }
  });

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !userPaused) tryPlay();
    else if (!entry.isIntersecting) { video.pause(); sync(); }
  }, { threshold: 0.25 }).observe(video);

  sync();
})();
