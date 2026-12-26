/* حفظ تلقائي — الخرسانة
   • يحفظ قيم كل الحقول في التبويب الحالي محليًا بعد 0.8 ثانية من آخر تغيير (مفتاح لكل صفحة).
   • عند فتح الصفحة: بيملا الحقول اللي فاضية بس من آخر نسخة محفوظة — عمره ما يكتب فوق قيمة موجودة.
   • مؤشر صغير جوه الصفحة. مفيش إعادة رسم ومفيش رسائل منبثقة.
   • الرفع للسحابة بيسيب لـ CCSync الموجودة (بتمزامن لوحدها مع الكتابة في التخزين). */
(function () {
  'use strict';
  var KEY = 'plate_autosave_', DEBOUNCE = 800;
  function page() { return (location.pathname.split('/').pop() || '').replace(/\.html?$/i, '') || 'index'; }
  function k() { return KEY + page(); }
  function fields() {
    return [].slice.call(document.querySelectorAll('input,select,textarea')).filter(function (i) {
      return i.type !== 'file' && i.type !== 'hidden' && i.type !== 'button' && i.type !== 'submit' && !i.closest('#cc-tabbar,header,#cc-rep-dlg,.no-autosave');
    });
  }
  function snap() {
    var o = {};
    fields().forEach(function (f, i) {
      var id = f.id || f.name || ('f' + i);
      o[id] = (f.type === 'checkbox' || f.type === 'radio') ? (f.checked ? '1' : '0') : String(f.value == null ? '' : f.value);
    });
    return o;
  }
  function save() {
    try { localStorage.setItem(k(), JSON.stringify({ at: Date.now(), d: snap() })); say('اتحفظ تلقائيًا ' + hm()); } catch (e) {}
  }
  function restore() {
    var raw = null; try { raw = localStorage.getItem(k()); } catch (e) {}
    if (!raw) return 0;
    var o; try { o = JSON.parse(raw); } catch (e) { return 0; }
    if (!o || !o.d) return 0;
    var n = 0;
    fields().forEach(function (f, i) {
      var id = f.id || f.name || ('f' + i);
      if (!(id in o.d)) return;
      var v = o.d[id];
      if (f.type === 'checkbox' || f.type === 'radio') return; /* مش بنلمس التشيك */
      if (String(f.value || '').trim() !== '') return;         /* مش بنكتب فوق قيمة موجودة */
      if (String(v || '').trim() === '') return;
      f.value = v; n++;
      try { f.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
    });
    if (n) say('رجع ' + n + ' خانة من الحفظ التلقائي');
    return n;
  }
  function hm() { var d = new Date(); return d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  var lastText = 'حفظ تلقائي: جاهز';
  function ind() {
    var bar = document.getElementById('platePhotoBar');
    var el = document.getElementById('plateAutoInd');
    if (el) {
      if (bar && !bar.contains(el)) {
        var row0 = bar.querySelector('#platePhRow') || bar.querySelector('div') || bar;
        row0.appendChild(el);
      }
      if (lastText && el.textContent !== lastText) el.textContent = lastText;
      return el;
    }
    el = document.createElement('span');
    el.id = 'plateAutoInd'; el.className = 'no-print';
    el.style.cssText = 'font:700 11px Cairo,system-ui,sans-serif;color:#1f3a5f;background:#eef2f8;border:1px solid #cfdcee;border-radius:999px;padding:3px 10px;white-space:nowrap';
    el.textContent = lastText;
    if (bar) {
      var row = bar.querySelector('#platePhRow') || bar.querySelector('div') || bar;
      row.appendChild(el);
    } else {
      var host = document.querySelector('main') || document.body;
      host.insertBefore(el, host.firstChild);
    }
    return el;
  }
  function say(t) { lastText = t; var e = ind(); if (e) e.textContent = t; }

  var timer = null;
  function boot() {
    ind();
    var n = restore();
    document.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(save, DEBOUNCE); }, true);
    document.addEventListener('change', function () { clearTimeout(timer); timer = setTimeout(save, DEBOUNCE); }, true);
    window.addEventListener('beforeunload', function () { try { save(); } catch (e) {} });
    setInterval(function () { if (!document.getElementById('plateAutoInd')) { try { ind(); } catch (e) {} } }, 4000);
    if (!n) say('حفظ تلقائي: جاهز');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.PLATEAUTO = { save: save, restore: restore, ind: ind };
})();
