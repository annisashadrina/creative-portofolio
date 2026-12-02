(() => {
  const viewer = document.querySelector('.achievement-viewer');
  if (!viewer) return;
  const slides = [...viewer.querySelectorAll('.achievement-detail')];
  const previous = viewer.querySelector('.achievement-prev');
  const next = viewer.querySelector('.achievement-next');
  const counter = viewer.querySelector('.achievement-counter');
  const dots = [...viewer.querySelectorAll('.achievement-dots i')];
  if (!slides.length || !previous || !next) return;
  let index = 0;
  function show(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    if (counter) counter.textContent = `${String(index+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    dots.forEach((dot, i) => dot.classList.toggle('is-current', i === index));
  }
  previous.addEventListener('click', () => show(index-1));
  next.addEventListener('click', () => show(index+1));
  show(0);
})();
