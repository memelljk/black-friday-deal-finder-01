// HTML for each page, built from the deal data. Every value is escaped before it goes into the page.
// Cards show the product, store, sale price, usual price, percent off, the honest signal and a link to the store;
// the detail page adds the check time, the source, the evidence behind the signal and any other store selling
// the same product.

import { percentOff, saved, uniqueValues } from './filters.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

const SIGNAL_LABEL = { 'new low': 'New low', 'strong price': 'Strong price', 'routine sale': 'Routine sale', inflated: 'Inflated' };

export function signalBadge(d) {
  const cls = d.signal.replace(/ /g, '-');
  return `<span class="signal signal-${cls}">${escape(SIGNAL_LABEL[d.signal] || d.signal)}</span>`;
}

function card(d) {
  return `<li class="card">
  <a class="card-title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <span class="card-store">${escape(d.store)} · ${escape(d.category)}</span>
  <span class="card-price">${usd(d.price)} <s>${usd(d.was)}</s></span>
  <span class="card-off">${percentOff(d)}% off · save ${usd(saved(d))}</span>
  ${signalBadge(d)}
  <a class="card-buy" href="${escape(d.url)}" target="_blank" rel="noopener">Buy at ${escape(d.store)} ↗</a>
</li>`;
}

export function rows(shown) {
  if (shown.length === 0) return '<li class="empty">No deal matches. Try a different search or clear a filter.</li>';
  return shown.map(card).join('');
}

export function list(deals, f, shown) {
  const categories = uniqueValues(deals, 'category');
  const stores = uniqueValues(deals, 'store');
  const big = deals.filter((d) => percentOff(d) >= 50).length;
  const option = (value, current, label) => `<option value="${escape(value)}"${value === current ? ' selected' : ''}>${escape(label)}</option>`;
  const minButton = (value, label) =>
    `<button type="button" class="min-btn${f.minOff === value ? ' active' : ''}" data-min="${value}" aria-pressed="${f.minOff === value}">${label}</button>`;
  return `<h1>Friday Finds</h1>
<p class="lede">Black Friday deals checked by hand on 27 November 2026 — real prices from real stores, with the
honest read on each one. Prices move fast; check the store page before you buy.</p>
<p class="stats">${deals.length} deals · ${stores.length} stores · ${big} at 50% off or more · checked 27 Nov 2026, UTC</p>
<form class="controls" id="controls">
  <label>Search <input type="search" id="q" value="${escape(f.q)}" placeholder="AirPods, Dyson, TV…"></label>
  <label>Category <select id="cat">${option('All', f.category, 'All categories')}${categories.map((c) => option(c, f.category, c)).join('')}</select></label>
  <label>Store <select id="store">${option('All', f.store, 'All stores')}${stores.map((s) => option(s, f.store, s)).join('')}</select></label>
  <fieldset class="min-off"><legend>Minimum discount</legend>
    ${minButton(0, 'Any')}${minButton(20, '20%+')}${minButton(40, '40%+')}${minButton(50, '50%+')}
  </fieldset>
  <label>Sort <select id="sort">
    ${option('best', f.sort, 'Best deal first')}${option('percent', f.sort, 'Highest % off')}${option('savings', f.sort, 'Biggest $ saving')}${option('price', f.sort, 'Lowest price')}
  </select></label>
</form>
<p class="count" id="count">${shown.length} of ${deals.length} deals</p>
<ul class="deals" id="deals">${rows(shown)}</ul>`;
}

export function deal(d) {
  const also =
    d.alsoAt && d.alsoAt.length
      ? `<h2>Also at</h2>
<p>The same product at another store we checked — compare shipping and the seller before you pick one.</p>
<table class="also"><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>
${d.alsoAt.map((a) => `<tr><td>${escape(a.store)}</td><td>${usd(a.price)}</td><td><a href="${escape(a.url)}" target="_blank" rel="noopener">See at ${escape(a.store)} ↗</a></td></tr>`).join('')}
</tbody></table>`
      : '';
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p>${signalBadge(d)} <span class="card-store">${escape(d.store)} · ${escape(d.category)}</span></p>
<p class="big-price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="big-off">${percentOff(d)}% off — save ${usd(saved(d))}</span></p>
<p class="evidence">${escape(d.signalEvidence)}</p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Price</dt><dd>${usd(d.price)}, usually ${usd(d.was)} (${percentOff(d)}% off)</dd>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">Buy at ${escape(d.store)} ↗</a></p>
${also}`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
