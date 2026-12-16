/* دفتر المرسم · Studio Ledger
   A studio archive that lives entirely in the browser.
   No build step, no server, no dependencies: open index.html and work. */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------------------------------------------------------- i18n */

  const STATUSES = ['studio', 'exhibited', 'sold', 'gifted'];

  const T = {
    ar: {
      appName: 'دفتر المرسم',
      addWork: 'عمل جديد',
      newWork: 'عمل جديد',
      editWork: 'تعديل العمل',
      search: 'ابحث بالعنوان…',
      all: 'الكل',
      studio: 'في المرسم',
      exhibited: 'عُرض',
      sold: 'بيع',
      gifted: 'إهداء',
      emptyTitle: 'لا يوجد شيء بعد',
      emptyBody: 'أضف أول عمل بالصورة والبيانات، وسيبقى محفوظاً في هذا المتصفح.',
      emptyFilterTitle: 'لا نتائج',
      emptyFilterBody: 'لا أعمال مطابقة لهذا البحث أو لهذه الحالة.',
      addFirst: 'أضف عملاً',
      print: 'طبع الكتالوج',
      printOne: 'صفحة لكل عمل',
      printGrid: 'شبكة',
      printTitle: 'الكتالوج',
      nothingToPrint: 'لا أعمال في العرض الحالي.',
      cancel: 'إلغاء',
      save: 'حفظ',
      del: 'حذف',
      close: 'إغلاق',
      titleAr: 'العنوان بالعربية',
      titleEn: 'العنوان بالإنجليزية',
      year: 'السنة',
      medium: 'الخامة',
      dimensions: 'المقاس',
      price: 'السعر',
      currency: 'العملة',
      status: 'الحالة',
      note: 'ملاحظة',
      choosePhoto: 'أضف صورة العمل',
      changePhoto: 'تغيير الصورة',
      removePhoto: 'إزالة الصورة',
      needTitle: 'اكتب عنواناً بالعربية أو الإنجليزية على الأقل.',
      confirmDelete: 'حذف هذا العمل؟ لا يمكن التراجع.',
      settings: 'الإعدادات',
      artistName: 'اسم الفنان',
      contact: 'بيانات التواصل (تظهر في الكتالوج)',
      defaultCurrency: 'العملة الافتراضية',
      backup: 'نسخة احتياطية',
      restore: 'استعادة نسخة',
      storageUsed: 'المساحة المستخدمة',
      localNote: 'كل شيء محفوظ في هذا المتصفح على هذا الجهاز فقط. خُذ نسخة احتياطية من وقت لآخر.',
      saved: 'تم الحفظ',
      deleted: 'تم الحذف',
      samples: 'هذه أعمال تجريبية لتعبئة الصفحة. امسحها وابدأ بأعمالك.',
      removeSamples: 'امسح الأمثلة',
      keepSamples: 'اتركها',
      sample: 'نموذج',
      coverKicker: 'كتالوج أعمال',
      coverSub: 'Catalogue of works',
      prepared: 'أُعدّ في',
      noPhoto: 'بلا صورة',
      processing: 'جاري تجهيز الصورة…',
      restoreDone: 'تمت الاستعادة',
      restoreFail: 'تعذّرت قراءة الملف',
      showAll: 'المعروض',
      photosOnly: 'صورة',
      undo: 'تراجع',
      restored: 'تمت الاستعادة',
      noImage: 'بلا صورة',
      printHint: 'اختر «صفحة لكل عمل» أو «شبكة»، ثم اطبع أو احفظ PDF من نافذة الطبع.'
    },
    en: {
      appName: 'Studio Ledger',
      addWork: 'Add work',
      newWork: 'New work',
      editWork: 'Edit work',
      search: 'Search by title…',
      all: 'All',
      studio: 'In the studio',
      exhibited: 'Exhibited',
      sold: 'Sold',
      gifted: 'Gifted',
      emptyTitle: 'Nothing here yet',
      emptyBody: 'Add your first work with a photo and its details. It stays in this browser.',
      emptyFilterTitle: 'No matches',
      emptyFilterBody: 'No works match this search or status.',
      addFirst: 'Add a work',
      print: 'Print catalogue',
      printOne: 'One per page',
      printGrid: 'Grid',
      printTitle: 'Catalogue',
      nothingToPrint: 'No works in the current view.',
      cancel: 'Cancel',
      save: 'Save',
      del: 'Delete',
      close: 'Close',
      titleAr: 'Title in Arabic',
      titleEn: 'Title in English',
      year: 'Year',
      medium: 'Medium',
      dimensions: 'Dimensions',
      price: 'Price',
      currency: 'Currency',
      status: 'Status',
      note: 'Note',
      choosePhoto: 'Add a photo of the work',
      changePhoto: 'Change photo',
      removePhoto: 'Remove photo',
      needTitle: 'Add a title in Arabic or English.',
      confirmDelete: 'Delete this work? This cannot be undone.',
      settings: 'Settings',
      artistName: 'Artist name',
      contact: 'Contact line (shows on the catalogue cover)',
      defaultCurrency: 'Default currency',
      backup: 'Backup',
      restore: 'Restore',
      storageUsed: 'Storage used',
      localNote: 'Everything lives in this browser on this device only. Take a backup now and then.',
      saved: 'Saved',
      deleted: 'Deleted',
      samples: 'These are example works so the page is not empty. Clear them and start with your own.',
      removeSamples: 'Clear examples',
      keepSamples: 'Keep them',
      sample: 'Sample',
      coverKicker: 'Catalogue of works',
      coverSub: 'كتالوج أعمال',
      prepared: 'Prepared',
      noPhoto: 'No photo',
      processing: 'Preparing the photo…',
      restoreDone: 'Backup restored',
      restoreFail: 'Could not read that file',
      showAll: 'Showing',
      photosOnly: 'photo',
      undo: 'Undo',
      restored: 'Restored',
      noImage: 'No photo',
      printHint: 'Choose "One per page" or "Grid", then print or save as PDF from the print dialog.'
    }
  };

  let lang = 'ar';
  const t = (key) => (T[lang] && T[lang][key]) || T.ar[key] || key;

  function worksCount(n) {
    if (lang === 'en') return n === 1 ? '1 work' : n + ' works';
    if (n === 0) return 'لا أعمال';
    if (n === 1) return 'عمل واحد';
    if (n === 2) return 'عملان';
    if (n >= 3 && n <= 10) return n + ' أعمال';
    return n + ' عملاً';
  }

  /* ------------------------------------------------------------------ db */

  const DB_NAME = 'studio-ledger';
  const DB_VERSION = 1;
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('works')) {
          const store = db.createObjectStore('works', { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt');
          store.createIndex('status', 'status');
        }
        if (!db.objectStoreNames.contains('meta')) {
          db.createObjectStore('meta', { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  function txStore(store, mode) {
    return openDB().then((db) => db.transaction(store, mode).objectStore(store));
  }

  function reqToPromise(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function getAllWorks() {
    const store = await txStore('works', 'readonly');
    const rows = await reqToPromise(store.getAll());
    return rows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  async function putWork(work) {
    const store = await txStore('works', 'readwrite');
    await reqToPromise(store.put(work));
  }

  async function deleteWorkRow(id) {
    const store = await txStore('works', 'readwrite');
    await reqToPromise(store.delete(id));
  }

  async function getMeta(key, fallback) {
    const store = await txStore('meta', 'readonly');
    const row = await reqToPromise(store.get(key));
    return row ? row.value : fallback;
  }

  async function setMeta(key, value) {
    const store = await txStore('meta', 'readwrite');
    await reqToPromise(store.put({ key, value }));
  }

  /* -------------------------------------------------------------- images */

  const MAX_EDGE = 1600;
  const THUMB_EDGE = 640;

  async function decodeImage(file) {
    if (window.createImageBitmap) {
      try {
        return await createImageBitmap(file, { imageOrientation: 'from-image' });
      } catch (err) {
        try { return await createImageBitmap(file); } catch (err2) { /* fall through */ }
      }
    }
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      await img.decode();
      return img;
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 0);
    }
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('encode failed'))), type, quality);
    });
  }

  function scaleCanvas(source, maxEdge) {
    const sw = source.width || source.naturalWidth;
    const sh = source.height || source.naturalHeight;
    const scale = Math.min(1, maxEdge / Math.max(sw, sh));
    const w = Math.max(1, Math.round(sw * scale));
    const h = Math.max(1, Math.round(sh * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, 0, 0, w, h);
    return canvas;
  }

  async function preparePhoto(file) {
    const source = await decodeImage(file);
    const full = scaleCanvas(source, MAX_EDGE);
    const thumb = scaleCanvas(source, THUMB_EDGE);
    const fullBlob = await canvasToBlob(full, 'image/jpeg', 0.84);
    const thumbBlob = await canvasToBlob(thumb, 'image/jpeg', 0.72);
    const out = {
      blob: fullBlob,
      thumb: thumbBlob,
      width: full.width,
      height: full.height
    };
    if (source.close) source.close();
    return out;
  }

  const objectUrls = new Set();
  function makeUrl(blob) {
    if (!blob) return '';
    const url = URL.createObjectURL(blob);
    objectUrls.add(url);
    return url;
  }
  function releaseUrl(url) {
    if (url && objectUrls.has(url)) {
      URL.revokeObjectURL(url);
      objectUrls.delete(url);
    }
  }

  /* -------------------------------------------------------------- helpers */

  const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  function displayTitle(work) {
    const primary = lang === 'ar'
      ? (work.titleAr || work.titleEn)
      : (work.titleEn || work.titleAr);
    return primary || t('noPhoto');
  }

  function secondaryTitle(work) {
    if (lang === 'ar') return work.titleAr && work.titleEn ? work.titleEn : '';
    return work.titleEn && work.titleAr ? work.titleAr : '';
  }

  function formatPrice(work) {
    const raw = String(work.price == null ? '' : work.price).trim();
    if (!raw) return '';
    const numeric = raw.replace(/[^\d.]/g, '');
    let shown = raw;
    if (numeric && /^\d+(\.\d+)?$/.test(numeric)) {
      const n = Number(numeric);
      if (Number.isFinite(n)) {
        try {
          // Latin digits on purpose: this catalogue is read in Cairo and in London.
          shown = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 }).format(n);
        } catch (err) { shown = numeric; }
      }
    }
    const currency = work.currency || 'EGP';
    return lang === 'ar' ? shown + ' ' + currency : currency + ' ' + shown;
  }

  function statusLabel(status) {
    return t(status) || status;
  }

  function uid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'w-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /* ---------------------------------------------------------------- state */

  const state = {
    works: [],
    filter: 'all',
    query: '',
    printMode: 'one',
    editingId: null,
    pendingPhoto: null,   // { blob, thumb, width, height }
    keepPhoto: false,
    sampleCount: 0
  };

  function visibleWorks() {
    const q = normalize(state.query);
    return state.works.filter((work) => {
      if (state.filter !== 'all' && work.status !== state.filter) return false;
      if (!q) return true;
      const haystack = normalize([work.titleAr, work.titleEn, work.medium, work.note, work.year].join(' '));
      const tokens = haystack ? haystack.split(' ') : [];
      return q.split(' ').every((part) => tokens.some((token) => (
        token === part || (part.length >= 2 && token.indexOf(part) === 0)
      )));
    });
  }

  /* --------------------------------------------------------------- render */

  function renderChips() {
    const counts = { all: state.works.length };
    STATUSES.forEach((s) => { counts[s] = 0; });
    state.works.forEach((w) => { if (counts[w.status] != null) counts[w.status] += 1; });

    const chips = $('#chips');
    chips.innerHTML = '';
    ['all'].concat(STATUSES).forEach((key) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.dataset.filter = key;
      btn.setAttribute('aria-pressed', String(state.filter === key));
      btn.innerHTML = '<span>' + (key === 'all' ? t('all') : statusLabel(key)) + '</span>' +
        '<span class="n">' + (counts[key] || 0) + '</span>';
      chips.appendChild(btn);
    });
  }

  function renderGrid() {
    const grid = $('#grid');
    const works = visibleWorks();

    Array.from(grid.querySelectorAll('img')).forEach((img) => releaseUrl(img.src));

    grid.innerHTML = '';
    works.forEach((work) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card';
      card.dataset.id = work.id;

      const media = document.createElement('span');
      media.className = 'card-media';
      const source = work.thumb || work.blob;
      if (source) {
        const img = document.createElement('img');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = work.titleAr || work.titleEn || '';
        img.src = makeUrl(source);
        media.appendChild(img);
      } else {
        media.classList.add('is-empty');
        media.textContent = t('noImage');
      }
      card.appendChild(media);

      const title = document.createElement('p');
      title.className = 'card-title';
      title.textContent = displayTitle(work);
      const second = secondaryTitle(work);
      if (second) {
        const en = document.createElement('span');
        en.className = 'en';
        en.textContent = second;
        title.appendChild(en);
      }
      card.appendChild(title);

      const meta = document.createElement('p');
      meta.className = 'card-meta';
      const bits = [];
      if (work.year) bits.push(String(work.year));
      if (work.medium) bits.push(work.medium);
      bits.forEach((bit, index) => {
        if (index) {
          const dot = document.createElement('span');
          dot.className = 'dot';
          dot.textContent = '·';
          meta.appendChild(dot);
        }
        const span = document.createElement('span');
        span.textContent = bit;
        meta.appendChild(span);
      });
      if (bits.length) card.appendChild(meta);

      const tags = document.createElement('p');
      tags.className = 'card-tags';
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.dataset.status = work.status || 'studio';
      tag.textContent = statusLabel(work.status || 'studio');
      tags.appendChild(tag);
      if (work.sample) {
        const sampleTag = document.createElement('span');
        sampleTag.className = 'tag sample';
        sampleTag.textContent = t('sample');
        tags.appendChild(sampleTag);
      }
      card.appendChild(tags);

      grid.appendChild(card);
    });

    const empty = $('#emptyState');
    if (!works.length) {
      empty.hidden = false;
      const filtered = state.works.length > 0;
      $('#emptyTitle').textContent = filtered ? t('emptyFilterTitle') : t('emptyTitle');
      $('#emptyBody').textContent = filtered ? t('emptyFilterBody') : t('emptyBody');
      $('#emptyAddBtn').hidden = filtered;
    } else {
      empty.hidden = true;
    }

    $('#countLabel').textContent = worksCount(works.length) +
      (works.length !== state.works.length ? ' / ' + worksCount(state.works.length) : '');

    renderChips();
    schedulePrintBuild();
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-ar', lang === 'ar');

    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $('#langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
    document.title = lang === 'ar' ? 'دفتر المرسم · Studio Ledger' : 'Studio Ledger · دفتر المرسم';

    const statusSelect = $('#fStatus');
    const current = statusSelect.value;
    statusSelect.innerHTML = '';
    STATUSES.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = statusLabel(s);
      statusSelect.appendChild(opt);
    });
    if (current) statusSelect.value = current;

    renderGrid();
  }

  /* ---------------------------------------------------------------- editor */

  const editorDialog = () => $('#editorDialog');

  function setPhotoPreview(prepared) {
    const frame = $('#photoFrame');
    const img = $('#photoPreview');
    const hint = $('#photoHint');
    if (prepared) {
      releaseUrl(img.src);
      img.src = makeUrl(prepared.thumb || prepared.blob);
      img.hidden = false;
      hint.hidden = true;
      frame.classList.add('has-image');
      $('#clearPhotoBtn').hidden = false;
    } else {
      releaseUrl(img.src);
      img.removeAttribute('src');
      img.hidden = true;
      hint.hidden = false;
      frame.classList.remove('has-image');
      $('#clearPhotoBtn').hidden = true;
    }
  }

  function openEditor(work) {
    const form = $('#editorForm');
    form.reset();
    state.pendingPhoto = null;
    state.keepPhoto = false;
    state.editingId = work ? work.id : null;

    $('#editorHeading').textContent = work ? t('editWork') : t('newWork');
    $('#deleteBtn').hidden = !work;

    $('#fTitleAr').value = work ? (work.titleAr || '') : '';
    $('#fTitleEn').value = work ? (work.titleEn || '') : '';
    $('#fYear').value = work && work.year ? work.year : '';
    $('#fDims').value = work ? (work.dimensions || '') : '';
    $('#fMedium').value = work ? (work.medium || '') : '';
    $('#fPrice').value = work ? (work.price || '') : '';
    $('#fCurrency').value = work ? (work.currency || settings.currency) : settings.currency;
    $('#fStatus').value = work ? (work.status || 'studio') : 'studio';
    $('#fNote').value = work ? (work.note || '') : '';

    if (work && (work.thumb || work.blob)) {
      setPhotoPreview({ blob: work.blob, thumb: work.thumb });
      state.keepPhoto = true;
    } else {
      setPhotoPreview(null);
    }

    if (typeof editorDialog().showModal === 'function') editorDialog().showModal();
    else editorDialog().setAttribute('open', '');

    setTimeout(() => { $('#fTitleAr').focus(); }, 60);
  }

  function closeEditor() {
    if (editorDialog().open) editorDialog().close();
    else editorDialog().removeAttribute('open');
    setPhotoPreview(null);
    state.pendingPhoto = null;
    state.editingId = null;
  }

  async function handlePhotoPick(file) {
    if (!file) return;
    if (!/^image\//.test(file.type)) { toast(t('restoreFail')); return; }
    toast(t('processing'));
    try {
      const prepared = await preparePhoto(file);
      state.pendingPhoto = prepared;
      state.keepPhoto = true;
      setPhotoPreview(prepared);
      $('#toast').hidden = true;
    } catch (err) {
      console.error(err);
      toast(t('restoreFail'));
    }
  }

  async function saveFromForm(event) {
    event.preventDefault();
    const titleAr = $('#fTitleAr').value.trim();
    const titleEn = $('#fTitleEn').value.trim();
    if (!titleAr && !titleEn) {
      toast(t('needTitle'));
      $('#fTitleAr').focus();
      return;
    }

    const existing = state.editingId ? state.works.find((w) => w.id === state.editingId) : null;
    const now = Date.now();
    const work = existing ? Object.assign({}, existing) : {
      id: uid(),
      createdAt: now,
      blob: null,
      thumb: null,
      width: null,
      height: null,
      sample: false
    };

    work.titleAr = titleAr;
    work.titleEn = titleEn;
    work.year = $('#fYear').value ? Number($('#fYear').value) : '';
    work.dimensions = $('#fDims').value.trim();
    work.medium = $('#fMedium').value.trim();
    work.price = $('#fPrice').value.trim();
    work.currency = $('#fCurrency').value;
    work.status = $('#fStatus').value || 'studio';
    work.note = $('#fNote').value.trim();
    work.updatedAt = now;

    if (state.pendingPhoto) {
      work.blob = state.pendingPhoto.blob;
      work.thumb = state.pendingPhoto.thumb;
      work.width = state.pendingPhoto.width;
      work.height = state.pendingPhoto.height;
    } else if (!state.keepPhoto) {
      work.blob = null;
      work.thumb = null;
      work.width = null;
      work.height = null;
    }
    if (work.sample && state.pendingPhoto) work.sample = false;

    try {
      await putWork(work);
    } catch (err) {
      console.error(err);
      toast(lang === 'ar' ? 'تعذّر الحفظ: المساحة ممتلئة؟' : 'Could not save. Storage full?');
      return;
    }

    closeEditor();
    await refresh();
    toast(t('saved'));
  }

  async function removeCurrentWork() {
    if (!state.editingId) return;
    if (!window.confirm(t('confirmDelete'))) return;
    const id = state.editingId;
    closeEditor();
    await deleteWorkRow(id);
    await refresh();
    toast(t('deleted'));
  }

  /* ------------------------------------------------------------- settings */

  const settings = { artist: '', contact: '', currency: 'EGP' };

  async function loadSettings() {
    const saved = await getMeta('settings', null);
    if (saved && typeof saved === 'object') {
      settings.artist = saved.artist || '';
      settings.contact = saved.contact || '';
      settings.currency = saved.currency || 'EGP';
    }
  }

  function openSettings() {
    $('#sArtist').value = settings.artist;
    $('#sContact').value = settings.contact;
    $('#sCurrency').value = settings.currency;
    updateStorageLine();
    const dlg = $('#settingsDialog');
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
  }

  async function saveSettings(event) {
    event.preventDefault();
    settings.artist = $('#sArtist').value.trim();
    settings.contact = $('#sContact').value.trim();
    settings.currency = $('#sCurrency').value;
    await setMeta('settings', settings);
    const dlg = $('#settingsDialog');
    if (dlg.open) dlg.close(); else dlg.removeAttribute('open');
    schedulePrintBuild();
    toast(t('saved'));
  }

  async function updateStorageLine() {
    const line = $('#storageLine');
    if (!line) return;
    let text = '—';
    if (navigator.storage && navigator.storage.estimate) {
      try {
        const est = await navigator.storage.estimate();
        const used = est.usage || 0;
        const mb = used / (1024 * 1024);
        text = (mb < 1 ? mb.toFixed(2) : mb.toFixed(1)) + ' MB';
        if (est.quota) text += ' / ' + Math.round(est.quota / (1024 * 1024)) + ' MB';
      } catch (err) { /* keep dash */ }
    }
    line.textContent = text;
  }

  /* --------------------------------------------------------------- backup */

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  function base64ToBlob(b64, type) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: type || 'image/jpeg' });
  }

  async function backup() {
    const payload = { app: 'studio-ledger', version: 1, exportedAt: new Date().toISOString(), settings: settings, works: [] };
    for (const work of state.works) {
      const copy = Object.assign({}, work);
      if (work.blob) copy.blob = { type: work.blob.type, data: await blobToBase64(work.blob) };
      if (work.thumb) copy.thumb = { type: work.thumb.type, data: await blobToBase64(work.thumb) };
      payload.works.push(copy);
    }
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'studio-ledger-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function restore(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      if (!data || !Array.isArray(data.works)) throw new Error('bad file');
      for (const row of data.works) {
        const work = Object.assign({}, row);
        work.id = work.id || uid();
        work.createdAt = work.createdAt || Date.now();
        if (work.blob && work.blob.data) work.blob = base64ToBlob(work.blob.data, work.blob.type);
        if (work.thumb && work.thumb.data) work.thumb = base64ToBlob(work.thumb.data, work.thumb.type);
        await putWork(work);
      }
      if (data.settings) {
        settings.artist = data.settings.artist || settings.artist;
        settings.contact = data.settings.contact || settings.contact;
        settings.currency = data.settings.currency || settings.currency;
        await setMeta('settings', settings);
      }
      await refresh();
      toast(t('restoreDone'));
    } catch (err) {
      console.error(err);
      toast(t('restoreFail'));
    }
  }

  /* ------------------------------------------------------------- examples */

  function paintSample(kind) {
    const W = 1400;
    const H = 1050;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const palettes = {
      1: ['#e8d9c3', '#c9714b', '#7d3b2a', '#f2ead9'],
      2: ['#dfe3e6', '#3f5a6b', '#8fa6b3', '#f0f2f3'],
      3: ['#efe6cf', '#b08b3e', '#4b4234', '#f7f1e2'],
      4: ['#e6e4e0', '#8d8a84', '#2f2e2c', '#f6f5f3']
    };
    const pal = palettes[kind] || palettes[1];

    ctx.fillStyle = pal[0];
    ctx.fillRect(0, 0, W, H);

    // A quiet abstract composition, deliberately simple: nothing that could
    // be mistaken for one of the artist's paintings.
    ctx.globalAlpha = 0.92;
    if (kind === 1) {
      ctx.fillStyle = pal[1];
      ctx.fillRect(W * 0.12, H * 0.16, W * 0.44, H * 0.68);
      ctx.fillStyle = pal[2];
      ctx.beginPath();
      ctx.arc(W * 0.72, H * 0.44, H * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal[3];
      ctx.fillRect(W * 0.6, H * 0.68, W * 0.28, H * 0.14);
    } else if (kind === 2) {
      for (let i = 0; i < 6; i += 1) {
        ctx.fillStyle = i % 2 ? pal[1] : pal[2];
        ctx.globalAlpha = 0.18 + i * 0.08;
        ctx.fillRect(W * (0.08 + i * 0.02), H * (0.12 + i * 0.1), W * 0.84, H * 0.055);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = pal[3];
      ctx.fillRect(0, H * 0.78, W, H * 0.22);
    } else if (kind === 3) {
      ctx.strokeStyle = pal[2];
      ctx.lineWidth = 26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(W * 0.16, H * 0.78);
      ctx.bezierCurveTo(W * 0.34, H * 0.24, W * 0.58, H * 0.86, W * 0.84, H * 0.3);
      ctx.stroke();
      ctx.fillStyle = pal[1];
      ctx.globalAlpha = 0.35;
      ctx.fillRect(W * 0.08, H * 0.08, W * 0.36, H * 0.36);
    } else {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, pal[0]);
      grad.addColorStop(1, pal[1]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = pal[2];
      ctx.fillRect(W * 0.22, H * 0.3, W * 0.56, H * 0.4);
      ctx.globalAlpha = 1;
      ctx.fillStyle = pal[3];
      ctx.fillRect(W * 0.44, H * 0.44, W * 0.12, H * 0.12);
    }
    ctx.globalAlpha = 1;
    return canvas;
  }

  async function seedSamples() {
    const seeded = await getMeta('seeded', false);
    if (seeded) return;
    const samples = [
      { titleAr: 'مثال ١: دراسة لونية', titleEn: 'Sample 1: Colour Study', year: 2024, medium: 'زيت على كانفاس', dimensions: '100 × 80 سم', price: '25,000', status: 'studio', note: 'عمل تجريبي للتوضيح فقط.' },
      { titleAr: 'مثال ٢: أفق', titleEn: 'Sample 2: Horizon', year: 2023, medium: 'أكريليك على كانفاس', dimensions: '120 × 90 سم', price: '32,000', status: 'exhibited', note: 'عمل تجريبي للتوضيح فقط.' },
      { titleAr: 'مثال ٣: خط', titleEn: 'Sample 3: Line', year: 2025, medium: 'فحم وحبر على ورق', dimensions: '70 × 50 سم', price: '12,000', status: 'sold', note: 'عمل تجريبي للتوضيح فقط.' },
      { titleAr: 'مثال ٤: مساحة', titleEn: 'Sample 4: Field', year: 2024, medium: 'زيت على كرتون', dimensions: '60 × 45 سم', price: '', status: 'gifted', note: 'عمل تجريبي للتوضيح فقط.' }
    ];

    for (let i = 0; i < samples.length; i += 1) {
      const canvas = paintSample(i + 1);
      const full = await canvasToBlob(canvas, 'image/jpeg', 0.85);
      const thumbCanvas = scaleCanvas(canvas, THUMB_EDGE);
      const thumb = await canvasToBlob(thumbCanvas, 'image/jpeg', 0.72);
      const now = Date.now() - (samples.length - i) * 1000;
      await putWork(Object.assign({
        id: uid(),
        createdAt: now,
        updatedAt: now,
        blob: full,
        thumb: thumb,
        width: canvas.width,
        height: canvas.height,
        currency: 'EGP',
        sample: true
      }, samples[i]));
    }
    await setMeta('seeded', true);
  }

  /* -------------------------------------------------------------- printing */

  let printUrls = [];

  function releasePrintUrls() {
    printUrls.forEach((url) => URL.revokeObjectURL(url));
    printUrls = [];
  }

  function printUrl(blob) {
    if (!blob) return '';
    const url = URL.createObjectURL(blob);
    printUrls.push(url);
    return url;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function coverPage(works) {
    const page = el('section', 'sheet-page cover-page');
    const top = el('div', 'cover-top', lang === 'ar' ? 'دفتر المرسم · Studio Ledger' : 'Studio Ledger · دفتر المرسم');

    const mid = el('div', 'cover-mid');
    const title = el('h1', 'cover-title', lang === 'ar' ? 'كتالوج أعمال' : 'Catalogue of works');
    const sub = el('p', 'cover-sub', lang === 'ar' ? 'Catalogue of works' : 'كتالوج أعمال');
    mid.appendChild(title);
    mid.appendChild(sub);
    if (settings.artist) mid.appendChild(el('p', 'cover-artist', settings.artist));

    const filterNote = state.filter === 'all' ? '' : ' · ' + statusLabel(state.filter);
    const count = worksCount(works.length) + filterNote;
    mid.appendChild(el('p', 'cover-meta', count));

    const foot = el('div', 'cover-foot');
    foot.appendChild(el('span', null, t('prepared') + ': ' + new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' })));
    if (settings.contact) foot.appendChild(el('span', null, settings.contact));

    page.appendChild(top);
    page.appendChild(mid);
    page.appendChild(foot);
    return page;
  }

  function captionBlock(work, cls) {
    const wrap = el('div', cls);
    const titleAr = el('p', 'cap-title-ar', work.titleAr || work.titleEn || '');
    titleAr.dir = 'rtl';
    wrap.appendChild(titleAr);

    if (work.titleAr && work.titleEn) {
      wrap.appendChild(el('p', 'cap-title-en', work.titleEn));
    }

    const meta = el('p', 'cap-meta');
    meta.dir = 'rtl';
    const bits = [];
    if (work.year) bits.push(String(work.year));
    if (work.medium) bits.push(work.medium);
    if (work.dimensions) bits.push(work.dimensions);
    bits.forEach((bit, index) => {
      if (index) meta.appendChild(el('span', 'sep', '·'));
      meta.appendChild(el('span', null, bit));
    });
    if (bits.length) wrap.appendChild(meta);

    const price = formatPrice(work);
    const line = el('p', 'cap-price');
    line.dir = 'rtl';
    if (work.status === 'sold' || work.status === 'gifted') {
      line.textContent = (lang === 'ar' ? 'غير معروض للبيع · ' : 'Not for sale · ') + statusLabel(work.status);
    } else if (price) {
      line.textContent = (lang === 'ar' ? 'السعر: ' : 'Price: ') + price;
    } else {
      line.textContent = lang === 'ar' ? 'السعر عند الطلب' : 'Price on request';
    }
    wrap.appendChild(line);

    if (work.note) {
      const note = el('p', 'cap-note', work.note);
      note.dir = 'rtl';
      wrap.appendChild(note);
    }
    return wrap;
  }

  function workPage(work) {
    const page = el('section', 'sheet-page work-page');
    const figure = el('figure', 'work-figure');
    const imageWrap = el('div', 'work-image');
    if (work.blob) {
      const img = document.createElement('img');
      img.src = printUrl(work.blob);
      img.alt = work.titleAr || work.titleEn || '';
      imageWrap.appendChild(img);
    } else {
      imageWrap.appendChild(el('p', 'print-empty', t('noImage')));
    }
    figure.appendChild(imageWrap);
    figure.appendChild(captionBlock(work, 'work-caption'));
    page.appendChild(figure);
    return page;
  }

  function gridPage(works, index, total) {
    const page = el('section', 'sheet-page grid-page');
    const head = el('div', 'grid-head');
    head.appendChild(el('span', null, settings.artist || (lang === 'ar' ? 'دفتر المرسم' : 'Studio Ledger')));
    head.appendChild(el('span', 'counter', String(index + 1) + ' / ' + String(total)));
    page.appendChild(head);

    const body = el('div', 'grid-body');
    works.forEach((work) => {
      const cell = el('div', 'grid-cell');
      const imageWrap = el('div', 'grid-cell-image');
      if (work.blob) {
        const img = document.createElement('img');
        img.src = printUrl(work.blob);
        img.alt = work.titleAr || work.titleEn || '';
        imageWrap.appendChild(img);
      } else {
        imageWrap.appendChild(el('p', 'print-empty', t('noImage')));
      }
      cell.appendChild(imageWrap);
      cell.appendChild(captionBlock(work, 'grid-cell-caption'));
      body.appendChild(cell);
    });
    page.appendChild(body);
    return page;
  }

  let printBuildTimer = null;
  function schedulePrintBuild() {
    clearTimeout(printBuildTimer);
    printBuildTimer = setTimeout(() => { buildPrintDom(); }, 400);
  }

  function buildPrintDom() {
    const root = $('#printRoot');
    const works = visibleWorks();
    releasePrintUrls();
    root.innerHTML = '';
    if (!works.length) return;
    root.appendChild(coverPage(works));
    if (state.printMode === 'grid') {
      const perPage = 4;
      const pages = [];
      for (let i = 0; i < works.length; i += perPage) pages.push(works.slice(i, i + perPage));
      pages.forEach((chunk, index) => root.appendChild(gridPage(chunk, index, pages.length)));
    } else {
      works.forEach((work) => root.appendChild(workPage(work)));
    }
    return works.length;
  }

  async function printCatalogue() {
    const works = visibleWorks();
    if (!works.length) { toast(t('nothingToPrint')); return; }
    buildPrintDom();

    const images = Array.from($('#printRoot').querySelectorAll('img'));
    await Promise.all(images.map((img) => (img.complete && img.naturalWidth
      ? Promise.resolve()
      : new Promise((resolve) => { img.onload = resolve; img.onerror = resolve; }))));
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (err) { /* ignore */ }
    }

    window.print();
    setTimeout(releasePrintUrls, 60000);
  }

  /* ------------------------------------------------------------------ init */

  async function refresh() {
    state.works = await getAllWorks();
    state.sampleCount = state.works.filter((w) => w.sample).length;
    $('#samplesBanner').hidden = state.sampleCount === 0;
    renderGrid();
  }

  async function removeSamples() {
    const samples = state.works.filter((w) => w.sample);
    for (const work of samples) {
      await deleteWorkRow(work.id);
    }
    await refresh();
  }

  function wireEvents() {
    $('#addBtn').addEventListener('click', () => openEditor(null));
    $('#emptyAddBtn').addEventListener('click', () => openEditor(null));
    $('#settingsBtn').addEventListener('click', openSettings);

    $('#langBtn').addEventListener('click', async () => {
      lang = lang === 'ar' ? 'en' : 'ar';
      await setMeta('lang', lang);
      applyLanguage();
      if (state.works.length) schedulePrintBuild();
    });

    $('#chips').addEventListener('click', (event) => {
      const chip = event.target.closest('.chip');
      if (!chip) return;
      state.filter = chip.dataset.filter;
      renderGrid();
    });

    let searchTimer = null;
    $('#searchInput').addEventListener('input', (event) => {
      const value = event.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = value;
        renderGrid();
      }, 120);
    });

    $$('.seg').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.printMode = btn.dataset.mode;
        $$('.seg').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        buildPrintDom();
      });
    });

    $('#printBtn').addEventListener('click', printCatalogue);

    $('#grid').addEventListener('click', (event) => {
      const card = event.target.closest('.card');
      if (!card) return;
      const work = state.works.find((w) => w.id === card.dataset.id);
      if (work) openEditor(work);
    });

    // editor
    $('#editorForm').addEventListener('submit', saveFromForm);
    $('#deleteBtn').addEventListener('click', removeCurrentWork);
    $('#photoFrame').addEventListener('click', () => $('#photoInput').click());
    $('#pickPhotoBtn').addEventListener('click', () => $('#photoInput').click());
    $('#photoInput').addEventListener('change', (event) => {
      const file = event.target.files && event.target.files[0];
      handlePhotoPick(file);
      event.target.value = '';
    });
    $('#clearPhotoBtn').addEventListener('click', () => {
      state.pendingPhoto = null;
      state.keepPhoto = false;
      setPhotoPreview(null);
    });

    // settings
    $('#settingsForm').addEventListener('submit', saveSettings);
    $('#backupBtn').addEventListener('click', backup);
    $('#restoreBtn').addEventListener('click', () => $('#restoreInput').click());
    $('#restoreInput').addEventListener('change', (event) => {
      const file = event.target.files && event.target.files[0];
      restore(file);
      event.target.value = '';
    });

    // samples banner
    $('#removeSamplesBtn').addEventListener('click', removeSamples);
    $('#keepSamplesBtn').addEventListener('click', () => { $('#samplesBanner').hidden = true; });

    // close buttons + backdrop
    $$('[data-close]').forEach((btn) => btn.addEventListener('click', (event) => {
      const dlg = event.target.closest('dialog');
      if (dlg === editorDialog()) closeEditor();
      else if (dlg) dlg.close();
    }));
    $$('dialog.sheet').forEach((dlg) => {
      dlg.addEventListener('click', (event) => {
        if (event.target === dlg) {
          if (dlg === editorDialog()) closeEditor(); else dlg.close();
        }
      });
      dlg.addEventListener('cancel', (event) => {
        if (dlg === editorDialog()) { event.preventDefault(); closeEditor(); }
      });
    });

    // sticky top bar hairline
    const topbar = $('.topbar');
    const onScroll = () => topbar.classList.toggle('is-stuck', window.scrollY > 6);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // keyboard: n = new work, / = search
    document.addEventListener('keydown', (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if (typing) return;
      if (event.key === 'n' || event.key === 'ن') { event.preventDefault(); openEditor(null); }
      if (event.key === '/') { event.preventDefault(); $('#searchInput').focus(); }
    });
  }

  async function init() {
    lang = await getMeta('lang', 'ar');
    if (lang !== 'ar' && lang !== 'en') lang = 'ar';
    await loadSettings();
    await openDB();
    await seedSamples();
    wireEvents();
    applyLanguage();
    await refresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
