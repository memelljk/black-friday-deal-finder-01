// Friday Finds: a deal board on hash routes. The deals live in data.js, so the site needs no network to show
// them; each deal links out to its store.
//
//   #/            the list, with search, category / store filters, a minimum-discount picker and sorting
//   #/?q=…&cat=…&store=…&min=…&sort=…   the same list, pre-filtered (shareable, and how screenshots are taken)
//   #/deal/<id>   one deal, with its check time, source, signal evidence and any other store selling it
//
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot script knows
// when to capture.

import { deals } from './data.js';
import { applyFilters, filterFromHash, filterToQuery } from './filters.js';
import { deal, list, missing, rows } from './views.js';

const app = document.getElementById('app');
let filter = { q: '', category: 'All', store: 'All', minOff: 0, sort: 'best' };

function renderList() {
  const shown = applyFilters(deals, filter);
  app.innerHTML = list(deals, filter, shown);
  const form = app.querySelector('#controls');
  const rerender = () => {
    const next = applyFilters(deals, filter);
    const listEl = app.querySelector('#deals');
    const countEl = app.querySelector('#count');
    if (listEl) listEl.innerHTML = rows(next);
    if (countEl) countEl.textContent = `${next.length} of ${deals.length} deals`;
    history.replaceState(null, '', filterToQuery(filter));
  };
  form.addEventListener('input', (event) => {
    if (event.target.id === 'q') filter.q = event.target.value;
    if (event.target.id === 'cat') filter.category = event.target.value;
    if (event.target.id === 'store') filter.store = event.target.value;
    if (event.target.id === 'sort') filter.sort = event.target.value;
    rerender();
  });
  form.addEventListener('click', (event) => {
    const button = event.target.closest('[data-min]');
    if (!button) return;
    filter.minOff = Number(button.dataset.min);
    form.querySelectorAll('[data-min]').forEach((b) => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    rerender();
  });
  form.addEventListener('submit', (event) => event.preventDefault());
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Friday Finds`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    filter = filterFromHash(location.hash);
    document.title = 'Friday Finds — Black Friday deals, checked 27 Nov 2026';
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
