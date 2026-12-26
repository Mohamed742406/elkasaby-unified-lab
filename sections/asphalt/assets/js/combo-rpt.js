/* ══════════════════════════════════════════════════════════════════════
   التقرير المجمع — منصة الأسفلت
   تبويب واحد فيه كل اختبارات المنصة بعلامة اختيار: اللي يعلّم عليه محمد
   هو اللي يطبع، والباقي ميظهرش. الطباعة نفسها بتستخدم printUnified(list)
   اللي في core.js (نفس محرّك «التقرير الموحد للمشروع»).
   ملف مستقل — مش بيعدّل أي حساب أو تقرير.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var KEY = 'asph_combo_sel_v1';
  var HOST = 'sectionComboRpt';

  function sel() { try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && typeof o === 'object') return o; } catch (e) {} return null; }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function label(t) { var e = document.querySelector('#tab' + t + ' .sb-label'); return e ? e.textContent.trim() : t; }
  function std(t) { var e = document.querySelector('#tab' + t + ' .sb-std'); return e ? e.textContent.trim() : ''; }
  function hooks() { try { return (typeof TAB_HOOKS !== 'undefined') ? TAB_HOOKS : (window.TAB_HOOKS || {}); } catch (e) { return window.TAB_HOOKS || {}; } }
  function allTabs() { try { return (typeof ASPH_TABS !== 'undefined') ? ASPH_TABS : (window.ASPH_TABS || []); } catch (e) { return window.ASPH_TABS || []; } }
  function done(t) {
    var h = hooks()[t];
    try { return !!(h && h.isDone && h.isDone() && document.querySelector('#section' + t + ' .report-sheet')); } catch (e) { return false; }
  }
  function tests() {
    var H = hooks();
    return allTabs().filter(function (t) { return t !== 'Home' && H[t]; });
  }
  function getSel() {
    var o = sel();
    if (!o) { o = {}; tests().forEach(function (t) { o[t] = 1; }); save(o); }
    return o;
  }

  function render() {
    var host = document.getElementById(HOST);
    if (!host) return;
    var s = getSel(), list = tests();
    var rows = list.map(function (t) {
      var ok = done(t), on = !!s[t];
      var badge = ok
        ? '<span style="display:inline-block;border-radius:999px;padding:2px 9px;font:700 11px Cairo,sans-serif;background:rgba(16,185,129,.14);color:#0f766e;border:1px solid rgba(15,118,110,.35)">فيها بيانات</span>'
        : '<span style="display:inline-block;border-radius:999px;padding:2px 9px;font:700 11px Cairo,sans-serif;background:rgba(148,163,184,.16);color:#64748b;border:1px solid rgba(100,116,139,.3)">فاضية</span>';
      return '<tr class="' + (on ? '' : 'off') + '" data-t="' + t + '">' +
        '<td style="width:38px;text-align:center"><input type="checkbox" class="cr-chk" data-t="' + t + '"' + (on ? ' checked' : '') + ' style="width:17px;height:17px;cursor:pointer"></td>' +
        '<td>' + label(t) + '</td>' +
        '<td style="width:110px;text-align:center;direction:ltr;color:#3a5a8c;font:700 11px ui-monospace,monospace">' + (std(t) || '—') + '</td>' +
        '<td style="width:110px;text-align:center">' + badge + '</td></tr>';
    }).join('');

    host.innerHTML =
      '<div class="section-card p-6 mb-6">' +
        '<h3 style="font-size:1.05rem;font-weight:800;color:#1f3a5f;margin:0 0 4px">التقرير المجمع</h3>' +
        '<p class="a-note" style="margin:0 0 12px">علّم على الاختبارات اللي تطلع في التقرير، والباقي ميظهرش. كل تقرير بيطلع في صفحة مستقلة بنفس تصميمه. الاختيار محفوظ على الجهاز.</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
          '<button type="button" class="tb-btn tb-nolock" id="crAll">تحديد الكل</button>' +
          '<button type="button" class="tb-btn tb-nolock" id="crNone">مسح التحديد</button>' +
          '<button type="button" class="tb-btn tb-nolock" id="crRefresh">تحديث الحالة</button>' +
          '<button type="button" class="tb-btn tb-nolock" id="crPrint" style="background:#3a5a8c;color:#fff;border-color:#3a5a8c">طباعة التقرير المحدد</button>' +
          '<span id="crMsg" style="align-self:center;font:700 12px Cairo,sans-serif;color:#3a5a8c"></span>' +
        '</div>' +
        '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px">' +
          '<thead><tr>' +
            '<th style="background:#3a5a8c;color:#fff;padding:8px;text-align:center;width:38px">تقرير</th>' +
            '<th style="background:#3a5a8c;color:#fff;padding:8px;text-align:right">الاختبار</th>' +
            '<th style="background:#3a5a8c;color:#fff;padding:8px;text-align:center">المواصفة</th>' +
            '<th style="background:#3a5a8c;color:#fff;padding:8px;text-align:center">الحالة</th>' +
          '</tr></thead><tbody id="crRows">' + rows + '</tbody></table></div>' +
        '<p class="a-note" style="margin-top:10px;font-size:.78rem">«فيها بيانات» معناها إن التبويب فيه نتيجة مكتملة على الجهاز ده. لو علّمت على اختبار فاضي مش هيطلع في التقرير.</p>' +
      '</div>';

    var s2 = getSel();
    host.querySelectorAll('.cr-chk').forEach(function (cb) {
      cb.onchange = function () {
        var o = getSel(); o[cb.getAttribute('data-t')] = cb.checked ? 1 : 0; save(o);
        var tr = cb.closest('tr'); if (tr) tr.classList.toggle('off', !cb.checked);
        count();
      };
    });
    document.getElementById('crAll').onclick = function () { var o = getSel(); tests().forEach(function (t) { o[t] = 1; }); save(o); render(); };
    document.getElementById('crNone').onclick = function () { var o = {}; tests().forEach(function (t) { o[t] = 0; }); save(o); render(); };
    document.getElementById('crRefresh').onclick = render;
    document.getElementById('crPrint').onclick = function () {
      var s3 = getSel();
      var list3 = tests().filter(function (t) { return s3[t] && done(t); });
      if (!list3.length) { alert('مفيش اختبار معلّم وفيه بيانات. علّم على اختبار فيه نتيجة الأول.'); return; }
      if (window.printUnified) printUnified(list3);
    };
    count();
    function count() {
      var s3 = getSel(), el = document.getElementById('crMsg');
      if (!el) return;
      var picked = tests().filter(function (t) { return s3[t]; }).length;
      var ready = tests().filter(function (t) { return s3[t] && done(t); }).length;
      el.textContent = 'معلّم: ' + picked + ' · جاهز للطباعة: ' + ready;
    }
  }

  function boot() {
    if (!document.getElementById(HOST)) {
      var d = document.createElement('div');
      d.id = HOST; d.className = 'tab-section hidden';
      var m = document.getElementById('mainContent') || document.body;
      m.appendChild(d);
    }
    try { var H = hooks(); if (H && !H.ComboRpt) H.ComboRpt = { onShow: render }; } catch (e) {}
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.ASPH_COMBO = { render: render };
})();
