// Photo viewer: click, Enter or Space on any gallery photo opens it large.
(() => {
  const viewer = document.querySelector('.viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const big = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  let set = [], index = 0, opener = null;

  const show = (i) => {
    index = (i + set.length) % set.length;
    big.src = set[index].currentSrc || set[index].src;
    big.alt = set[index].alt;
    caption.textContent = set[index].alt;
    const many = set.length > 1;
    viewer.querySelector('.v-prev').hidden = !many;
    viewer.querySelector('.v-next').hidden = !many;
  };

  document.querySelectorAll('.mosaic').forEach((mosaic) => {
    const photos = [...mosaic.querySelectorAll('img')];
    photos.forEach((img, i) => {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'View larger: ' + img.alt);
      const open = () => { set = photos; opener = img; show(i); viewer.showModal(); };
      img.addEventListener('click', open);
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  });

  viewer.querySelector('.v-prev').addEventListener('click', () => show(index - 1));
  viewer.querySelector('.v-next').addEventListener('click', () => show(index + 1));
  viewer.querySelector('.v-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  viewer.addEventListener('close', () => { if (opener) opener.focus(); });

  let startX = null;
  viewer.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
