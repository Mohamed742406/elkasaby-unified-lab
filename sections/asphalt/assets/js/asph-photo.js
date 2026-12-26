/* ══════════════════════════════════════════════════════════════════════
   صورة الفورمة الورقية (الدرفت) — منصة الأسفلت
   صورة لكل تبويب اختبار لوحده، مربوطة بكود العينة:
     • الصورة في IndexedDB (حجمها كبير)، وفهرس صغير في localStorage.
     • شريط ثابت في أول تبويب الإدخال: صوّر بالكاميرا / ارفع صورة من الجهاز،
       ومصغّر الصورة بتكبير وحذف.
     • مفيش قراءة أوتوماتيك للأرقام من الصورة — الصورة للعين بس.
   ملف مستقل — مش بيعدّل حسابات أي تبويب.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var DB = 'asph_draft_photos', STORE = 'ph', IDX = 'asph_photos_idx_v1';
  var SKIP = { Home: 1, Comb: 1, ComboRpt: 1 };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function curTab() { try { return (typeof currentTab !== 'undefined' && currentTab) ? currentTab : (window.currentTab || ''); } catch (e) { return window.currentTab || ''; } }
  function label(t) {
    var e = document.querySelector('#tab' + t + ' .sb-label');
    var s = document.querySelector('#tab' + t + ' .sb-std');
    return (e ? e.textContent.trim() : t) + (s ? ' ' + s.textContent.trim() : '');
  }
  function idx() { try { var o = JSON.parse(localStorage.getItem(IDX) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function idxSet(o) { try { localStorage.setItem(IDX, JSON.stringify(o)); } catch (e) {} }
  function key(c, t) { return c + '|' + t; }

  /* ── كود العينة: خانة التبويب، وبعدها حالة التبويب، وبعدها أي خانة ظاهرة ── */
  function code(t) {
    var i = document.getElementById('sampId_' + t);
    if (i && String(i.value || '').trim()) return String(i.value).trim();
    try {
      var H = (typeof TAB_HOOKS !== 'undefined') ? TAB_HOOKS : null;
      var src = (t === 'Comb') ? 'Design' : t;
      if (H && H[src] && H[src].getState) {
        var st = H[src].getState();
        if (st && st.sample && String(st.sample).trim()) return String(st.sample).trim();
      }
    } catch (e) {}
    var ins = document.querySelectorAll('#section' + t + ' input[type=text]');
    for (var k = 0; k < ins.length; k++) {
      var ph = (ins[k].getAttribute('placeholder') || '');
      if (/ST-A|\u0643\u0648\u062f \u0627\u0644\u0639\u064a\u0646\u0629/.test(ph) && String(ins[k].value || '').trim()) return String(ins[k].value).trim();
    }
    return '';
  }

  /* ── IndexedDB ── */
  var dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      var r = indexedDB.open(DB, 1);
      r.onupgradeneeded = function () { var d = r.result; if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function dbSet(k, v) { return db().then(function (d) { return new Promise(function (res, rej) { var tx = d.transaction(STORE, 'readwrite'); tx.objectStore(STORE).put(v, k); tx.oncomplete = function () { res(1); }; tx.onerror = function () { rej(tx.error); }; }); }); }
  function dbGet(k) { return db().then(function (d) { return new Promise(function (res, rej) { var tx = d.transaction(STORE, 'readonly'); var q = tx.objectStore(STORE).get(k); q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { rej(q.error); }; }); }); }
  function dbDel(k) { return db().then(function (d) { return new Promise(function (res) { var tx = d.transaction(STORE, 'readwrite'); tx.objectStore(STORE).delete(k); tx.oncomplete = function () { res(1); }; }); }); }

  function compress(file) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 1400, w = img.width, h = img.height;
          if (w > max || h > max) { var r = Math.min(max / w, max / h); w = Math.round(w * r); h = Math.round(h * r); }
          var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          try { res(cv.toDataURL('image/jpeg', 0.78)); } catch (e) { res(fr.result); }
        };
        img.onerror = function () { rej(new Error('صورة غير مقروءة')); };
        img.src = fr.result;
      };
      fr.onerror = function () { rej(fr.error); };
      fr.readAsDataURL(file);
    });
  }

  var inputEl = null;
  function input() {
    if (inputEl) return inputEl;
    inputEl = document.createElement('input');
    inputEl.type = 'file'; inputEl.accept = 'image/*'; inputEl.id = 'asphPhInput';
    inputEl.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0';
    inputEl.addEventListener('change', function () {
      var f = inputEl.files && inputEl.files[0];
      inputEl.value = '';
      if (!f) return;
      var t = curTab(), c = code(t);
      if (!c) { alert('اكتب كود العينة الأول، وبعدها علّق صورة الفورمة.'); return; }
      compress(f).then(function (data) {
        var k = key(c, t);
        return dbSet(k, { data: data, at: Date.now(), tab: t }).then(function () {
          var o = idx(); o[k] = 1; idxSet(o);
          render();
        });
      }).catch(function (e) { alert('مش قادر أعلّق الصورة: ' + e.message); });
    });
    document.body.appendChild(inputEl);
    return inputEl;
  }

  function pick(mode) {
    var el = input();
    if (mode === 'camera') el.setAttribute('capture', 'environment'); else el.removeAttribute('capture');
    el.click();
  }

  function view(c, t) {
    dbGet(key(c, t)).then(function (rec) {
      if (!rec || !rec.data) return;
      var ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.9);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:14px';
      ov.innerHTML = '<img src="' + rec.data + '" style="max-width:100%;max-height:100%;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.5)">';
      ov.onclick = function () { ov.remove(); };
      document.body.appendChild(ov);
    });
  }

  function del(c, t) {
    if (!confirm('حذف صورة فورمة ' + label(t) + ' للعينة ' + c + '؟')) return;
    var k = key(c, t);
    dbDel(k).then(function () { var o = idx(); delete o[k]; idxSet(o); render(); });
  }

  /* ── الشريط ── */
  function render() {
    var t = curTab();
    var bar = $('asphPhotoBar');
    if (!t || SKIP[t] || !$('section' + t)) { if (bar) bar.style.display = 'none'; return; }
    var sec = $('section' + t);
    var c = code(t), k = key(c, t), has = !!(c && idx()[k]);
    if (!bar) { bar = document.createElement('div'); bar.id = 'asphPhotoBar'; bar.className = 'no-print'; }
    if (bar.parentNode !== sec) sec.insertBefore(bar, sec.firstChild);
    bar.style.cssText = 'display:block;margin:0 0 10px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;padding:9px 11px;font-family:Cairo,system-ui,sans-serif';
    bar.innerHTML =
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
        '<b style="font-size:.86rem;color:#1f3a5f">صورة الفورمة الورقية — ' + esc(label(t)) + '</b>' +
        (c ? '<span style="font:700 11px ui-monospace,monospace;direction:ltr;background:#e2e8f0;color:#1f3a5f;border-radius:999px;padding:2px 9px">' + esc(c) + '</span>' : '') +
        '<span style="margin-inline-start:auto;display:flex;gap:6px;flex-wrap:wrap">' +
          '<button type="button" class="tb-btn tb-nolock" id="asphPhCam">صوّر بالكاميرا</button>' +
          '<button type="button" class="tb-btn tb-nolock" id="asphPhFile">ارفع صورة من الجهاز</button>' +
        '</span>' +
      '</div>' +
      (c ? '' : '<div style="font-size:.75rem;color:#b45309;margin-top:6px">اكتب كود العينة الأول، وبعدها علّق صورة الفورمة.</div>') +
      (has ? '<div id="asphPhThumb" style="margin-top:8px;display:flex;gap:10px;align-items:center">' +
        '<img id="asphPhImg" alt="" style="width:74px;height:74px;object-fit:cover;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer">' +
        '<div style="display:flex;flex-direction:column;gap:4px">' +
          '<button type="button" class="tb-btn tb-nolock" id="asphPhView">تكبير الصورة</button>' +
          '<button type="button" class="tb-btn tb-nolock" id="asphPhDel" style="color:#b91c1c;border-color:#fca5a5">حذف</button>' +
        '</div></div>' : '');
    $('asphPhCam').onclick = function () { pick('camera'); };
    $('asphPhFile').onclick = function () { pick('file'); };
    if (has) {
      $('asphPhView').onclick = function () { view(c, t); };
      $('asphPhDel').onclick = function () { del(c, t); };
      dbGet(k).then(function (rec) { var im = $('asphPhImg'); if (im && rec && rec.data) { im.src = rec.data; im.onclick = function () { view(c, t); }; } });
    }
  }

  /* يترسم بعد كل تنقل بين التبويبات وبعد أي إدخال في كود العينة */
  var prev = null;
  setInterval(function () { var t = curTab(); if (t !== prev) { prev = t; render(); } }, 700);
  document.addEventListener('DOMContentLoaded', render);
  document.addEventListener('input', function (e) {
    var t = curTab();
    if (e && e.target && e.target.id === 'sampId_' + t) render();
  });
  try {
    var sw = window.switchTab;
    if (typeof sw === 'function' && !sw.__asphPh) {
      var wrapped = function (t) { var o = sw.apply(this, arguments); setTimeout(render, 60); setTimeout(render, 400); return o; };
      wrapped.__asphPh = 1; window.switchTab = wrapped;
    }
  } catch (e) {}
  window.ASPHPHOTO = { pick: pick, view: view, del: del, render: render, code: code };
  function boot(){ try{ input(); }catch(e){} render(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
