/* حفظ تلقائي — منصة الأسفلت
   • حفظ محلي فوري (بعد 0.8 ثانية من آخر تغيير) باستخدام saveTab الموجودة.
   • رفع للسحابة كل 20 ثانية بس لو فيه تغييرات، وبطابور لما النت يقطع.
   • مؤشر صغير جوه شريط التبويب — من غير أي إعادة رسم للفورم ومن غير رسائل منبثقة. */
(function () {
  'use strict';
  var INTERVAL = 20000, DEBOUNCE = 800;
  var dirty = false, timer = null, pushing = false, lastLocal = '', lastCloud = '';

  function ind() {
    var el = document.getElementById('asphAutoInd');
    if (el) return el;
    var host = document.getElementById('profileBar') || document.querySelector('#mainContent');
    if (!host) return null;
    el = document.createElement('span');
    el.id = 'asphAutoInd';
    el.className = 'no-print';
    el.style.cssText = 'font:700 11px Cairo,system-ui,sans-serif;color:#4b5b72;background:#eef3fb;border:1px solid #cfdcee;border-radius:999px;padding:3px 9px;margin-inline-start:8px;white-space:nowrap';
    el.textContent = 'حفظ تلقائي: جاهز';
    host.appendChild(el);
    return el;
  }
  function say(txt) { var e = ind(); if (e) e.textContent = txt; }
  function hm() { var d = new Date(); return d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }

  function curTab() { try { return (typeof currentTab !== 'undefined' && currentTab) ? currentTab : (window.currentTab || ''); } catch (e) { return window.currentTab || ''; } }
  function saveLocal() {
    var t = curTab();
    if (!t || t === 'ComboRpt') return;
    try {
      if (typeof saveTab === 'function') { saveTab(t); lastLocal = hm(); say('اتحفظ محليًا ' + lastLocal); }
    } catch (e) {}
  }
  function markDirty() {
    dirty = true;
    clearTimeout(timer);
    timer = setTimeout(saveLocal, DEBOUNCE);
  }
  function pushCloud() {
    if (!dirty || pushing) return;
    if (navigator.onLine === false) { say('مستني النت — محفوظ محليًا ' + (lastLocal || '')); return; }
    var S = window.ELKSYNC;
    if (!S || typeof S.pushAll !== 'function') { say('اتحفظ محليًا ' + (lastLocal || '')); return; }
    var logged = false; try { logged = !!(S.loggedIn && S.loggedIn()); } catch (e) {}
    if (!logged) { say('اتحفظ محليًا ' + (lastLocal || '') + ' · مش مسجل دخول للسحابة'); return; }
    pushing = true;
    var lab = '';
    try { lab = localStorage.getItem('asph_lab_name') || ''; } catch (e) {}
    Promise.resolve(S.pushAll(lab)).then(function () {
      dirty = false; lastCloud = hm(); pushing = false; say('اترفع للسحابة ' + lastCloud);
    }).catch(function () {
      pushing = false; say('محفوظ محليًا — الرفع هيعيد ' + (lastLocal || ''));
    });
  }

  function boot() {
    ind();
    document.addEventListener('input', markDirty, true);
    document.addEventListener('change', markDirty, true);
    setInterval(pushCloud, INTERVAL);
    window.addEventListener('online', function () { say('النت رجع — هيرفع'); setTimeout(pushCloud, 1500); });
    window.addEventListener('beforeunload', function () { try { saveLocal(); } catch (e) {} });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.ASPHAUTO = { flush: pushCloud, save: saveLocal };
})();
