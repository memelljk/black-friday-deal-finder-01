// Filtering and sorting for the deal board. Pure functions over the deals array, so the list page and the
// screenshot-friendly hash presets share exactly the same behaviour. A filter is { q, category, store, minOff,
// sort }: q matches title, store or category; minOff is a minimum percent off (0 = any); sort picks the order.

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

export function matches(d, f) {
  const q = (f.q || '').trim().toLowerCase();
  if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
  if (f.category && f.category !== 'All' && d.category !== f.category) return false;
  if (f.store && f.store !== 'All' && d.store !== f.store) return false;
  if ((f.minOff || 0) > 0 && percentOff(d) < f.minOff) return false;
  return true;
}

export function applyFilters(deals, f) {
  const shown = deals.filter((d) => matches(d, f));
  const by = f.sort || 'best';
  const pct = (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a);
  if (by === 'savings') shown.sort((a, b) => saved(b) - saved(a) || percentOff(b) - percentOff(a));
  else if (by === 'price') shown.sort((a, b) => a.price - b.price || percentOff(b) - percentOff(a));
  else if (by === 'percent') shown.sort(pct);
  else shown.sort((a, b) => pct(a, b) || a.price - b.price);
  return shown;
}

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}

// Read the list-page preset out of a hash like #/?q=airpods&cat=Audio&store=Amazon&min=50&sort=price.
export function filterFromHash(hash) {
  const query = (hash.split('?')[1] || '').replace(/^\/\?/, '');
  const params = new URLSearchParams(query.startsWith('/') ? query.slice(1) : query);
  const min = Number(params.get('min') || 0);
  return {
    q: params.get('q') || '',
    category: params.get('cat') || 'All',
    store: params.get('store') || 'All',
    minOff: Number.isFinite(min) && min > 0 ? min : 0,
    sort: params.get('sort') || 'best',
  };
}

// Write the current filter back into the hash without firing a hashchange (replaceState, not location.hash).
export function filterToQuery(f) {
  const params = new URLSearchParams();
  if (f.q) params.set('q', f.q);
  if (f.category && f.category !== 'All') params.set('cat', f.category);
  if (f.store && f.store !== 'All') params.set('store', f.store);
  if (f.minOff) params.set('min', String(f.minOff));
  if (f.sort && f.sort !== 'best') params.set('sort', f.sort);
  const query = params.toString();
  return query ? `#/?${query}` : '#/';
}
