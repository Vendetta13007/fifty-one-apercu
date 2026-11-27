// Visionneuse de la galerie : ouvre la photo cliquée en plein écran dans un <dialog>.
// Navigation : flèches à l'écran, touches ← → du clavier, balayage au doigt ; Échap ou ✕ pour fermer.
(() => {
  document.querySelectorAll('[data-gallery]').forEach((root) => {
    const links = [...root.querySelectorAll('a[data-index]')];
    const dialog = root.querySelector('dialog');
    if (!dialog || !links.length || typeof dialog.showModal !== 'function') return;

    const img = dialog.querySelector('img');
    const caption = dialog.querySelector('.caption');
    const count = dialog.querySelector('.count');
    let current = 0;
    let opener = null;

    const show = (i) => {
      current = (i + links.length) % links.length;
      const link = links[current];
      img.src = link.dataset.full;
      img.alt = link.dataset.alt;
      caption.textContent = link.dataset.alt;
      count.textContent = `${current + 1} / ${links.length}`;
    };

    links.forEach((link, i) => link.addEventListener('click', (e) => {
      e.preventDefault();
      opener = link;
      show(i);
      dialog.showModal();
    }));

    dialog.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
    dialog.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    // Clic sur le fond sombre (hors photo et boutons) : fermeture
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });
    // Retour du focus sur la vignette d'origine à la fermeture
    dialog.addEventListener('close', () => { if (opener) opener.focus(); });

    // Balayage tactile
    let startX = null;
    dialog.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });
  });
})();
