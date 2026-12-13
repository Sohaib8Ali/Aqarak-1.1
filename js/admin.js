'use strict';
/* Aqar – admin dashboard (prototype: client-side gate + localStorage) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const AUTH_KEY = 'aqar_admin_ok';
  const MAX_IMAGES = 6;
  const form = $('#prop-form');
  let editingId = null, images = [], booted = false;

  /* ---------- login gate ---------- */
  function gate() {
    const ok = sessionStorage.getItem(AUTH_KEY) === '1';
    $('#login').hidden = ok; $('#app').hidden = !ok;
    if (ok && !booted) { booted = true; boot(); }
  }
  $('#login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if ($('#pw').value === CONFIG.ADMIN_PASSWORD) { sessionStorage.setItem(AUTH_KEY, '1'); gate(); }
    else { $('#login-err').textContent = 'كلمة المرور غير صحيحة.'; $('#pw').setAttribute('aria-invalid', 'true'); }
  });
  $('#logout').addEventListener('click', () => { sessionStorage.removeItem(AUTH_KEY); location.hash = ''; gate(); });

  /* ---------- views ---------- */
  const TITLES = { overview: 'نظرة عامة', add: 'إضافة عقار', manage: 'إدارة العقارات' };
  function show(view) {
    if (!TITLES[view]) view = 'overview';
    document.querySelectorAll('.view').forEach((v) => (v.hidden = v.id !== 'view-' + view));
    document.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
    $('#page-title').textContent = view === 'add' && editingId ? 'تعديل عقار' : TITLES[view];
    document.body.classList.remove('side-open');
    if (view === 'overview') renderStats();
    if (view === 'manage') renderTable();
    if (view === 'add' && !editingId) resetForm();
  }
  const go = (v) => (location.hash === '#' + v ? show(v) : (location.hash = v));
  window.addEventListener('hashchange', () => $('#app').hidden || show(location.hash.slice(1)));
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]'); if (b) { if (b.dataset.view === 'add') editingId = null; go(b.dataset.view); }
    if (e.target.closest('#side-toggle')) document.body.classList.toggle('side-open');
    if (e.target.id === 'scrim') document.body.classList.remove('side-open');
  });

  /* ---------- overview ---------- */
  function renderStats() {
    const all = Store.all(), n = (s) => all.filter((p) => p.status === s).length;
    $('#st-total').textContent = all.length; $('#st-avail').textContent = n('available');
    $('#st-sold').textContent = n('sold'); $('#st-rent').textContent = n('rented');
    $('#recent').innerHTML = all.slice(0, 5).map((p) => `<tr><td data-l="الكود"><b>${esc(p.code)}</b></td><td data-l="العقار">${esc(p.title)}</td><td data-l="السعر">${fmtPrice(p)}</td><td data-l="الحالة"><span class="pill ${p.status}">${LABELS.status[p.status]}</span></td></tr>`).join('')
      || '<tr><td colspan="4" class="muted">لا توجد عقارات بعد.</td></tr>';
  }
  $('#reset-demo').addEventListener('click', async () => {
    if (await confirmDialog({ title: 'استعادة البيانات التجريبية', message: 'سيتم حذف كل التعديلات واستبدالها بالبيانات التجريبية الأصلية.', confirmText: 'استعادة', danger: true })) {
      Store.reset(); renderStats(); toast('تمت استعادة البيانات التجريبية');
    }
  });

  /* ---------- manage table ---------- */
  function renderTable() {
    const q = $('#q').value.trim().toLowerCase().replace(/^#/, '');
    const list = Store.all().filter((p) => p.code.toLowerCase().includes(q));
    $('#rows').innerHTML = list.map((p) => `<tr data-id="${p.id}">
      <td data-l="الكود"><b>${esc(p.code)}</b></td>
      <td data-l="العقار"><div class="cell-prop"><img src="${esc(p.images[0] || '')}" alt="" onerror="imgFallback(this)"><span>${esc(p.title)}<small>${LABELS.type[p.type]} ${LABELS.deal[p.deal]} · ${esc(p.location)}</small></span></div></td>
      <td data-l="السعر">${fmtPrice(p)}</td>
      <td data-l="الحالة"><select class="status-sel ${p.status}" data-act="status" aria-label="تغيير حالة ${esc(p.code)}">${Object.entries(LABELS.status).map(([k, v]) => `<option value="${k}"${k === p.status ? ' selected' : ''}>${v}</option>`).join('')}</select></td>
      <td data-l="إجراءات"><div class="row-actions"><button class="btn btn-ghost btn-icon" data-act="edit" aria-label="تعديل ${esc(p.code)}">${icon('edit')}</button><button class="btn btn-ghost btn-icon danger" data-act="del" aria-label="حذف ${esc(p.code)}">${icon('trash')}</button></div></td></tr>`).join('');
    $('#manage-empty').hidden = list.length > 0;
    $('#table-wrap').hidden = list.length === 0;
  }
  $('#q').addEventListener('input', renderTable);
  $('#rows').addEventListener('change', (e) => {
    const sel = e.target.closest('[data-act="status"]'); if (!sel) return;
    const id = sel.closest('tr').dataset.id, r = Store.setStatus(id, sel.value);
    if (r.ok) { toast('تم تحديث الحالة'); sel.className = 'status-sel ' + sel.value; } else toast(r.error, 'error');
  });
  $('#rows').addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-act]'); if (!btn) return;
    const id = btn.closest('tr').dataset.id, p = Store.byId(id);
    if (btn.dataset.act === 'edit') startEdit(p);
    if (btn.dataset.act === 'del' && await confirmDialog({ title: 'حذف العقار', message: `هل تريد حذف العقار ${p.code} نهائياً؟ لا يمكن التراجع.`, confirmText: 'حذف نهائي', danger: true })) {
      const r = Store.remove(id); r.ok ? (toast('تم حذف العقار'), renderTable()) : toast(r.error, 'error');
    }
  });

  /* ---------- form ---------- */
  function resetForm() {
    form.reset(); editingId = null; images = [];
    form.elements.code.value = Store.nextCode(); // auto-generated, unique
    $('#submit-label').textContent = 'حفظ العقار'; $('#cancel-edit').hidden = true;
    clearErrors(); renderPreviews();
  }
  function startEdit(p) {
    editingId = p.id; images = [...p.images];
    ['code', 'title', 'type', 'deal', 'price', 'location', 'area', 'rooms', 'baths', 'description', 'status'].forEach((k) => (form.elements[k].value = p[k]));
    $('#submit-label').textContent = 'حفظ التعديلات'; $('#cancel-edit').hidden = false;
    clearErrors(); renderPreviews(); go('add');
  }
  $('#cancel-edit').addEventListener('click', () => { editingId = null; go('manage'); });

  function clearErrors() {
    form.querySelectorAll('.err.gen').forEach((e) => e.remove()); // only generated inline errors
    form.querySelectorAll('[aria-invalid]').forEach((e) => e.removeAttribute('aria-invalid'));
    $('#img-err').textContent = '';
  }
  function validate(d) {
    const e = {};
    if (d.title.length < 5) e.title = 'اكتب عنواناً من 5 أحرف على الأقل.';
    if (!(d.price > 0)) e.price = 'أدخل سعراً صحيحاً أكبر من صفر.';
    if (d.location.length < 2) e.location = 'أدخل الموقع.';
    if (!(d.area > 0)) e.area = 'أدخل مساحة صحيحة.';
    if (!(Number.isInteger(d.rooms) && d.rooms >= 0)) e.rooms = 'عدد غير صحيح.';
    if (!(Number.isInteger(d.baths) && d.baths >= 0)) e.baths = 'عدد غير صحيح.';
    if (d.description.length < 20) e.description = 'اكتب وصفاً من 20 حرفاً على الأقل.';
    return e;
  }
  form.addEventListener('submit', (ev) => {
    ev.preventDefault(); clearErrors();
    const f = form.elements;
    const d = {
      title: f.title.value.trim(), type: f.type.value, deal: f.deal.value, price: Number(f.price.value), location: f.location.value.trim(),
      area: Number(f.area.value), rooms: Number(f.rooms.value), baths: Number(f.baths.value), description: f.description.value.trim(), status: f.status.value, images,
    };
    const errs = validate(d);
    Object.entries(errs).forEach(([k, m]) => {
      f[k].setAttribute('aria-invalid', 'true');
      f[k].insertAdjacentHTML('afterend', `<small class="err gen" role="alert">${m}</small>`);
    });
    if (!images.length) { errs.images = 1; $('#img-err').textContent = 'أضف صورة واحدة على الأقل.'; }
    if (Object.keys(errs).length) { toast('راجع الحقول المطلوبة', 'error'); form.querySelector('[aria-invalid]')?.focus(); return; }
    const r = editingId ? Store.update(editingId, d) : Store.add(d);
    if (!r.ok) return toast(r.error, 'error');
    toast(editingId ? 'تم تحديث العقار بنجاح' : `تمت إضافة العقار ${r.item.code}`);
    editingId = null; go('manage');
  });

  /* ---------- images: upload (resized) + URL + preview ---------- */
  function fileToDataURL(file) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onerror = rej;
      fr.onload = () => {
        const im = new Image();
        im.onerror = rej;
        im.onload = () => { // downscale to keep localStorage small
          const s = Math.min(1, 900 / Math.max(im.width, im.height)), c = document.createElement('canvas');
          c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          res(c.toDataURL('image/jpeg', 0.72));
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  $('#files').addEventListener('change', async (e) => {
    for (const file of e.target.files) {
      if (images.length >= MAX_IMAGES) { toast(`الحد الأقصى ${MAX_IMAGES} صور`, 'error'); break; }
      if (!file.type.startsWith('image/')) { toast(`الملف ${file.name} ليس صورة`, 'error'); continue; }
      try { images.push(await fileToDataURL(file)); } catch { toast(`تعذر قراءة ${file.name}`, 'error'); }
    }
    e.target.value = ''; renderPreviews();
  });
  $('#add-url').addEventListener('click', () => {
    const inp = $('#img-url'), v = inp.value.trim();
    if (!/^https?:\/\/\S+$/i.test(v)) return toast('أدخل رابط صورة صحيح يبدأ بـ http', 'error');
    if (images.length >= MAX_IMAGES) return toast(`الحد الأقصى ${MAX_IMAGES} صور`, 'error');
    images.push(v); inp.value = ''; renderPreviews();
  });
  $('#previews').addEventListener('click', (e) => {
    const b = e.target.closest('[data-rm]'); if (!b) return;
    images.splice(Number(b.dataset.rm), 1); renderPreviews();
  });
  function renderPreviews() {
    $('#previews').innerHTML = images.map((s, i) => `<div class="prev"><img src="${esc(s)}" alt="معاينة ${i + 1}" onerror="imgFallback(this)">${i === 0 ? '<span>الرئيسية</span>' : ''}<button type="button" data-rm="${i}" aria-label="حذف الصورة ${i + 1}">${icon('x')}</button></div>`).join('');
  }

  function boot() { show(location.hash.slice(1)); }
  gate();
})();
