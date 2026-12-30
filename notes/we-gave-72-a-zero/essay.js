// Research Essay 02. Progressive enhancement only.
//
// The four interactive modules are complete without this file. Choices are revealed by CSS
// sibling selectors, the 52 records are native disclosures, and every control is a radio, a
// summary or a reset button. What follows adds the small conveniences that need scripting,
// and every lookup is guarded so the file stays silent on a page without that markup.
//
// Covered here: the choice modules, the paired audit, and the
// related keyboard navigation. The page shell handles navigation and figures.
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal = (element) => element.scrollIntoView({block: 'nearest', behavior: calm ? 'auto' : 'smooth'});

  // No module ever submits anything. Nothing leaves the page.
  document.querySelectorAll('form.dg72').forEach((form) => {
    form.addEventListener('submit', (event) => event.preventDefault());
    const reset = form.querySelector('.dg72-reset');
    if (!reset) return;
    reset.addEventListener('click', () => {
      // Native reset clears the radios. Put the reader back at the first option.
      if (form.classList.contains('dg72-cases')) {
        form.querySelectorAll('details[open]').forEach(tile => tile.open = false);
      }
      const first = form.querySelector('.dg72-pick[checked]') || form.querySelector('.dg72-pick');
      requestAnimationFrame(() => {
        if (!first) return;
        first.focus({preventScroll: true});
        reveal(form.querySelector('.dg72-opts') || form);
      });
    });
  });

  // Keep the chosen answer in view on a short screen, without taking over the scroll.
  document.querySelectorAll('.dg72-quiz').forEach((quiz) => {
    const answers = quiz.querySelector('.dg72-answers');
    if (!answers) return;
    quiz.addEventListener('change', (event) => {
      if (!event.target.matches('.dg72-pick')) return;
      const shown = [...answers.children].find((panel) => panel.offsetParent !== null);
      if (shown) reveal(shown);
    });
  });

  const audit = document.querySelector('.dg72-cases');
  if (audit) {
    const tiles = [...audit.querySelectorAll('.dg72-tile')];
    // One record open at a time, for browsers that do not group details by name yet.
    tiles.forEach((tile) => tile.addEventListener('toggle', () => {
      if (!tile.open) return;
      tiles.forEach((other) => { if (other !== tile) other.open = false; });
    }));
    // The cases named in the essay open their record instead of only scrolling to it.
    audit.querySelectorAll('.dg72-jump').forEach((link) => {
      link.addEventListener('click', (event) => {
        const tile = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (!tile) return;
        event.preventDefault();
        tile.open = true;
        const summary = tile.querySelector('summary');
        if (summary) summary.focus({preventScroll: true});
        reveal(tile);
      });
    });
  }
})();
