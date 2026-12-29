const viewer = document.querySelector('#viewer');

if (viewer && typeof viewer.showModal === 'function') {
  const picture = viewer.querySelector('img');
  const caption = viewer.querySelector('#frame-caption');

  document.querySelectorAll('a[data-frame]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      picture.src = link.href;
      caption.textContent = link.querySelector('img').alt;
      viewer.showModal();
    });
  });
}
