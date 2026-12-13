'use strict';
/* ==========================================================================
   Aqar – configuration + data layer
   ⚠ PROTOTYPE ONLY: localStorage is NOT a secure or shared database, and the
   admin password below is visible to anyone. Replace both with a real backend.
   ========================================================================== */
const CONFIG = Object.freeze({
  BROKER_PHONE: '201055488391', // international format, digits only – used by ALL call/WhatsApp buttons
  ADMIN_PASSWORD: 'admin123',   // prototype gate only (not real security)
  STORAGE_KEY: 'aqar_properties_v1',
  CODE_PREFIX: 'AQR-',
});

const LABELS = Object.freeze({
  type: { apartment: 'شقة', villa: 'فيلا', land: 'أرض', commercial: 'محل تجاري', office: 'مكتب إداري' },
  typePlural: { apartment: 'شقق', villa: 'فيلات', land: 'أراضي', commercial: 'محلات تجارية', office: 'مكاتب إدارية' },
  deal: { sale: 'للبيع', rent: 'للإيجار' },
  status: { available: 'متاح', sold: 'تم البيع', rented: 'تم التأجير' },
});

const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=70`;
const PIC = {
  pool: img('1600596542815-ffad4c1539a9'), house: img('1600585154340-be6161a56a0c'), villa: img('1512917774080-9991f1c4c750'),
  flat1: img('1522708323590-d24dbb6b0267'), flat2: img('1560448204-e02f11c3d0e2'), kitchen: img('1556912172-45b7abe8b7e1'),
  office1: img('1497366216548-37526070297c'), office2: img('1497215728101-856f4ea42174'), shop: img('1441986300917-64674bd600d8'),
  land: img('1500382017468-9049fed747ef'),
};

const SAMPLE_PROPERTIES = [
  { code: 'AQR-1001', title: 'شقة ألترا سوبر لوكس 165م واجهة بحرية', type: 'apartment', deal: 'sale', price: 3450000, location: 'التجمع الخامس', area: 165, rooms: 3, baths: 2, status: 'available',
    description: 'شقة بتشطيب ألترا سوبر لوكس في الحي الثالث بالتجمع الخامس، 3 غرف نوم (ماستر + غرفتين)، 2 حمام، ريسبشن 3 قطع، دور ثالث بأسانسير. إطلالة مفتوحة على حديقة مركزية وقريبة من الخدمات والمدارس.', images: [PIC.pool, PIC.flat1, PIC.kitchen] },
  { code: 'AQR-1002', title: 'فيلا مستقلة 450م بحديقة وحمام سباحة', type: 'villa', deal: 'sale', price: 14500000, location: 'الشيخ زايد', area: 450, rooms: 5, baths: 4, status: 'available',
    description: 'فيلا مستقلة داخل كمبوند راقٍ بالشيخ زايد، 5 غرف نوم، 4 حمامات، حديقة خاصة وحمام سباحة وجراج لسيارتين. تشطيب كامل بمواد ممتازة واستلام فوري.', images: [PIC.villa, PIC.house, PIC.pool] },
  { code: 'AQR-1003', title: 'شقة للإيجار قانون جديد 140م مكيفة', type: 'apartment', deal: 'rent', price: 14000, location: 'المعادي', area: 140, rooms: 2, baths: 2, status: 'available',
    description: 'غرفتين نوم + ليفينج + مطبخ أمريكي مجهز، شقة مكيفة بالكامل في عمارة راقية بأمن وحراسة. الإيجار شهري بعقد قانون جديد، قريبة من المترو والنادي.', images: [PIC.flat2, PIC.kitchen, PIC.flat1] },
  { code: 'AQR-1004', title: 'محل تجاري 60م على شارع رئيسي', type: 'commercial', deal: 'sale', price: 4800000, location: 'مدينة نصر', area: 60, rooms: 0, baths: 1, status: 'available',
    description: 'محل بواجهة زجاجية على شارع رئيسي بمدينة نصر، حركة مشاة وتجارة عالية، ارتفاع مناسب لعمل ميزانين. مناسب لكافيه أو براند ملابس أو صيدلية.', images: [PIC.shop, PIC.office2] },
  { code: 'AQR-1005', title: 'مكتب إداري 120م بالحي المالي', type: 'office', deal: 'rent', price: 35000, location: 'العاصمة الإدارية', area: 120, rooms: 4, baths: 2, status: 'available',
    description: 'مكتب إداري بتشطيب كامل في برج حديث بالحي المالي، 4 غرف + ريسبشن ومساحة مفتوحة. التكييف مركزي وجراج مخصص ومصاعد عالية السرعة.', images: [PIC.office1, PIC.office2] },
  { code: 'AQR-1006', title: 'أرض سكنية 400م ناصية', type: 'land', deal: 'sale', price: 3200000, location: '6 أكتوبر', area: 400, rooms: 0, baths: 0, status: 'available',
    description: 'قطعة أرض سكنية ناصية بمساحة 400م في 6 أكتوبر، على شارعين، مرافق متاحة وأوراق سليمة. فرصة للبناء أو الاستثمار.', images: [PIC.land] },
  { code: 'AQR-1007', title: 'دوبلكس 220م بجاردن خاصة', type: 'apartment', deal: 'sale', price: 7900000, location: 'التجمع الخامس', area: 220, rooms: 4, baths: 3, status: 'sold',
    description: 'دوبلكس بجاردن خاصة في كمبوند بالتجمع الخامس، 4 غرف نوم و3 حمامات وتشطيب هاي لوكس. تم بيعه.', images: [PIC.house, PIC.flat1] },
  { code: 'AQR-1008', title: 'شقة 110م قرب النادي', type: 'apartment', deal: 'rent', price: 9500, location: '6 أكتوبر', area: 110, rooms: 2, baths: 1, status: 'rented',
    description: 'شقة هادئة بمنطقة مميزة قرب النادي والخدمات، غرفتين نوم وحمام ومطبخ. تم تأجيرها.', images: [PIC.flat2, PIC.flat1] },
];

/* ---------- Store: the only module that touches localStorage ---------- */
const Store = (() => {
  const KEY = CONFIG.STORAGE_KEY;
  const num = (code) => parseInt(String(code).replace(/\D/g, ''), 10) || 0;

  function seed() {
    const now = Date.now();
    return SAMPLE_PROPERTIES.map((p, i) => ({ id: 'p' + (now + i), createdAt: now - i * 86400000, ...p }));
  }
  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw === null) { const s = seed(); write(s); return s; }
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    } catch (e) { console.error('Store read failed', e); return seed(); }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); return true; }
    catch (e) { console.error('Store write failed', e); return false; } // e.g. quota exceeded (large images)
  }
  const fail = (error) => ({ ok: false, error });

  return {
    all: () => read().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
    byCode: (code) => read().find((p) => p.code.toLowerCase() === String(code).trim().toLowerCase()) || null,
    byId: (id) => read().find((p) => p.id === id) || null,
    nextCode: () => CONFIG.CODE_PREFIX + (Math.max(1000, ...read().map((p) => num(p.code))) + 1),
    add(data) {
      const list = read();
      const code = this.nextCode(); // generated, so it is always unique
      const item = { ...data, code, id: 'p' + Date.now(), createdAt: Date.now() };
      list.push(item);
      return write(list) ? { ok: true, item } : fail('تعذر الحفظ: مساحة التخزين ممتلئة. جرّب تقليل عدد الصور.');
    },
    update(id, patch) {
      const list = read(), i = list.findIndex((p) => p.id === id);
      if (i < 0) return fail('العقار غير موجود.');
      list[i] = { ...list[i], ...patch, id: list[i].id, code: list[i].code }; // code is immutable
      return write(list) ? { ok: true, item: list[i] } : fail('تعذر الحفظ: مساحة التخزين ممتلئة.');
    },
    setStatus(id, status) { return this.update(id, { status }); },
    remove(id) { return write(read().filter((p) => p.id !== id)) ? { ok: true } : fail('تعذر الحذف.'); },
    reset() { return write(seed()); },
  };
})();
