'use strict';
/* Aqar – property details page */
(() => {
  const root = document.getElementById('property-root');
  const code = new URLSearchParams(location.search).get('code');
  const p = code ? Store.byCode(code) : null;

  if (!p) {
    root.innerHTML = `<div class="empty">${icon('search')}<h3>العقار غير موجود</h3><p>تأكد من الكود أو ارجع لقائمة العقارات.</p><a class="btn btn-primary" href="index.html#listings">العودة للعقارات</a></div>`;
    return;
  }
  document.title = `${p.title} | ${p.code} | عقار`;
  const imgs = p.images.length ? p.images : [''];
  const dash = (n) => (n > 0 ? n : '—');
  const spec = (ic, label, val) => `<div class="spec">${icon(ic)}<span>${label}</span><strong>${val}</strong></div>`;

  root.innerHTML = `
    <a class="back" href="index.html#listings">${icon('back')} العودة للعقارات</a>
    <div class="detail-grid">
      <section class="gallery" aria-label="معرض الصور">
        <div class="gallery-main">
          <img id="g-main" src="${esc(imgs[0])}" alt="${esc(p.title)}" onerror="imgFallback(this)">
          ${imgs.length > 1 ? `<button class="g-nav g-prev" aria-label="الصورة السابقة">${icon('prev')}</button><button class="g-nav g-next" aria-label="الصورة التالية">${icon('next')}</button>` : ''}
          <span class="badge-code">كود #${esc(p.code)}</span>
        </div>
        ${imgs.length > 1 ? `<div class="thumbs">${imgs.map((s, i) => `<button class="thumb${i ? '' : ' on'}" data-i="${i}" aria-label="صورة ${i + 1}"><img src="${esc(s)}" alt="" onerror="imgFallback(this)"></button>`).join('')}</div>` : ''}
      </section>
      <section class="info">
        <div class="tags"><span class="tag">${LABELS.type[p.type]}</span><span class="tag">${LABELS.deal[p.deal]}</span><span class="tag ${p.status === 'available' ? 'ok' : 'off'}">${LABELS.status[p.status]}</span></div>
        <h1>${esc(p.title)}</h1>
        <div class="price big">${fmtPrice(p)}</div>
        <div class="loc">${icon('pin')} ${esc(p.location)}</div>
        ${p.status !== 'available' ? `<div class="notice">هذا العقار ${LABELS.status[p.status]}. تواصل معنا لمعرفة بدائل مشابهة.</div>` : ''}
        <div class="specs">
          ${spec('hash', 'الكود', esc(p.code))}${spec('area', 'المساحة', fmtNum(p.area) + ' م²')}
          ${spec('bed', 'الغرف', dash(p.rooms))}${spec('bath', 'الحمامات', dash(p.baths))}
        </div>
        <h2>الوصف</h2><p class="desc">${esc(p.description)}</p>
        <div class="contact-actions">
          <a class="btn btn-primary btn-lg" href="${waLink(p.code)}" target="_blank" rel="noopener">${icon('whatsapp')} تواصل عبر واتساب</a>
          <a class="btn btn-ghost btn-lg" href="${telLink()}">${icon('phone')} اتصل الآن</a>
        </div>
      </section>
    </div>`;

  /* Gallery: main image, thumbnails, prev/next (RTL-aware wrap-around) */
  let i = 0;
  const main = document.getElementById('g-main'), thumbs = root.querySelectorAll('.thumb');
  const show = (n) => {
    i = (n + imgs.length) % imgs.length;
    main.src = imgs[i];
    thumbs.forEach((t, k) => t.classList.toggle('on', k === i));
  };
  thumbs.forEach((t) => t.addEventListener('click', () => show(Number(t.dataset.i))));
  root.querySelector('.g-next')?.addEventListener('click', () => show(i + 1));
  root.querySelector('.g-prev')?.addEventListener('click', () => show(i - 1));
})();
