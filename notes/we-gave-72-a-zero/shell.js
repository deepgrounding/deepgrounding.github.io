// Shell behaviour for Research Essay 02: contents highlighting, figure enlargement and the
// figure 4 column filter. The graded interactions are self-contained under .dg72 and are not
// touched here. Everything below is an enhancement; the page is complete without scripting.

// Contents. Mark the section the reader is in, and start collapsed on narrow screens.
const menu = document.querySelector('.contents');
if (menu) {
  if (matchMedia('(max-width: 900px)').matches) menu.open = false;
  const links = [...menu.querySelectorAll('a')].filter(link => document.getElementById(link.hash.slice(1)));
  const targets = links.map(link => document.getElementById(link.hash.slice(1)));
  const highlight = () => {
    const index = targets.findLastIndex(item => item.getBoundingClientRect().top <= 130);
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', highlight, {passive: true});
  highlight();
}

// Figure 4. Without scripting both repair columns are printed; the radios only narrow the view.
const table = document.querySelector('#decide-table');
const controls = document.querySelector('.decide-controls');
if (table && controls) {
  controls.hidden = false;
  controls.addEventListener('change', event => {
    if (event.target.name !== 'decide-mode') return;
    if (event.target.value === 'both') table.removeAttribute('data-mode');
    else table.setAttribute('data-mode', event.target.value);
  });
}

// Figures open in a dialog at full width. Modified clicks still follow the link to the SVG.
const viewer = document.querySelector('#diagram');
if (viewer && typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  document.querySelectorAll('figure.diagram .zoom').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.alt = link.querySelector('img').alt;
      image.src = link.getAttribute('href');
      viewer.showModal();
      image.parentElement.scrollTo(0, 0);
    });
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
