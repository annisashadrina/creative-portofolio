(() => {
  const stories = [...document.querySelectorAll('.print-story')];
  if (!stories.length) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const collections = [
    ['assets/other-east-side.webp'],
    ['assets/other-ukki.webp','assets/materi/foto-089.webp','assets/materi/foto-091.webp','assets/materi/foto-092.webp','assets/materi/foto-093.webp'],
    ['assets/other-relawanns.webp'],
    ['assets/materi/foto-004.webp'],
    ['assets/materi/foto-001.webp']
  ];
  stories.forEach((story, i) => {
    const photos = collections[i];
    const images = [story.querySelector('.print-side-left img'), story.querySelector('.printed-photo img'), story.querySelector('.print-side-right img')];
    if (!photos || images.some(image => !image)) return;
    story.classList.toggle('single-print', photos.length <= 2);
    let index = 0, timer = null, visible = false;
    function render(animate = false) { images.forEach((image, slot) => { image.src = photos[(index + slot) % photos.length]; if (animate && image.animate) image.animate([{opacity:0.35, transform:'scale(1.04)'},{opacity:1, transform:'scale(1)'}], {duration:350, easing:'ease-out'}); }); }
    function restart() { clearInterval(timer); timer = null; if (!preference.matches && visible && photos.length > 1) timer = setInterval(() => { index = (index + 1) % photos.length; render(true); }, 1000); }
    render();
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        if (visible) story.classList.add('is-printed');
        restart();
      }, {threshold:.12, rootMargin:'0px 0px -35px 0px'});
      if (!preference.matches) story.classList.add('print-ready');
      observer.observe(story);
    } else { visible = true; story.classList.add('is-printed'); restart(); }
    preference.addEventListener?.('change', e => { if (e.matches) { story.classList.remove('print-ready'); story.classList.add('is-printed'); } restart(); });
  });
})();
