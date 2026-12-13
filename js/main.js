"use strict";
/* Aqar – shared UI helpers: icons, formatting, contact links, layout, toast, dialogs, property card */

const ICONS = {
  building:
    '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  whatsapp:
    '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9 10a5 5 0 0 0 5 5l1.5-1.5-2-1-1 .8a3 3 0 0 1-1.6-1.6l.8-1-1-2Z"/>',
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  area: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
  bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-2.5 1V20M10 5 8 7M2 12h20v4a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4ZM7 19l-1 2M18 19l1 2"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash:
    '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  dash: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  back: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  next: '<path d="m15 18-6-6 6-6"/>',
  prev: '<path d="m9 18 6-6-6-6"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
  logout:
    '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  sliders:
    '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  image:
    '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  villa: '<path d="m3 11 9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>',
  land: '<path d="M2 20h20M4 20l4-9 4 5 3-6 5 10"/>',
  shop: '<path d="M3 9 5 3h14l2 6M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM5 13v8h14v-8"/>',
};
const icon = (name, cls = "") =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
const TYPE_ICON = {
  apartment: "building",
  villa: "villa",
  land: "land",
  commercial: "shop",
  office: "building",
};

/* ---------- formatting & contact links (broker number only, never the owner's) ---------- */
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const fmtNum = (n) => Number(n).toLocaleString("en-US");
const fmtPrice = (p) =>
  `${fmtNum(p.price)} ج.م${p.deal === "rent" ? " / شهرياً" : ""}`;
const waMessage = (code) =>
  `مساء الخير، أنا مهتم بالعقار رقم ${code}، ممكن أعرف تفاصيل أكتر؟`;
const waLink = (code) =>
  `https://wa.me/${CONFIG.BROKER_PHONE}?text=${encodeURIComponent(code ? waMessage(code) : "مساء الخير، عايز أستفسر عن العقارات المتاحة.")}`;
const telLink = () => `tel:+${CONFIG.BROKER_PHONE}`;
const brokerPhoneText = () => `+${CONFIG.BROKER_PHONE}`;

function imgFallback(el) {
  el.onerror = null;
  el.src =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><rect width="400" height="250" fill="#E6F4EB"/><text x="200" y="135" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#168B45">عقار</text></svg>',
    );
}

/* ---------- toast + confirm dialog ---------- */
function toast(msg, type = "success") {
  let box = document.getElementById("toasts");
  if (!box) {
    box = document.createElement("div");
    box.id = "toasts";
    box.setAttribute("aria-live", "polite");
    document.body.appendChild(box);
  }
  const t = document.createElement("div");
  t.className = "toast " + type;
  t.innerHTML =
    icon(type === "error" ? "x" : "check") + `<span>${esc(msg)}</span>`;
  box.appendChild(t);
  setTimeout(() => {
    t.classList.add("out");
    setTimeout(() => t.remove(), 300);
  }, 3400);
}

function confirmDialog({
  title,
  message,
  confirmText = "تأكيد",
  danger = false,
}) {
  return new Promise((resolve) => {
    const d = document.createElement("dialog");
    d.className = "dlg";
    d.innerHTML = `<form method="dialog"><h3>${esc(title)}</h3><p>${esc(message)}</p>
      <div class="dlg-actions"><button class="btn ${danger ? "btn-danger" : "btn-primary"}" value="ok">${esc(confirmText)}</button><button class="btn btn-ghost" value="cancel">إلغاء</button></div></form>`;
    document.body.appendChild(d);
    d.addEventListener("close", () => {
      resolve(d.returnValue === "ok");
      d.remove();
    }); // Esc => '' => false
    d.showModal();
  });
}

/* ---------- property card (shared by home page and admin previews) ---------- */
function propertyCard(p) {
  const off = p.status !== "available";
  const spec = (ic, v, l) =>
    v
      ? `<span class="chip">${icon(ic)}${esc(v)}${l ? " " + l : ""}</span>`
      : "";
  return `<article class="card${off ? " is-off" : ""}">
    <a class="card-media" href="property.html?code=${encodeURIComponent(p.code)}" aria-label="تفاصيل ${esc(p.title)}">
      <img loading="lazy" src="${esc(p.images[0] || "")}" alt="${esc(p.title)}" onerror="imgFallback(this)">
      <span class="badge-code">كود #${esc(p.code)}</span>
      <span class="badge-type">${LABELS.type[p.type]} ${LABELS.deal[p.deal]}</span>
      ${off ? `<span class="badge-status">${LABELS.status[p.status]}</span>` : ""}
    </a>
    <div class="card-body">
      <div class="price">${fmtPrice(p)}</div>
      <h3 class="card-title"><a href="property.html?code=${encodeURIComponent(p.code)}">${esc(p.title)}</a></h3>
      <div class="loc">${icon("pin")} ${esc(p.location)}</div>
      <div class="chips">${spec("area", fmtNum(p.area), "م²")}${spec("bed", p.rooms, "غرف")}${spec("bath", p.baths, "حمام")}</div>
      <p class="card-desc">${esc(p.description)}</p>
      <div class="card-actions">
        <a class="btn btn-primary" href="property.html?code=${encodeURIComponent(p.code)}">عرض التفاصيل</a>
        <a class="btn btn-ghost btn-icon" href="${waLink(p.code)}" target="_blank" rel="noopener" aria-label="واتساب كود ${esc(p.code)}">${icon("whatsapp")}</a>
        <a class="btn btn-ghost btn-icon" href="${telLink()}" aria-label="اتصال">${icon("phone")}</a>
      </div>
    </div></article>`;
}

/* ---------- shared header / footer / floating WhatsApp ---------- */
function mountLayout() {
  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `<header class="site-header"><div class="container header-in">
      <a class="brand" href="index.html"><span class="brand-mark"><img src="assets/images/logo.jpg" alt="شعار عقار" width="90" height="50"></span><span class="brand-text"><strong>Aqarak</strong><small></small></span></a>
      <nav id="main-nav" class="main-nav" aria-label="القائمة الرئيسية">
        <a href="index.html">الرئيسية</a><a href="index.html#listings">العقارات</a><a href="index.html#categories">التصنيفات</a><a href="index.html#contact">تواصل معنا</a>
      </nav>
      <div class="header-actions">
      <button id="theme-toggle" class="theme-toggle" type="button" aria-label="تفعيل الوضع الداكن">
      <span id="theme-icon">🌙</span>
    </button>
        <button class="icon-btn menu-btn" id="menu-btn" aria-expanded="false" aria-controls="main-nav" aria-label="القائمة">${icon("menu")}</button>
        <a class="btn btn-ghost btn-sm" href="admin.html">${icon("lock")} إدارة العقارات</a>
        <a class="btn btn-primary btn-sm hide-sm" href="index.html#listings">تصفح العقارات</a>
        <a class="icon-btn wa" href="${waLink()}" target="_blank" rel="noopener" aria-label="واتساب">${icon("whatsapp")}</a>
      </div></div></header>`;
    const nav = document.getElementById("main-nav"),
      btn = document.getElementById("menu-btn");
    btn.addEventListener("click", () =>
      btn.setAttribute("aria-expanded", nav.classList.toggle("open")),
    );
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });

    const fab = document.createElement("a");
    fab.className = "fab";
    fab.href = waLink();
    fab.target = "_blank";
    fab.rel = "noopener";
    fab.setAttribute("aria-label", "تواصل عبر واتساب");
    fab.innerHTML = icon("whatsapp");
    document.body.appendChild(fab);
  }
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `<footer class="site-footer"><div class="container footer-in">
      <div class="footer-brand"><img src="assets/images/logo.jpg" alt="شعار عقار" width="120" height="120"><p>منصة التسويق العقاري بنظام الأكواد. اعرف تفاصيل أي وحدة وتواصل فوراً.</p></div>
      <div><h4>روابط</h4><ul><li><a href="index.html">الرئيسية</a></li><li><a href="index.html#listings">العقارات</a></li><li><a href="index.html#categories">التصنيفات</a></li><li><a href="admin.html">إدارة العقارات</a></li></ul></div>
      <div><h4>تواصل</h4><ul><li>${icon("phone")} <a href="${telLink()}" dir="ltr">${brokerPhoneText()}</a></li><li>${icon("whatsapp")} <a href="${waLink()}" target="_blank" rel="noopener">واتساب</a></li><li>${icon("pin")} القاهرة، مصر</li></ul></div>
    </div><div class="container copy">جميع الحقوق محفوظة © ${new Date().getFullYear()} عقار · نسخة تجريبية تعتمد على التخزين المحلي للمتصفح</div></footer>`;
  }
}
mountLayout();
