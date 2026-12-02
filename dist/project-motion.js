(() => {
  const viewport = document.querySelector('.project-showcase-viewport');
  const button = document.querySelector('.project-autoplay-toggle');
  const progress = document.querySelector('.project-showcase-progress span');
  if (!viewport) return;
  const slides = [...viewport.querySelectorAll('.project-showcase')];
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches, inside = false, hovered = false, index = 0, timer = null;
  document.documentElement.classList.add('project-carousel-ready');
  function setButton() { if (!button) return; button.hidden = preference.matches; button.textContent = paused ? 'Putar gerakan' : 'Jeda gerakan'; button.setAttribute('aria-pressed', String(paused)); }
  function go(next) {
    index = (next + slides.length) % slides.length;
    viewport.scrollTo({left: slides[index].offsetLeft - slides[0].offsetLeft, behavior: preference.matches ? 'auto' : 'smooth'});
    if (progress) progress.style.width = `${((index + 1) / slides.length) * 100}%`;
  }
  function restart() { clearInterval(timer); timer = null; if (inside && !paused && !hovered && !preference.matches) timer = setInterval(() => go(index+1), 5500); }
  button?.addEventListener('click', () => { paused = !paused; setButton(); restart(); });
  viewport.addEventListener('pointerenter', () => { hovered = true; restart(); });
  viewport.addEventListener('pointerleave', () => { hovered = false; restart(); });
  viewport.addEventListener('focusin', () => { hovered = true; restart(); });
  viewport.addEventListener('focusout', e => { if (!viewport.contains(e.relatedTarget)) { hovered = false; restart(); } });
  viewport.addEventListener('scroll', () => { if (hovered || paused) { const x = viewport.scrollLeft; let best = Infinity; slides.forEach((slide, i) => { const d = Math.abs(slide.offsetLeft - slides[0].offsetLeft - x); if (d < best) { best = d; index = i; } }); if (progress) progress.style.width = `${((index+1)/slides.length)*100}%`; } }, {passive:true});
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => { inside=entries[0].isIntersecting; restart(); }, {threshold:.15}).observe(viewport); else { inside=true; restart(); }
  preference.addEventListener?.('change', e => { if (e.matches) { paused=true; setButton(); } restart(); });
  window.addEventListener('resize', () => go(index));
  setButton(); if (progress) progress.style.width = `${100/slides.length}%`;
})();
