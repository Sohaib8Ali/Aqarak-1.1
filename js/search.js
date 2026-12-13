'use strict';
/* Aqar – home page: dynamic search & combined filters */
(() => {
  const form = document.getElementById('search-form');
  const grid = document.getElementById('results');
  const countEl = document.getElementById('count');
  const chips = document.querySelectorAll('[data-type-chip]');
  const locSel = form.elements.location;
  const numOrNull = (v) => (v === '' || v == null ? null : Number(v));

  /* Read the form into a normalised filter object */
  function readFilters() {
    const f = Object.fromEntries(new FormData(form));
    return {
      code: (f.code || '').trim().replace(/^#/, '').toLowerCase(),
      type: f.type || '', deal: f.deal || '', status: f.status || '', location: f.location || '', rooms: f.rooms || '',
      minPrice: numOrNull(f.minPrice), maxPrice: numOrNull(f.maxPrice), minArea: numOrNull(f.minArea), maxArea: numOrNull(f.maxArea),
    };
  }

  /* All filters are AND-ed together */
  function matches(p, f) {
    if (f.code && !p.code.toLowerCase().includes(f.code)) return false;
    if (f.type && p.type !== f.type) return false;
    if (f.deal && p.deal !== f.deal) return false;
    if (f.status && p.status !== f.status) return false;
    if (f.location && p.location !== f.location) return false;
    if (f.minPrice !== null && p.price < f.minPrice) return false;
    if (f.maxPrice !== null && p.price > f.maxPrice) return false;
    if (f.minArea !== null && p.area < f.minArea) return false;
    if (f.maxArea !== null && p.area > f.maxArea) return false;
    if (f.rooms && (f.rooms === '4' ? p.rooms < 4 : p.rooms !== Number(f.rooms))) return false;
    return true;
  }

  function render() {
    const f = readFilters();
    const list = Store.all()
      .filter((p) => matches(p, f))
      .sort((a, b) => (a.status === 'available' ? 0 : 1) - (b.status === 'available' ? 0 : 1)); // available first
    countEl.textContent = list.length;
    grid.setAttribute('aria-busy', 'false');
    grid.innerHTML = list.length
      ? list.map(propertyCard).join('')
      : `<div class="empty">${icon('search')}<h3>لا توجد عقارات مطابقة</h3><p>جرّب تغيير الكود أو تخفيف الفلاتر للوصول لنتائج أكثر.</p><button type="button" class="btn btn-primary" data-reset>إعادة ضبط الفلاتر</button></div>`;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.typeChip === f.type)));
  }

  /* Brief skeleton to give feedback on explicit searches */
  function renderWithLoading() {
    grid.setAttribute('aria-busy', 'true');
    grid.innerHTML = '<div class="card skeleton"></div>'.repeat(3);
    setTimeout(render, 260);
  }

  function setType(t) { form.elements.type.value = t; render(); }


  function fillLocations() {
    const locs = [...new Set(Store.all().map((p) => p.location))].sort((a, b) => a.localeCompare(b, 'ar'));
    locSel.innerHTML = '<option value="">كل المناطق</option>' + locs.map((l) => `<option>${esc(l)}</option>`).join('');
  }

  function renderCategories() {
    const all = Store.all();
    document.querySelectorAll('[data-cat]').forEach((el) => {
      el.querySelector('.cat-count').textContent = all.filter((p) => p.type === el.dataset.cat).length + ' عقار';
    });
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); renderWithLoading(); document.getElementById('listings').scrollIntoView({ behavior: 'smooth' }); });
  form.addEventListener('input', render);          // live update while typing / changing selects
  form.addEventListener('reset', () => setTimeout(render)); // native reset restores defaults (type=""), then re-render
  chips.forEach((c) => c.addEventListener('click', () => setType(c.dataset.typeChip)));
  document.querySelectorAll('[data-cat]').forEach((el) => el.addEventListener('click', () => setType(el.dataset.cat)));
  grid.addEventListener('click', (e) => { if (e.target.closest('[data-reset]')) form.reset(); });

  // Initial state (supports ?type=villa&deal=rent&code=1001 links)
  fillLocations(); renderCategories();
  new URLSearchParams(location.search).forEach((v, k) => { if (form.elements[k]) form.elements[k].value = v; });
  grid.innerHTML = '<div class="card skeleton"></div>'.repeat(3);
  setTimeout(render, 300);
})();
