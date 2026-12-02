(() => {
  const decks = [...document.querySelectorAll('.certificate-deck')];
  if (!decks.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  decks.forEach((deck, deckIndex) => {
    const slides = [...deck.querySelectorAll('.certificate-slide')];
    if (!slides.length) return;
    let index = 0, timer = null, delay = null, visible = false;
    function show(next) {
      const old = slides[index];
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.classList.remove('is-active', 'is-exiting'); slide.setAttribute('aria-hidden', String(i !== index)); });
      if (!reduce.matches && old !== slides[index]) {
        old.classList.add('is-exiting');
        setTimeout(() => old.classList.remove('is-exiting'), 400);
      }
      slides[index].classList.add('is-active');
    }
    function restart() {
      clearInterval(timer); clearTimeout(delay); timer = null; delay = null;
      if (!reduce.matches && visible) {
        delay = setTimeout(() => { show(index + 1); timer = setInterval(() => show(index + 1), 1000); }, 1000 + deckIndex * 120);
      }
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(entries => { visible = entries[0].isIntersecting; restart(); }, {threshold:.1}).observe(deck);
    else { visible = true; restart(); }
    reduce.addEventListener?.('change', restart);
    show(0);
  });
})();
