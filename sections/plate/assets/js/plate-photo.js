/* صورة الفورمة الورقية — قسم التحميل
   شريط ثابت جوه الصفحة (مش عايم): كود العينة + صوّر/ارفع + مصغّر الصورة.
   الصورة في IndexedDB، والفهرس في localStorage. */
(function () {
  'use strict';
  var DB = 'plate_draft_photos', STORE = 'ph', IDX = 'plate_photos_idx_v1';
  var PAGES = { ecp: 'ECP', bs: 'BS', astm: 'ASTM', din: 'DIN' };
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pg() { return (location.pathname.split('/').pop() || '').replace(/\.html?$/i, ''); }
  function idx() { try { var o = JSON.parse(localStorage.getItem(IDX) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function idxSet(o) { try { localStorage.setItem(IDX, JSON.stringify(o)); } catch (e) {} }
  function codeKey() { return 'plate_photo_code_' + pg(); }
  function code() { try { return String(localStorage.getItem(codeKey()) || '').trim(); } catch (e) { return ''; } }
  function setCode(v) { try { localStorage.setItem(codeKey(), String(v || '').trim()); } catch (e) {} }

  var dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      var r = indexedDB.open(DB, 1);
      r.onupgradeneeded = function () { var d = r.result; if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE); };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function dbSet(k, v) { return db().then(function (d) { return new Promise(function (res, rej) { var tx = d.transaction(STORE, 'readwrite'); tx.objectStore(STORE).put(v, k); tx.oncomplete = function () { res(1); }; tx.onerror = function () { rej(tx.error); }; }); }); }
  function dbGet(k) { return db().then(function (d) { return new Promise(function (res, rej) { var q = d.transaction(STORE, 'readonly').objectStore(STORE).get(k); q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { rej(q.error); }; }); }); }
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
    inputEl.type = 'file'; inputEl.accept = 'image/*'; inputEl.id = 'platePhInput';
    inputEl.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0';
    inputEl.addEventListener('change', function () {
      var f = inputEl.files && inputEl.files[0]; inputEl.value = '';
      if (!f) return;
      var c = code();
      if (!c) { alert('اكتب كود العينة الأول.'); return; }
      compress(f).then(function (data) {
        var k = c + '|' + pg();
        return dbSet(k, { data: data, at: Date.now() }).then(function () { var o = idx(); o[k] = 1; idxSet(o); render(); });
      }).catch(function (e) { alert('مش قادر أعلّق الصورة: ' + e.message); });
    });
    document.body.appendChild(inputEl);
    return inputEl;
  }
  function pick(mode) { var el = input(); if (mode === 'camera') el.setAttribute('capture', 'environment'); else el.removeAttribute('capture'); el.click(); }

  /* عارض صورة بحجم الصفحة: تكبير لحد 4x، تحريك، تدوير، إغلاق واضح */
  function showViewer(title, src) {
    var m = document.getElementById('phViewer');
    if (!m) { m = document.createElement('div'); m.id = 'phViewer'; document.body.appendChild(m); }
    m.style.cssText = 'position:fixed;inset:0;background:rgba(8,12,20,.94);z-index:2147483000;display:flex;flex-direction:column;direction:rtl';
    m.innerHTML =
      '<div style="display:flex;gap:6px;align-items:center;padding:8px 10px;background:#131c2b;color:#e6eefc;border-bottom:1px solid #22304a;font:700 12.5px Cairo,sans-serif;flex-wrap:wrap">' +
        '<b style="flex:1;min-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + String(title).replace(/[<>&]/g, '') + '</b>' +
        '<span id="phZoomLbl" style="font:700 11.5px ui-monospace,monospace;color:#9fb6d4">100%</span>' +
        '<button type="button" data-a="out" style="background:#1e293b;color:#dbe7f7;border:1px solid #33475f;border-radius:8px;padding:6px 11px;font:700 12.5px Cairo,sans-serif">−</button>' +
        '<button type="button" data-a="in" style="background:#1e293b;color:#dbe7f7;border:1px solid #33475f;border-radius:8px;padding:6px 11px;font:700 12.5px Cairo,sans-serif">+</button>' +
        '<button type="button" data-a="rot" style="background:#1e293b;color:#dbe7f7;border:1px solid #33475f;border-radius:8px;padding:6px 11px;font:700 12.5px Cairo,sans-serif">⟳</button>' +
        '<button type="button" data-a="fit" style="background:#1e293b;color:#dbe7f7;border:1px solid #33475f;border-radius:8px;padding:6px 11px;font:700 12.5px Cairo,sans-serif">ملاءمة</button>' +
        '<button type="button" data-a="close" style="background:#b42318;color:#fff;border:1px solid #b42318;border-radius:8px;padding:6px 11px;font:700 12.5px Cairo,sans-serif">إغلاق ✕</button>' +
      '</div>' +
      '<div id="phViewBody" style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:none;cursor:grab">' +
        '<img id="phViewImg" src="' + src + '" alt="" style="max-width:100%;max-height:100%;transform-origin:center center;will-change:transform;user-select:none">' +
      '</div>';
    var body = m.querySelector('#phViewBody'), img = m.querySelector('#phViewImg'), lbl = m.querySelector('#phZoomLbl');
    var sc = 1, rot = 0, tx = 0, ty = 0, drag = null, pinch = null, pts = {};
    function apply() { img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + sc + ') rotate(' + rot + 'deg)'; lbl.textContent = Math.round(sc * 100) + '%'; }
    function zoom(f, cx, cy) {
      var ns = Math.min(4, Math.max(0.5, sc * f));
      if (cx != null) { var r = body.getBoundingClientRect(); tx = (tx + (r.width / 2 - cx)) * (ns / sc) - (r.width / 2 - cx); ty = (ty + (r.height / 2 - cy)) * (ns / sc) - (r.height / 2 - cy); }
      sc = ns; apply();
    }
    m.querySelectorAll('[data-a]').forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-a');
        if (a === 'in') zoom(1.35); else if (a === 'out') zoom(1 / 1.35);
        else if (a === 'rot') { rot = (rot + 90) % 360; apply(); }
        else if (a === 'fit') { sc = 1; rot = 0; tx = 0; ty = 0; apply(); }
        else if (a === 'close') { try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} m.remove(); }
      };
    });
    img.ondblclick = function () { if (sc > 1.2) { sc = 1; tx = 0; ty = 0; } else { sc = 2.4; } apply(); };
    body.addEventListener('wheel', function (e) { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY); }, { passive: false });
    body.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') pts[e.pointerId] = { x: e.clientX, y: e.clientY }; drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty }; });
    body.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' && pts[e.pointerId]) {
        pts[e.pointerId] = { x: e.clientX, y: e.clientY };
        var ids = Object.keys(pts);
        if (ids.length === 2) { var a = pts[ids[0]], b2 = pts[ids[1]]; var d = Math.hypot(a.x - b2.x, a.y - b2.y); if (pinch) zoom(d / pinch); pinch = d; drag = null; return; }
      }
      if (!drag) return;
      tx = drag.tx + (e.clientX - drag.x); ty = drag.ty + (e.clientY - drag.y); apply();
    });
    body.addEventListener('pointerup', function (e) { drag = null; delete pts[e.pointerId]; if (Object.keys(pts).length < 2) pinch = null; });
    body.addEventListener('pointercancel', function () { drag = null; pinch = null; pts = {}; });
    m.addEventListener('click', function (e) { if (e.target === m) m.remove(); });
    /* شاشة كاملة لو المتصفح سامح، وإلا يفضل على مساحة الصفحة */
    try { if (m.requestFullscreen) { var pr = m.requestFullscreen(); if (pr && pr.catch) pr.catch(function () {}); } } catch (e) {}
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { m.remove(); document.removeEventListener('keydown', esc); } });
    apply();
  }

  function view(c) {
    dbGet(c + '|' + pg()).then(function (rec) {
      if (!rec || !rec.data) { alert('مفيش صورة محفوظة.'); return; }
      showViewer('صورة الفورمة — ' + (PAGES[pg()] || pg()) + ' · العينة ' + c, rec.data);
    });
  }
  function del(c) { if (!confirm('حذف صورة الفورمة للعينة ' + c + '؟')) return; var k = c + '|' + pg(); dbDel(k).then(function () { var o = idx(); delete o[k]; idxSet(o); render(); }); }

  function render() {
    var name = pg();
    if (!PAGES[name]) return;
    var host = document.querySelector('main');
    if (!host) return;
    var bar = $('platePhotoBar');
    if (!bar) { bar = document.createElement('div'); bar.id = 'platePhotoBar'; bar.className = 'no-print'; }
    if (bar.parentNode !== host) host.insertBefore(bar, host.firstChild);
    var c = code(), has = !!(c && idx()[c + '|' + name]);
    bar.style.cssText = 'margin:0 0 12px;border:1px solid #cfdcee;border-radius:10px;background:#fff;padding:10px 12px;font-family:Cairo,system-ui,sans-serif;direction:rtl';
    bar.innerHTML =
      '<div id="platePhRow" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
        '<b style="font-size:.9rem;color:#1f3a5f">صورة الفورمة الورقية — ' + esc(PAGES[name]) + '</b>' +
        '<input id="platePhCode" type="text" dir="ltr" placeholder="كود العينة" value="' + esc(c) + '" style="width:150px;padding:5px 8px;border:1px solid #cbd5e1;border-radius:7px;font:700 12px Cairo,sans-serif">' +
        '<span style="margin-inline-start:auto;display:flex;gap:6px;flex-wrap:wrap">' +
          '<button type="button" id="platePhCam" style="background:#1f3a5f;color:#fff;border:0;border-radius:8px;padding:7px 13px;font:700 12px Cairo,sans-serif;cursor:pointer">صوّر بالكاميرا</button>' +
          '<button type="button" id="platePhFile" style="background:#fff;color:#1f3a5f;border:1px solid #1f3a5f;border-radius:8px;padding:7px 13px;font:700 12px Cairo,sans-serif;cursor:pointer">ارفع صورة من الجهاز</button>' +
        '</span>' +
      '</div>' +
      (has ? '<div style="margin-top:8px;display:flex;gap:10px;align-items:center">' +
        '<img id="platePhImg" alt="" style="width:74px;height:74px;object-fit:cover;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer">' +
        '<button type="button" id="platePhView" style="border:1px solid #cbd5e1;background:#fff;border-radius:7px;padding:6px 10px;font:700 11.5px Cairo,sans-serif;cursor:pointer">تكبير</button>' +
        '<button type="button" id="platePhDel" style="border:1px solid #fca5a5;background:#fff;color:#b91c1c;border-radius:7px;padding:6px 10px;font:700 11.5px Cairo,sans-serif;cursor:pointer">حذف</button>' +
        '</div>' : '');
    $('platePhCode').oninput = function (e) { setCode(e.target.value); };
    $('platePhCam').onclick = function () { pick('camera'); };
    $('platePhFile').onclick = function () { pick('file'); };
    try { if (window.PLATEAUTO && PLATEAUTO.ind) PLATEAUTO.ind(); } catch (e) {}
    if (has) {
      $('platePhView').onclick = function () { view(c); };
      $('platePhDel').onclick = function () { del(c); };
      dbGet(c + '|' + name).then(function (rec) { var im = $('platePhImg'); if (im && rec && rec.data) { im.src = rec.data; im.onclick = function () { view(c); }; } });
    }
  }

  function boot() { try { input(); } catch (e) {} render(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.PLATEPHOTO = { render: render, pick: pick };
})();
