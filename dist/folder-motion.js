(() => {
  const viewport = document.querySelector('.folder-viewport');
  const button = document.querySelector('.folder-pause');
  if (!viewport || !button) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;
  let focused = false;
  let active = false;
  let direction = 1;
  let last = 0;
  let position = 0;
  button.setAttribute('aria-pressed', String(paused));
  button.textContent = paused ? 'Putar gerakan' : 'Jeda gerakan';
  const observer = new IntersectionObserver(entries => { active = entries[0].isIntersecting; last = 0; }, {threshold:.1});
  observer.observe(viewport);
  button.addEventListener('click', () => {
    paused = !paused;
    button.setAttribute('aria-pressed', String(paused));
    button.textContent = paused ? 'Putar gerakan' : 'Jeda gerakan';
    last = 0;
  });
  viewport.addEventListener('focusin', () => { focused = true; });
  viewport.addEventListener('focusout', e => { if (!viewport.contains(e.relatedTarget)) { focused = false; last = 0; } });
  viewport.addEventListener('scroll', () => { if (focused || paused) position = viewport.scrollLeft; }, {passive:true});
  preference.addEventListener?.('change', e => { if (e.matches) { paused = true; button.setAttribute('aria-pressed','true'); button.textContent='Putar gerakan'; } });
  function tick(now) {
    if (active && !paused && !focused) {
      const max = viewport.scrollWidth - viewport.clientWidth;
      if (last && max > 0) {
        position = Math.max(0, Math.min(max, position + direction * Math.min(now-last, 50) * .085));
        if (position >= max || position <= 0) direction *= -1;
        viewport.scrollLeft = position;
      }
      last = now;
    } else { last = 0; }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
