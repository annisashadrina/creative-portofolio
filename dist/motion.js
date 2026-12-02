(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const groups = ['.intro-inner > *', '.education .section-heading', '.education-grid article', '.services-title > *', '.service-grid article', '.certifications > .section-kicker', '.certifications > h3', '.cert-list span', '.experience .section-heading', '.experience-list article', '.work .section-heading', '.project-cards article', '.achievements .section-heading', '.achievement-grid article', '.suroguide', '.gallery .section-heading', '.gallery-panel > *', '.contact > *', 'footer > *'];
  const items = document.querySelectorAll(groups.join(','));
  if (reduced.matches || !('IntersectionObserver' in window)) return;
  const root = document.documentElement;
  root.classList.add('motion-ready');
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  items.forEach(item => {
    item.classList.add('reveal');
    const siblings = [...item.parentElement.children].filter(child => child.matches(groups.join(',')));
    item.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(item), 4) * 90}ms`);
    observer.observe(item);
  });

  const projects = document.querySelector('#projects');
  const track = projects.querySelector('.project-cards');
  const cards = track ? [...track.children] : [];
  const hero = document.querySelector('.hero');
  const about = document.querySelector('.intro');
  const stage = document.querySelector('.skills-stage');
  let frame = 0;
  const clamp = n => Math.min(1, Math.max(0, n));
  const progress = (el, span) => clamp(-el.getBoundingClientRect().top / Math.max(1, span));
  function update() {
    frame = 0;
    const wide = window.matchMedia('(min-width: 701px)').matches;
    const hp = clamp(-hero.getBoundingClientRect().top / innerHeight);
    hero.style.setProperty('--hero-scroll', hp.toFixed(4));
    const ar = about.getBoundingClientRect();
    about.style.setProperty('--about-shift', `${Math.round((clamp((innerHeight-ar.top)/(innerHeight+ar.height))-.5)*70)}px`);
    if (wide && track && cards.length) {
      const p = progress(projects, projects.offsetHeight - innerHeight);
      // offsetLeft/offsetWidth stay stable while transforms are applied.
      const last = cards[cards.length - 1];
      const distance = Math.max(0, last.offsetLeft + last.offsetWidth - track.clientWidth + track.clientWidth * .08);
      track.style.setProperty('--track-x', `${-distance * p}px`);

    } else if (track) {
      track.style.removeProperty('--track-x');
    }
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  reduced.addEventListener?.('change', e => { if (e.matches) { root.classList.remove('motion-ready'); items.forEach(item => item.classList.add('is-visible')); observer.disconnect(); window.removeEventListener('scroll',schedule); window.removeEventListener('resize',schedule); track?.style.removeProperty('--track-x'); } });
  update();
})();
