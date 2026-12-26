/* ══════════════════════════════════════════════════════════════════════
   صورة الفورمة الورقية (الدرفت) — صورة لكل تبويب لوحده
   • الصورة بتتحفظ في IndexedDB (مش في السجل) عشان حجمها كبير، وفهرس صغير
     في localStorage بيقول أي عينة عندها صورة وأي تبويب.
   • كمبيوتر: لوحة ثابتة على جنب التبويب فيها الصورة، بتكبر بالضغط عليها،
     وبتحجز مساحتها جنب خانات الإدخال.
   • موبايل: زرار عائم يفتح الصورة فوق الشاشة وهو بيدخل الأرقام.
   • مفيش أي قراءة أوتوماتيك للأرقام — الصورة للعين بس.

   ملف مستقل — لا يعدّل أي ملف تاني.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var DB = 'elk_draft_photos', STORE = 'ph', IDX_KEY = 'elk_draft_photos_idx_v1';
  var DOCK_KEY = 'elk_photo_dock_state';
  var TABS = ['D6913', 'D422', 'D4318', 'SoilClass', 'D1557', 'D2216', 'D854', 'CBR', 'SandCone', 'D3080', 'BoringLog', 'MultiBH'];
  var TAB_LABEL = {
    D6913: 'التدرج D6913', D422: 'الهيدروميتر D7928', D4318: 'أتربرج D4318', SoilClass: 'التصنيف D2487',
    D1557: 'الدمك D1557', D2216: 'المحتوى المائي D2216', D854: 'الكثافة النوعية D854',
    CBR: 'CBR D1883', SandCone: 'الساند كون D1556', D3080: 'القص المباشر D3080', BoringLog: 'سجل الجسات BH Log', MultiBH: 'مقارنة جسات Multi-BH'
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function cleanCode(v) {
    v = String(v == null ? '' : v).trim();
    return (v === '\u2014' || v === '-' || v === '') ? '' : v;
  }
  function code() {
    /* 1) الشريط اللي محمد شايفه في التبويب الحالي (سجل العينات) */
    var t = tab(), sec = t ? $('section' + t) : null;
    var sc = (sec || document).querySelector('.sr-strip-code');
    var v = sc ? cleanCode(sc.textContent) : '';
    if (v) return v;
    /* 2) الخانة العامة المخفية */
    var g = $('gpi_sampleId');
    v = g ? cleanCode(g.value) : '';
    if (v) return v;
    /* 3) خانة كود العينة جوه التبويب نفسه */
    var ids = ['sampleId', 'proctor_sampleId', 'd4318_sampleId', 'd2216_sampleId', 'cbr_sampleId',
      'tx_D422_sample', 'tx_D854_sample', 'tx_SandCone_sample', 'ds_sample', 'tx_D2166_sample'];
    for (var i = 0; i < ids.length; i++) { var e = $(ids[i]); if (e) { v = cleanCode(e.value); if (v) return v; } }
    /* 4) أي شريط ظاهر على الشاشة */
    var all = document.querySelectorAll('.sr-strip-code');
    for (var j = 0; j < all.length; j++) {
      var el = all[j];
      if (!el.offsetParent) continue;
      v = cleanCode(el.textContent); if (v) return v;
    }
    return '';
  }
  function tab() {
    try { if (typeof currentTab !== 'undefined' && currentTab) return currentTab; } catch (e) {}
    return window.currentTab || '';
  }
  function key(c, t) { return c + '|' + t; }

  /* ── فهرس صغير في localStorage ── */
  function idx() { try { var o = JSON.parse(localStorage.getItem(IDX_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function idxSet(o) { try { localStorage.setItem(IDX_KEY, JSON.stringify(o)); } catch (e) {} }

  /* ── التخزين في IndexedDB ── */
  function dbOpen() {
    return new Promise(function (res) {
      try {
        if (!window.indexedDB) return res(null);
        var r = indexedDB.open(DB, 1);
        r.onupgradeneeded = function () { try { r.result.createObjectStore(STORE); } catch (e) {} };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { res(null); };
        r.onblocked = function () { res(null); };
      } catch (e) { res(null); }
    });
  }
  function dbPut(k, rec) {
    return dbOpen().then(function (db) {
      return new Promise(function (res) {
        if (!db) return res(false);
        try {
          var t = db.transaction(STORE, 'readwrite'); t.objectStore(STORE).put(rec, k);
          t.oncomplete = function () { res(true); }; t.onerror = function () { res(false); }; t.onabort = function () { res(false); };
        } catch (e) { res(false); }
      });
    });
  }
  function dbGet(k) {
    return dbOpen().then(function (db) {
      return new Promise(function (res) {
        if (!db) return res(null);
        try {
          var q = db.transaction(STORE, 'readonly').objectStore(STORE).get(k);
          q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { res(null); };
        } catch (e) { res(null); }
      });
    });
  }
  function dbDel(k) {
    return dbOpen().then(function (db) {
      return new Promise(function (res) {
        if (!db) return res(false);
        try {
          var t = db.transaction(STORE, 'readwrite'); t.objectStore(STORE).delete(k);
          t.oncomplete = function () { res(true); }; t.onerror = function () { res(false); };
        } catch (e) { res(false); }
      });
    });
  }

  /* ── ضغط الصورة قبل الحفظ ── */
  function compress(file, maxSide, q) {
    return new Promise(function (res) {
      try {
        var url = URL.createObjectURL(file), img = new Image();
        img.onload = function () {
          try {
            var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
            var s = Math.min(1, maxSide / Math.max(w, h));
            w = Math.round(w * s); h = Math.round(h * s);
            var c = document.createElement('canvas'); c.width = w; c.height = h;
            c.getContext('2d').drawImage(img, 0, 0, w, h);
            var data = c.toDataURL('image/jpeg', q);
            URL.revokeObjectURL(url);
            res({ data: data, w: w, h: h });
          } catch (e) { URL.revokeObjectURL(url); res(null); }
        };
        img.onerror = function () { URL.revokeObjectURL(url); res(null); };
        img.src = url;
      } catch (e) { res(null); }
    });
  }

  function toast(msg, color) {
    try { if (typeof showJSONToast === 'function') { showJSONToast(msg, color || '#3a5a8c'); return; } } catch (e) {}
    var t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;bottom:44px;left:50%;transform:translateX(-50%);background:' + (color || '#3a5a8c') +
      ';color:#fff;padding:10px 22px;border-radius:24px;font:700 .84rem Cairo,sans-serif;z-index:2147483000;box-shadow:0 6px 22px rgba(0,0,0,.28)';
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800);
  }

  /* ── فتح ملف الصورة ── */
  /* mode: 'file' = من الجهاز · 'camera' = تصوير بالكاميرا (capture) */
  function pick(mode) {
    if (!code()) { toast('اكتب كود العينة الأول (من شريط السجل فوق التبويب) وبعدها علّق صورة الفورمة', '#b05a00'); return; }
    var inp = $('elkPhotoInput');
    if (!inp) {
      inp = document.createElement('input');
      inp.type = 'file'; inp.id = 'elkPhotoInput'; inp.accept = 'image/*';
      /* مخفي بالعين بس مش display:none — سفاري على الآيفون بيرفض يفتح الكاميرا/الملفات من input مخفي */
      inp.setAttribute('aria-hidden', 'true');
      inp.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;';
      inp.addEventListener('change', onPick);
      document.body.appendChild(inp);
    }
    if (mode === 'camera') inp.setAttribute('capture', 'environment');
    else inp.removeAttribute('capture');
    inp.value = '';
    inp.click();
  }
  /* الموبايل: الكاميرا على طول. الكمبيوتر: اختيار ملف، ولو عايز الكاميرا زرار لوحده */
  function pickDefault() { pick(isMobile() ? 'camera' : 'file'); }
  function onPick(ev) {
    var f = ev.target.files && ev.target.files[0];
    if (!f) return;
    var c = code(), t = tab();
    if (!c) { toast('مفيش كود عينة', '#b05a00'); return; }
    if (TABS.indexOf(t) < 0) { toast('التبويب ده مش تبويب اختبار', '#b05a00'); return; }
    toast('بضغط الصورة…');
    compress(f, 1700, 0.72).then(function (res) {
      if (!res || !res.data) { toast('الصورة مش اتقريت — جرب صورة تانية', '#b05a00'); return; }
      return dbPut(key(c, t), { code: c, tab: t, data: res.data, w: res.w, h: res.h, ts: Date.now(), name: f.name || '' })
        .then(function (ok) {
          if (!ok) { toast('المتصفح مش قادر يحفظ الصورة — جرّب صورة أصغر', '#b05a00'); return; }
          var o = idx(); o[key(c, t)] = { ts: Date.now(), name: f.name || '', w: res.w, h: res.h };
          idxSet(o);
          toast('اتعلقت صورة فورمة ' + (TAB_LABEL[t] || t) + ' بالعينة ' + c, '#2e7d4f');
          render();
          try { if (window.SAMPLES && SAMPLES.render) SAMPLES.render(); } catch (e) {}
        });
    });
  }

  function has(c, t) { return !!idx()[key(c, t)]; }
  function countFor(c) {
    var o = idx(), n = 0, tabs = [];
    Object.keys(o).forEach(function (k) {
      var p = k.split('|');
      if (p[0] === c) { n++; tabs.push(p[1]); }
    });
    return { n: n, tabs: tabs };
  }
  function tabsWithPhoto(c) { return countFor(c).tabs; }

  /* ── الصورة المكبرة ── */
  /* عارض صورة بحجم الشاشة: تكبير لحد 4x، تحريك، تدوير، وإغلاق واضح — لقراءة أرقام الفورمة */
  function modal(title, src) {
    var m = $('elkPhotoModal');
    if (!m) {
      m = document.createElement('div'); m.id = 'elkPhotoModal'; m.className = 'elk-ph-modal no-print';
      document.body.appendChild(m);
    }
    m.innerHTML =
      '<div class="elk-ph-mbox">' +
        '<div class="elk-ph-mhead"><b>' + esc(title) + '</b><span class="elk-ph-mzoom" id="elkPhZoom">100%</span>' +
          '<button type="button" data-act="out" title="تصغير">−</button>' +
          '<button type="button" data-act="in" title="تكبير">+</button>' +
          '<button type="button" data-act="rot" title="تدوير">⟳</button>' +
          '<button type="button" data-act="fit" title="ملاءمة">ملاءمة</button>' +
          '<button type="button" data-act="close" class="elk-ph-mclose" title="إغلاق">إغلاق ✕</button></div>' +
        '<div class="elk-ph-mbody" id="elkPhBody"><img id="elkPhImg" src="' + src + '" alt=""></div>' +
      '</div>';
    var body = m.querySelector('#elkPhBody'), img = m.querySelector('#elkPhImg'), zl = m.querySelector('#elkPhZoom');
    var sc = 1, rot = 0, tx = 0, ty = 0, drag = null, pinch = null;
    function apply() {
      img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + sc + ') rotate(' + rot + 'deg)';
      zl.textContent = Math.round(sc * 100) + '%';
    }
    function zoom(f, cx, cy) {
      var ns = Math.min(4, Math.max(0.5, sc * f));
      if (cx != null) { var r = body.getBoundingClientRect(); tx = (tx + (r.width / 2 - cx)) * (ns / sc) - (r.width / 2 - cx); ty = (ty + (r.height / 2 - cy)) * (ns / sc) - (r.height / 2 - cy); }
      sc = ns; apply();
    }
    m.querySelectorAll('[data-act]').forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-act');
        if (a === 'in') zoom(1.35);
        else if (a === 'out') zoom(1 / 1.35);
        else if (a === 'rot') { rot = (rot + 90) % 360; apply(); }
        else if (a === 'fit') { sc = 1; rot = 0; tx = 0; ty = 0; apply(); }
        else if (a === 'close') { try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} m.remove(); }
      };
    });
    img.ondblclick = function () { if (sc > 1.2) { sc = 1; tx = 0; ty = 0; } else { sc = 2.4; } apply(); };
    body.addEventListener('wheel', function (e) { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY); }, { passive: false });
    body.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch' && pinch) return; drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty }; try { body.setPointerCapture(e.pointerId); } catch (x) {} });
    body.addEventListener('pointermove', function (e) {
      if (!drag) return;
      tx = drag.tx + (e.clientX - drag.x); ty = drag.ty + (e.clientY - drag.y); apply();
    });
    body.addEventListener('pointerup', function () { drag = null; });
    body.addEventListener('pointercancel', function () { drag = null; });
    var pts = {};
    body.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') pts[e.pointerId] = { x: e.clientX, y: e.clientY }; }, true);
    body.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'touch' || !pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) { zoom(d / pinch); }
        pinch = d; drag = null;
      }
    }, true);
    body.addEventListener('pointerup', function (e) { delete pts[e.pointerId]; if (Object.keys(pts).length < 2) pinch = null; }, true);
    m.addEventListener('click', function (e) { if (e.target === m) m.remove(); });
    /* شاشة كاملة لو المتصفح سامح، وإلا يفضل على مساحة الصفحة */
    try { if (m.requestFullscreen) { var pr = m.requestFullscreen(); if (pr && pr.catch) pr.catch(function () {}); } } catch (e) {}
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { m.remove(); document.removeEventListener('keydown', esc); } });
    apply();
  }

  function view(c, t) {
    dbGet(key(c, t)).then(function (rec) {
      if (!rec || !rec.data) { toast('مفيش صورة محفوظة للتبويب ده', '#b05a00'); return; }
      modal('صورة الفورمة — ' + (TAB_LABEL[t] || t) + ' · العينة ' + c, rec.data);
    });
  }

  /* كل صور العينة في نافذة واحدة */
  function viewSample(c) {
    var tabs = tabsWithPhoto(c);
    if (!tabs.length) { toast('مفيش صور فورمة للعينة ' + c, '#b05a00'); return; }
    Promise.all(tabs.map(function (t) { return dbGet(key(c, t)).then(function (r) { return { t: t, r: r }; }); }))
      .then(function (arr) {
        var m = $('elkPhotoModal');
        if (!m) { m = document.createElement('div'); m.id = 'elkPhotoModal'; m.className = 'elk-ph-modal no-print'; document.body.appendChild(m); }
        m.addEventListener('click', function (e) { if (e.target === m) m.remove(); });
        var body = arr.filter(function (x) { return x.r && x.r.data; }).map(function (x) {
          return '<div class="elk-ph-msheet"><div class="elk-ph-msheet-h"><b>' + esc(TAB_LABEL[x.t] || x.t) + '</b>' +
            '<button onclick="ELKPHOTO.del(\'' + esc(c) + '\',\'' + x.t + '\')">حذف</button></div>' +
            '<img src="' + x.r.data + '" alt=""></div>';
        }).join('');
        m.innerHTML = '<div class="elk-ph-mbox wide"><div class="elk-ph-mhead"><b>صور الفورمة — العينة ' + esc(c) + '</b>' +
          '<button onclick="document.getElementById(\'elkPhotoModal\').remove()">إغلاق</button></div>' +
          '<div class="elk-ph-mbody">' + body + '</div></div>';
      });
  }

  function del(c, t) {
    c = c || code(); t = t || tab();
    if (!c || !t) return;
    if (!confirm('حذف صورة فورمة ' + (TAB_LABEL[t] || t) + ' للعينة ' + c + '؟')) return;
    dbDel(key(c, t)).then(function () {
      var o = idx(); delete o[key(c, t)]; idxSet(o);
      var mm = $('elkPhotoModal'); if (mm) mm.remove();
      render();
      try { if (window.SAMPLES && SAMPLES.render) SAMPLES.render(); } catch (e) {}
      toast('اتحذفت صورة ' + (TAB_LABEL[t] || t), '#3a5a8c');
    });
  }

  /* ── اللوحة جنب خانات الإدخال ── */
  function dockState() { try { return localStorage.getItem(DOCK_KEY) || 'open'; } catch (e) { return 'open'; } }
  function setDockState(v) { try { localStorage.setItem(DOCK_KEY, v); } catch (e) {} }
  function isMobile() { return window.matchMedia('(max-width: 980px)').matches; }

  function ensureNodes() {
    if (!$('elkPhotoDock')) {
      var d = document.createElement('div'); d.id = 'elkPhotoDock'; d.className = 'no-print';
      document.body.appendChild(d);
    }
    if (!$('elkPhotoSheet')) {
      var s = document.createElement('div'); s.id = 'elkPhotoSheet'; s.className = 'no-print';
      document.body.appendChild(s);
    }
  }

  function hideAll() {
    ['elkPhotoDock', 'elkPhotoFab', 'elkPhotoSheet', 'elkPhotoBar'].forEach(function (id) { var e = $(id); if (e) e.style.display = 'none'; });
    document.body.classList.remove('elk-photo-dock', 'elk-photo-dock-empty');
  }

  function render() {
    try {
      ensureNodes();
      var t = tab(), c = code();
      if (TABS.indexOf(t) < 0) { hideAll(); return; }
      var k = c ? key(c, t) : '';
      var info = c ? idx()[k] : null;

      /* الشريط جوه التبويب على كل المقاسات — مفيش أي عنصر عايم */
      if (true) {
        document.body.classList.remove('elk-photo-dock', 'elk-photo-dock-empty');
        var dock0 = $('elkPhotoDock'); if (dock0) dock0.style.display = 'none';
        var fab0 = $('elkPhotoFab'); if (fab0) fab0.style.display = 'none';
        var sheet0 = $('elkPhotoSheet'); if (sheet0) sheet0.style.display = 'none';

        /* الزرار ثابت جوه تبويب إدخال البيانات — مش عايم على الشاشة */
        var sec = $('section' + t);
        if (!sec) { var b0 = $('elkPhotoBar'); if (b0) b0.style.display = 'none'; return; }
        var bar = $('elkPhotoBar');
        if (!bar) {
          bar = document.createElement('div');
          bar.id = 'elkPhotoBar'; bar.className = 'elk-ph-bar no-print';
          document.body.appendChild(bar);
        }
        var strip = sec.querySelector('.sr-strip');
        if (strip && strip.parentNode === sec) { if (bar.previousElementSibling !== strip || bar.parentNode !== sec) sec.insertBefore(bar, strip.nextSibling); }
        else if (bar.parentNode !== sec) { sec.insertBefore(bar, sec.firstChild); }
        bar.style.display = 'block';
        bar.innerHTML = '<div class="elk-ph-bh"><b>صورة الفورمة الورقية — ' + esc(TAB_LABEL[t] || t) + '</b>' +
            (c ? '<span class="elk-ph-bcode">' + esc(c) + '</span>' : '') + '</div>' +
          (c ? '' : '<div class="elk-ph-bnote">اكتب كود العينة في شريط السجل فوق، وبعدها علّق صورة الفورمة.</div>') +
          '<div class="elk-ph-brow">' +
            '<button class="elk-ph-bup" onclick="ELKPHOTO.pick(\'camera\')">صوّر بالكاميرا</button>' +
            '<button class="elk-ph-bup ghost" onclick="ELKPHOTO.pick(\'file\')">ارفع صورة من الجهاز</button>' +
          '</div>' +
          (info ? '<div class="elk-ph-bthumb"><img src="" alt="" onclick="ELKPHOTO.view(\'' + esc(c) + '\',\'' + t + '\')">' +
            '<div class="elk-ph-btb"><button onclick="ELKPHOTO.view(\'' + esc(c) + '\',\'' + t + '\')">تكبير الصورة</button>' +
            '<button class="danger" onclick="ELKPHOTO.del(\'' + esc(c) + '\',\'' + t + '\')">حذف</button></div></div>' : '');
        if (info) {
          dbGet(k).then(function (rec) {
            var im = bar.querySelector('.elk-ph-bthumb img');
            if (im && rec && rec.data) im.src = rec.data;
          });
        }
        return;
      }

      /* كمبيوتر */
      var fab2 = $('elkPhotoFab'); if (fab2) fab2.style.display = 'none';
      var sh = $('elkPhotoSheet'); if (sh) sh.style.display = 'none';
      /* لو الشاشة اتكبّرت من موبايل لسطح مكتب: الشريط اللي جوه التبويب يتشال، اللوحة الجانبية بس */
      var bar2 = $('elkPhotoBar'); if (bar2) { bar2.style.display = 'none'; }
      var dk = $('elkPhotoDock');
      if (!dk) return;
      dk.style.display = 'block';

      if (!c) {
        document.body.classList.add('elk-photo-dock', 'elk-photo-dock-empty');
        dk.className = 'elk-ph-dock empty';
        dk.innerHTML = '<div class="elk-ph-h">صورة الفورمة الورقية</div>' +
          '<div class="elk-ph-empty">اكتب كود العينة في شريط السجل فوق التبويب، وبعدها علّق صورة الفورمة بتاعة ' +
          esc(TAB_LABEL[t] || t) + '.</div>';
        return;
      }
      if (!info) {
        document.body.classList.add('elk-photo-dock', 'elk-photo-dock-empty');
        dk.className = 'elk-ph-dock empty';
        dk.innerHTML = '<div class="elk-ph-h">صورة الفورمة — ' + esc(TAB_LABEL[t] || t) + '</div>' +
          '<div class="elk-ph-empty">مفيش صورة معلّقة بالعينة <b>' + esc(c) + '</b> على التبويب ده.</div>' +
          '<button class="elk-ph-up" onclick="ELKPHOTO.pick(\'file\')">ارفع صورة من الجهاز</button>' +
          '<button class="elk-ph-up ghost" onclick="ELKPHOTO.pick(\'camera\')">صوّر بالكاميرا</button>';
        return;
      }
      if (dockState() === 'min') {
        document.body.classList.remove('elk-photo-dock', 'elk-photo-dock-empty');
        dk.className = 'elk-ph-dock min';
        dk.innerHTML = '<button class="elk-ph-mini" onclick="ELKPHOTO.dock(\'open\')" title="عرض صورة الفورمة">صورة الفورمة</button>';
        return;
      }
      document.body.classList.add('elk-photo-dock');
      document.body.classList.remove('elk-photo-dock-empty');
      dk.className = 'elk-ph-dock open';
      dk.innerHTML = '<div class="elk-ph-h"><b>صورة الفورمة — ' + esc(TAB_LABEL[t] || t) + '</b>' +
        '<button onclick="ELKPHOTO.dock(\'min\')" title="تصغير">تصغير</button></div>' +
        '<div class="elk-ph-code">العينة ' + esc(c) + '</div>' +
        '<div class="elk-ph-img"><img src="" alt=""></div>' +
        '<div class="elk-ph-foot">' +
        '<button class="wide" onclick="ELKPHOTO.pick(\'camera\')">صوّر بالكاميرا</button>' +
        '<button class="wide" onclick="ELKPHOTO.pick(\'file\')">ارفع صورة من الجهاز</button>' +
        '<button onclick="ELKPHOTO.view(\'' + esc(c) + '\',\'' + t + '\')">تكبير</button>' +
        '<button class="danger" onclick="ELKPHOTO.del(\'' + esc(c) + '\',\'' + t + '\')">حذف</button></div>';
      dbGet(k).then(function (rec) {
        var im = dk.querySelector('.elk-ph-img img');
        if (im && rec && rec.data) {
          im.src = rec.data;
          im.onclick = function () { modal('صورة الفورمة — ' + (TAB_LABEL[t] || t) + ' · العينة ' + c, rec.data); };
        }
      });
    } catch (e) {}
  }

  /* صورة الفورمة جوه التبويب نفسه بس (اللوحة/الزرار) — مفيش زرار في شريط بيانات العينة */

  var CSS = [
    /* لوحة الكمبيوتر */
    '.elk-ph-dock{position:fixed;left:12px;bottom:44px;z-index:9985;width:330px;max-height:calc(100vh - 150px);background:#fff;border:1px solid #cfdcee;border-radius:12px;box-shadow:0 10px 30px rgba(20,35,60,.18);display:flex;flex-direction:column;overflow:hidden;font-family:Cairo,sans-serif}',
    '.elk-ph-dock.empty{width:270px;padding:0 12px 12px}',
    '.elk-ph-dock.min{width:auto;padding:6px}',
    '.elk-ph-h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 11px;background:#eef3fb;border-bottom:1px solid #cfdcee;font-size:.8rem;color:#2f4b75;font-weight:800}',
    '.elk-ph-h button{background:#fff;color:#2f4b75;border:1px solid #cfdcee;border-radius:6px;padding:3px 9px;font:700 .72rem Cairo,sans-serif;cursor:pointer}',
    '.elk-ph-code{font-size:.7rem;color:#8b93a1;padding:5px 11px 0;direction:ltr;text-align:right}',
    '.elk-ph-img{overflow:auto;padding:7px}',
    '.elk-ph-img img{width:100%;border-radius:8px;display:block;cursor:zoom-in;border:1px solid #e3e9f2}',
    '.elk-ph-foot{display:flex;flex-wrap:wrap;gap:6px;padding:7px 9px;border-top:1px solid #e8eef7}',
    '.elk-ph-foot button{flex:1 1 40%;background:#eef3fb;color:#2f4b75;border:1px solid #cfdcee;border-radius:7px;padding:6px;font:700 .74rem Cairo,sans-serif;cursor:pointer}',
    '.elk-ph-foot button.danger{background:#fff;color:#b42318;border-color:#f3c2c2}',
    '.elk-ph-foot button.wide{flex:1 1 100%}',
    '.elk-ph-empty{font-size:.76rem;color:#6f6552;line-height:1.7;padding:10px 0 8px}',
    '.elk-ph-up{width:100%;background:#3a5a8c;color:#fff;border:none;border-radius:8px;padding:9px;font:700 .8rem Cairo,sans-serif;cursor:pointer;margin-top:6px}',
    '.elk-ph-up.ghost{background:#fff;color:#3a5a8c;border:1px solid #cfdcee}',
    '.elk-ph-mini{background:#eef3fb;color:#2f4b75;border:1px solid #cfdcee;border-radius:8px;padding:8px 12px;font:700 .78rem Cairo,sans-serif;cursor:pointer}',
    '@media(min-width:981px){body.elk-photo-dock #mainContent{padding-left:352px!important;box-sizing:border-box!important}body.elk-photo-dock #mainContent>*{max-width:100%}}',
    '@media(min-width:981px) and (max-width:1399px){body.elk-photo-dock #mainContent{padding-left:312px!important}.elk-ph-dock{width:290px}.elk-ph-dock.empty{width:250px}}',
    /* موبايل */
    '#elkPhotoFab{display:none!important}',
    '.elk-ph-bar{background:#f5f8fd;border:1px solid #cfdcee;border-right:4px solid #3a5a8c;border-radius:8px;padding:10px 12px;margin:0 0 12px;font-family:Cairo,sans-serif}',
    '.elk-ph-bh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:.8rem;color:#2f4b75;margin-bottom:8px}',
    '.elk-ph-bcode{direction:ltr;background:#fff;border:1px solid #cfdcee;border-radius:6px;padding:1px 8px;font-weight:800}',
    '.elk-ph-bnote{font-size:.74rem;color:#b05a00;line-height:1.7;margin-bottom:8px}',
    '.elk-ph-brow{display:flex;gap:8px;flex-wrap:wrap}',
    '.elk-ph-bup{flex:1 1 45%;min-height:42px;background:#3a5a8c;color:#fff;border:none;border-radius:8px;padding:10px;font:700 .8rem Cairo,sans-serif;cursor:pointer}',
    '.elk-ph-bup.ghost{background:#fff;color:#3a5a8c;border:1px solid #cfdcee}',
    '.elk-ph-bthumb{display:flex;gap:10px;align-items:flex-start;margin-top:10px}',
    '.elk-ph-bthumb img{width:96px;height:96px;object-fit:cover;border-radius:8px;border:1px solid #cfdcee;cursor:zoom-in;background:#fff}',
    '.elk-ph-btb{display:flex;flex-direction:column;gap:6px}',
    '.elk-ph-btb button{background:#eef3fb;color:#2f4b75;border:1px solid #cfdcee;border-radius:7px;padding:8px 12px;font:700 .76rem Cairo,sans-serif;cursor:pointer}',
    '.elk-ph-btb button.danger{background:#fff;color:#b42318;border-color:#f3c2c2}',
    'body.dark-mode .elk-ph-bar{background:#252b36;border-color:#3d4556;border-right-color:#cfe0fb}',
    'body.dark-mode .elk-ph-bh{color:#cfe0fb}',
    'body.dark-mode .elk-ph-bcode{background:#161a21;border-color:#566073;color:#eef0f3}',
    '.elk-ph-ic{display:inline-block;width:14px;height:11px;border:2px solid #fff;border-radius:3px;position:relative}',
    '.elk-ph-ic:before{content:"";position:absolute;left:3px;top:2px;width:5px;height:5px;border:1.6px solid #fff;border-radius:50%}',
    '#elkPhotoSheet{position:fixed;left:0;right:0;bottom:30px;z-index:9984;background:#fff;border-top:2px solid #cfdcee;border-radius:14px 14px 0 0;box-shadow:0 -8px 24px rgba(15,23,42,.2);flex-direction:column;overflow:hidden}',
    '.elk-ph-shead{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 11px;border-bottom:1px solid #e8eef7;font-size:.78rem;color:#2f4b75;font-weight:800;flex-wrap:wrap}',
    '.elk-ph-sbtns{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}',
    '.elk-ph-sbtns button{background:#eef3fb;color:#2f4b75;border:1px solid #cfdcee;border-radius:6px;padding:4px 8px;font:700 .7rem Cairo,sans-serif;cursor:pointer}',
    '.elk-ph-sbody{flex:1;overflow:auto;padding:6px}',
    '.elk-ph-sbody img{width:100%;border-radius:8px;display:block}',
    /* نافذة التكبير */
    '.elk-ph-modal{position:fixed;inset:0;background:rgba(15,23,42,.74);z-index:2147482000;display:flex;align-items:center;justify-content:center;padding:14px}',
    '.elk-ph-mbox{background:#fff;border-radius:12px;max-width:96vw;max-height:94vh;display:flex;flex-direction:column;overflow:hidden}',
    '.elk-ph-mbox.wide{width:min(96vw,1000px)}',
    '.elk-ph-mhead{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;background:#f6f8fb;border-bottom:1px solid #e5e9f0;font-size:.84rem;color:#2f4b75}',
    '.elk-ph-mhead button{background:#eef3fb;color:#2f4b75;border:1px solid #cfdcee;border-radius:7px;padding:5px 11px;font:700 .76rem Cairo,sans-serif;cursor:pointer}',
    '.elk-ph-mbody{overflow:auto;padding:10px}',
    '.elk-ph-mbody img{max-width:100%;max-height:76vh;display:block;margin:0 auto;border-radius:8px}',
    '.elk-ph-msheet{border:1px solid #e3e9f2;border-radius:10px;margin-bottom:10px;overflow:hidden}',
    '.elk-ph-msheet-h{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:#eef3fb;font-size:.78rem;color:#2f4b75;font-weight:800}',
    '.elk-ph-msheet-h button{background:#fff;color:#b42318;border:1px solid #f3c2c2;border-radius:6px;padding:3px 9px;font:700 .72rem Cairo,sans-serif;cursor:pointer}',
    /* علامة في سجل العينات */
    '.sr-phchip{display:inline-block;margin-right:5px;background:#eef3fb;border:1px solid #cfdcee;color:#3a5a8c;border-radius:9px;padding:0 7px;font-size:.64rem;font-weight:800;cursor:pointer;white-space:nowrap}',
    'body.dark-mode .elk-ph-dock,body.dark-mode #elkPhotoSheet,body.dark-mode .elk-ph-mbox{background:#212631;border-color:#3d4556}',
    'body.dark-mode .elk-ph-h,body.dark-mode .elk-ph-shead,body.dark-mode .elk-ph-mhead,body.dark-mode .elk-ph-msheet-h{background:#2a303c;border-color:#3d4556;color:#cfe0fb}',
    'body.dark-mode .elk-ph-empty,body.dark-mode .elk-ph-code{color:#c5d2e6}',
    'body.dark-mode .elk-ph-foot button,body.dark-mode .elk-ph-sbtns button,body.dark-mode .elk-ph-h button{background:#2a303c;border-color:#3d4556;color:#cfe0fb}',
    /* اللوحة الفاضية: شريط صغير — الصفحة تاخد العرض الكامل، وبتتوسع بس لما فيه صورة */
    '.elk-ph-modal{position:fixed;inset:0;background:rgba(8,12,20,.92);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:0}',
    '.elk-ph-mbox{width:100%;height:100%;display:flex;flex-direction:column;background:#0b1220}',
    '.elk-ph-mhead{display:flex;align-items:center;gap:6px;padding:8px 10px;background:#131c2b;color:#e6eefc;border-bottom:1px solid #22304a;font-family:Cairo,sans-serif;font-size:12.5px;flex-wrap:wrap}',
    '.elk-ph-mhead b{flex:1;min-width:120px;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.elk-ph-mhead button{background:#1e293b;color:#dbe7f7;border:1px solid #33475f;border-radius:8px;padding:6px 11px;font:700 12.5px Cairo,sans-serif;cursor:pointer}',
    '.elk-ph-mhead .elk-ph-mclose{background:#b42318;border-color:#b42318;color:#fff}',
    '.elk-ph-mzoom{font:700 11.5px ui-monospace,monospace;color:#9fb6d4}',
    '.elk-ph-mbody{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:none;cursor:grab}',
    '.elk-ph-mbody img{max-width:100%;max-height:100%;transform-origin:center center;will-change:transform;image-rendering:auto;user-select:none;-webkit-user-drag:none}',
    '@media(min-width:981px){body.elk-photo-dock-empty #mainContent{padding-left:122px!important}}',
    '@media(min-width:981px){.elk-ph-dock.empty{width:104px!important;padding:6px 4px!important;bottom:44px}}',
    '.elk-ph-dock.empty .elk-ph-h{font-size:10px!important;padding:5px 3px!important;line-height:1.35;text-align:center;white-space:normal}',
    '.elk-ph-dock.empty .elk-ph-empty{display:none!important}',
    '.elk-ph-dock.empty .elk-ph-up{width:100%!important;margin:4px 0 0!important;padding:7px 3px!important;font-size:10.5px!important;line-height:1.25;white-space:normal}'
  ].join('\n');
  function injectCss() {
    if ($('elkPhotoStyles')) return;
    var st = document.createElement('style'); st.id = 'elkPhotoStyles'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  function boot() {
    injectCss();
    ensureNodes();
    render();

    /* مع تبديل التبويب أو تغيير كود العينة */
    document.addEventListener('change', function (e) {
      if (e.target && e.target.id === 'gpi_sampleId') render();
    }, true);
    document.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'gpi_sampleId') render();
    }, true);
    if (typeof window.switchTab === 'function' && !window.__elkPhotoHooked) {
      window.__elkPhotoHooked = 1;
      var orig = window.switchTab;
      window.switchTab = function () {
        var r = orig.apply(this, arguments);
        window.__elkSheetOpen = false;
        setTimeout(render, 60);
        return r;
      };
    }
    window.addEventListener('resize', function () { render(); });
    setInterval(function () {
      var t = tab(), c = code();
      if (t !== window.__elkPhLastTab || c !== window.__elkPhLastCode) {
        window.__elkPhLastTab = t; window.__elkPhLastCode = c;
        render();
      }
    }, 1200);
  }

  window.ELKPHOTO = {
    render: render,
    viewRaw: modal,
    pick: pick,
    pickDefault: pickDefault,
    view: view,
    viewSample: viewSample,
    del: del,
    dock: function (v) { setDockState(v); render(); },
    has: has,
    count: function (c) { return countFor(c).n; },
    tabs: tabsWithPhoto,
    label: function (t) { return TAB_LABEL[t] || t; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
