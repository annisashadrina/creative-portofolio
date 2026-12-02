(() => {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionPreference.matches || !('IntersectionObserver' in window)) return;

  const headings = document.querySelectorAll('main h1, main h2, main h3');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({target, isIntersecting}) => {
      if (isIntersecting) {
        target.classList.add('title-in-view');
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

  headings.forEach((heading) => {
    // Preserve the original text and inline styles; expose a single label to screen readers.
    const text = heading.textContent.trim().replace(/\s+/g, ' ');
    if (!text) return;
    heading.setAttribute('aria-label', text);
    let index = 0;
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) { if (!walker.currentNode.parentElement.closest('.hero-script, .project-script, .project-heading-script')) nodes.push(walker.currentNode); }
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      node.nodeValue.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { fragment.append(document.createTextNode(part)); return; }
        const word = document.createElement('span');
        word.className = 'motion-word';
        word.setAttribute('aria-hidden', 'true');
        const characters = Array.from(part).reduce((result, character) => {
          if ((character === '\uFE0E' || character === '\uFE0F') && result.length) result[result.length - 1] += character;
          else result.push(character);
          return result;
        }, []);
        characters.forEach(character => {
          const letter = document.createElement('span');
          letter.className = 'motion-letter';
          letter.style.setProperty('--letter-delay', `${Math.min(index++, 18) * 26}ms`);
          letter.textContent = character;
          word.append(letter);
        });
        fragment.append(word);
      });
      node.replaceWith(fragment);
    });
    heading.classList.add('motion-heading');
    observer.observe(heading);
  });

  motionPreference.addEventListener?.('change', event => {
    if (event.matches) {
      headings.forEach(heading => heading.classList.add('title-in-view'));
      observer.disconnect();
    }
  });
})();
