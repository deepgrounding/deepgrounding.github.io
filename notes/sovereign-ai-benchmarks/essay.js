// Without scripting, the case still exposes the source evidence and each score.
const example = document.querySelector('.case');
const evidence = example.querySelector('.evidence');
evidence.hidden = true;
example.addEventListener('toggle', (event) => {
  if (event.target.open) evidence.hidden = false;
}, true);

// Read the published numbers directly from the article. Work in hundredths
// until the final division so the tie at 25% is displayed consistently.
const mix = document.querySelector('.mix');
const weight = document.querySelector('#weight');
const rows = document.querySelector('#portugal-scores tbody').rows;
function weighted(row, share) {
  const direct = Math.round(Number(row.cells[1].textContent) * 100);
  const verbose = Math.round(Number(row.cells[2].textContent) * 100);
  return ((direct * share + verbose * (100 - share)) / 10000).toFixed(4);
}
function showMix() {
  const share = weight.valueAsNumber;
  document.querySelector('#mix-share').value = share + '%';
  weight.setAttribute('aria-valuetext', share + '% direct, ' + (100 - share) + '% verbose');
  document.querySelector('#local-score').textContent = weighted(rows[0], share);
  document.querySelector('#portal-score').textContent = weighted(rows[1], share);
}
showMix();
weight.addEventListener('input', showMix);
mix.hidden = false;

const diagram = document.querySelector('#diagram');
if (typeof diagram.showModal === 'function') {
  const image = diagram.querySelector('img');
  document.querySelectorAll('.zoom').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      diagram.showModal();
      image.parentElement.scrollTo(0, 0);
    });
  });
  diagram.addEventListener('click', event => {
    if (event.target === diagram) diagram.close();
  });
}
