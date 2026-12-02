(() => {
  const rail = document.querySelector('.organization-rail');
  if (!rail || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const bubbles = [...rail.querySelectorAll('.organization-bubble')];
  bubbles.forEach((bubble, i) => bubble.style.setProperty('--bubble-delay', `${i * 170}ms`));
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { rail.classList.add('bubbles-visible'); observer.disconnect(); }
  }, {threshold:.12});
  rail.classList.add('bubbles-ready');
  observer.observe(rail);
})();
