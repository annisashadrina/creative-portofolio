(() => {
  const paragraph = document.querySelector('.about-story');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!paragraph || preference.matches) return;
  const sentences = [...paragraph.querySelectorAll('.about-sentence')];
  const words = sentences.map(sentence => {
    const parts = sentence.textContent.trim().split(/\s+/);
    sentence.textContent = '';
    return parts.map((text, i) => {
      const word = document.createElement('span');
      word.className = 'about-word';
      word.textContent = text;
      sentence.append(word);
      if (i < parts.length - 1) sentence.append(document.createTextNode(' '));
      return word;
    });
  });
  let frame = 0;
  const clamp = n => Math.max(0, Math.min(1, n));
  function update() {
    frame = 0;
    const rect = paragraph.getBoundingClientRect();
    // Distribute three sentences across the paragraph's passage through the viewport.
    const progress = clamp((innerHeight * .88 - rect.top) / (innerHeight * .70 + rect.height * .55));
    words.forEach((sentence, sentenceIndex) => {
      sentence.forEach((word, wordIndex) => {
        const wordFraction = sentence.length > 1 ? wordIndex / (sentence.length - 1) : 0;
        const start = sentenceIndex * .23 + wordFraction * .16;
        const phase = clamp((progress - start) / .18);
        const wave = Math.sin(phase * Math.PI) * 7;
        word.style.opacity = (.3 + .7 * phase).toFixed(3);
        word.style.transform = `translateY(${((1-phase)*14-wave).toFixed(2)}px)`;
      });
    });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  document.documentElement.classList.add('about-motion-ready');
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  preference.addEventListener?.('change', event => {
    if (event.matches) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.documentElement.classList.remove('about-motion-ready');
      words.flat().forEach(word => { word.style.removeProperty('opacity'); word.style.removeProperty('transform'); });
    }
  });
  update();
})();
