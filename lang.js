/* ============================================================================
   اللغة: عربي / إنجليزي — طبقة واحدة للبوابة وللأقسام الأربعة.
   - الترجمة على مستوى النص الظاهر (text nodes) + placeholder/title/aria-label.
   - الأرقام والتواريخ تفضل إنجليزي في الوضعين.
   - الاختيار محفوظ في localStorage، ومتزامن مع مفاتيح لغة الأقسام.
   ========================================================================== */
(function () {
  var KEY = 'elk_lang';
  var D = window.ELK_DICT || { portal: {} };
  var AR = /[\u0600-\u06FF]/;

  var AR_DIGITS = { '\u0660': '0', '\u0661': '1', '\u0662': '2', '\u0663': '3', '\u0664': '4', '\u0665': '5', '\u0666': '6', '\u0667': '7', '\u0668': '8', '\u0669': '9' };


  function norm(s) {
    return String(s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function buildMap(obj) {
    var m = Object.create(null), list = [];
    for (var k in obj) {
      if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
      var nk = norm(String(k).replace(/[\u0660-\u0669]/g, function (d) { return AR_DIGITS[d]; }));
      m[nk] = obj[k];
      if (nk.length >= 4) list.push(nk);
    }
    list.sort(function (a, b) { return b.length - a.length; });
    return { m: m, list: list };
  }

  var MAPS = { portal: buildMap(D.portal || {}) };
  for (var k in D) {
    if (k !== 'portal') MAPS[k] = buildMap(D[k] || {});
  }

  var RULES = [
    [/^(\d+)\s*تبويب — كل تبويب اختبار كامل بحساباته وتقريره$/, '$1 tabs — each tab is a full test with its own calculations and report'],
    [/^(\d+)\s*تبويب — كل تبويب اختبار كامل$/, '$1 tabs — each tab is a full test'],
    [/^(?:\u{1F4BE}\ufe0f?\s*)?محفوظ\s*(\d{1,2}:\d{2})\s*م$/u, 'Saved $1 PM'],
    [/^(?:\u{1F4BE}\ufe0f?\s*)?محفوظ\s*(\d{1,2}:\d{2})\s*ص$/u, 'Saved $1 AM'],
    [/^(\d+)\s*تبويب$/, '$1 tabs'],
    [/^(\d+)\s*شهر$/, '$1 months'],
    [/^(\d+)\s*مستخدم$/, '$1 users'],
    [/^(\d+)\s*عميل$/, '$1 clients'],
    [/^(\d+)\s*عملاء$/, '$1 clients'],
    [/^(\d+)\s*مشاريع$/, '$1 projects'],
    [/^(\d+)\s*عينة$/, '$1 sample'],
    [/^(\d+)\s*عينات$/, '$1 samples'],
    [/^(\d+)\s*نتيجة$/, '$1 results'],
    [/^\u{1F4BE}?\s*محفوظ (\d{1,2}:\d{2}) م$/u, 'Saved $1 PM'],
    [/^\u{1F4BE}?\s*محفوظ (\d{1,2}:\d{2}) ص$/u, 'Saved $1 AM'],
    [/^محفوظ (\d{1,2}:\d{2}) م$/, 'Saved $1 PM'],
    [/^محفوظ (\d{1,2}:\d{2}) ص$/, 'Saved $1 AM'],
    [/^—\s*اختر عينة \((\d+)\)\s*—$/, '— Pick a sample ($1) —'],
    [/^—\s*اختر\s*—$/, '— Select —'],
    [/^—\s*اختار\s*—$/, '— Select —']
  ];

  var WEEK = {
    'الأحد': 'Sunday', 'الاثنين': 'Monday', 'الثلاثاء': 'Tuesday', 'الأربعاء': 'Wednesday',
    'الخميس': 'Thursday', 'الجمعة': 'Friday', 'السبت': 'Saturday'
  };

  function translate(raw, map) {
    if (!raw || !AR.test(raw)) return null;
    var n = norm(String(raw).replace(/[\u0660-\u0669]/g, function (d) { return AR_DIGITS[d]; }));
    if (!n) return null;
    if (map.m[n]) return map.m[n];
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][0].test(n)) return n.replace(RULES[i][0], RULES[i][1]);
    }
    var out = n;
    for (var j = 0; j < map.list.length; j++) {
      var key = map.list[j];
      if (out.indexOf(key) >= 0) out = out.split(key).join(map.m[key]);
    }
    for (var w in WEEK) {
      if (out.indexOf(w) >= 0) out = out.split(w).join(WEEK[w]);
    }
    if (out !== n && !AR.test(out)) return out;
    return null;
  }

  /* الأرقام إنجليزي دايماً — تحويل الأرقام الهندية */
  function latinDigits(root) {
    if (!root) return;
    var doc = root.ownerDocument || root;
    var walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (!v || !/[\u0660-\u0669]/.test(v)) continue;
      n.nodeValue = v.replace(/[\u0660-\u0669]/g, function (d) { return AR_DIGITS[d]; });
    }
  }

  function applyNode(node, map) {
    var v = node.nodeValue;
    var en = translate(v, map);
    if (en === null) return;
    var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
    node.nodeValue = lead + en + trail;
  }

  function apply(root, map) {
    if (!root || !map) return;
    var doc = root.ownerDocument || root;
    var walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while ((n = walker.nextNode())) {
      if (!AR.test(n.nodeValue || '')) continue;
      var p = n.parentElement;
      if (!p) continue;
      if (/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/i.test(p.tagName)) continue;
      if (p.closest && p.closest('[data-keep]')) continue;
      nodes.push(n);
    }
    for (var i = 0; i < nodes.length; i++) applyNode(nodes[i], map);
    latinDigits(root);
    var attrs = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label]') : [];
    for (var a = 0; a < attrs.length; a++) {
      ['placeholder', 'title', 'aria-label'].forEach(function (at) {
        var v = attrs[a].getAttribute(at);
        if (!v || !AR.test(v)) return;
        var en = translate(v, map);
        if (en !== null) attrs[a].setAttribute(at, en);
      });
    }
  }

  /* ---------------- الحالة ---------------- */
  var lang = 'ar';
  try { lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'ar'; } catch (e) {}

  var SEC_KEYS = { asphalt: 'asph_lang', concrete: 'concretecraft-lang', plate: 'plate-lang' };

  function syncSectionKeys(l) {
    try {
      for (var s in SEC_KEYS) localStorage.setItem(SEC_KEYS[s], l === 'en' ? 'en' : 'ar');
      var seg = (location.pathname.split('/').filter(Boolean)[0] || '').replace(/\.html?$/, '');
      if (seg) localStorage.setItem('cc-' + seg.toLowerCase().replace(/[^a-z0-9-]/g, '') + '-lang', l === 'en' ? 'en' : 'ar');
    } catch (e) {}
    /* نظام إدارة العينات: لغته محفوظة جوه قاعدة بياناته (ui.lang) */
    try {
      var raw = localStorage.getItem('samples_system_v2');
      if (raw) {
        var db = JSON.parse(raw);
        if (!db.ui) db.ui = {};
        if (db.ui.lang !== l) {
          db.ui.lang = l;
          localStorage.setItem('samples_system_v2', JSON.stringify(db));
        }
      }
    } catch (e) {}
  }

  function frames() {
    var out = [];
    try {
      var f = document.querySelectorAll('iframe');
      for (var i = 0; i < f.length; i++) out.push(f[i]);
    } catch (e) {}
    return out;
  }

  function frameSection(fr) {
    var src = (fr.getAttribute('src') || '');
    var m = src.match(/sections\/(soil|asphalt|concrete|plate)\//);
    if (m) return m[1];
    if (/samples\//.test(src)) return 'samples';
    return null;
  }

  function applyFrames() {
    if (lang !== 'en') return;
    frames().forEach(function (fr) {
      var key = frameSection(fr);
      if (!key) return;
      var doc;
      try { doc = fr.contentDocument; } catch (e) { return; }
      if (!doc || !doc.body) return;
      if (!doc.documentElement.getAttribute('dir')) doc.documentElement.setAttribute('dir', 'ltr');
      doc.documentElement.setAttribute('lang', 'en');
      if (doc.body) doc.body.classList.add('lang-en');
      apply(doc.body, MAPS[key]);
    });
  }

  function setDom(l) {
    var html = document.documentElement;
    html.setAttribute('lang', l === 'en' ? 'en' : 'ar');
    html.setAttribute('dir', l === 'en' ? 'ltr' : 'rtl');
    if (document.body) document.body.classList.toggle('lang-en', l === 'en');
  }

  var mo = null, pending = false;
  function observe() {
    if (mo || !document.body) return;
    mo = new MutationObserver(function () {
      if (lang !== 'en' || pending) return;
      pending = true;
      requestAnimationFrame(function () {
        pending = false;
        apply(document.body, MAPS.portal);
        applyFrames();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function setLang(l) {
    lang = (l === 'en') ? 'en' : 'ar';
    latinDigits(document.body);
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    setDom(lang);
    syncSectionKeys(lang);
    if (lang === 'en') {
      apply(document.body, MAPS.portal);
      applyFrames();
    }
    if (typeof window.ELK_ONLANG === 'function') {
      try { window.ELK_ONLANG(lang); } catch (e) {}
    }
  }

  function init() {
    setDom(lang);
    latinDigits(document.body);
    syncSectionKeys(lang);
    if (lang === 'en') { apply(document.body, MAPS.portal); applyFrames(); }
    observe();
  }

  window.ELK_LANG = {
    get: function () { return lang; },
    set: setLang,
    toggle: function () { setLang(lang === 'en' ? 'ar' : 'en'); },
    apply: apply,
    latinDigits: latinDigits,
    applyFrames: applyFrames,
    map: MAPS
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
