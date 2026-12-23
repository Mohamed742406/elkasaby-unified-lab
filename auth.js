/* ============================================================
   auth.js — الدخول بحساب جوجل للنظام الموحد
   Firebase Auth عبر REST: بنحفظ الـ refresh token ونستخدمه في تجديد
   التوكن، فمفيش كلمة سر ومفيش جلسة بتخلص في نص الشغل.
   الـ SDK (compat) بيتحمّل وقت الحاجة بس لفتح نافذة جوجل.
   ============================================================ */
(function () {
  if (window.ElkAuthFactory) return;

  window.ElkAuthFactory = function (cfg) {
    var FB = cfg || {};
    var C = {
      apiKey: FB.apiKey || "",
      projectId: FB.projectId || "",
      authDomain: FB.authDomain || (FB.projectId ? FB.projectId + ".firebaseapp.com" : ""),
      tok: "https://securetoken.googleapis.com",
      sdk: "https://www.gstatic.com/firebasejs/10.12.2/"
    };
    C.configured = !!(C.apiKey && C.projectId);

    var K = "elk_auth", _tok = null;

    function get() { try { return JSON.parse(localStorage.getItem(K) || "null"); } catch (e) { return null; } }
    function put(v) { try { if (v === null) localStorage.removeItem(K); else localStorage.setItem(K, JSON.stringify(v)); } catch (e) {} }
    function email() { var a = get(); return String((a && a.e) || "").toLowerCase(); }
    function signedIn() { var a = get(); return !!(a && a.rt); }
    function jwtUid(t) {
    try {
      var p = String(t).split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      while (p.length % 4) p += "=";
      var j = JSON.parse(decodeURIComponent(escape(atob(p))));
      return j.user_id || j.sub || "";
    } catch (e) { return ""; }
  }
  function uid() {
    var a = get();
    if (a && a.u) return String(a.u);
    if (_tok && _tok.t) { var u = jwtUid(_tok.t); if (u) { a = a || {}; a.u = u; put(a); return u; } }
    return "";
  }
  function saveAuth(a) {
      var prev = get() || {};
      put({
        rt: a.refreshToken || a.refresh_token || "",
        e: String(a.email || prev.e || "").toLowerCase(),
        n: a.name !== undefined ? String(a.name || "") : (prev.n || "")
      });
      _tok = null;
    }

    function token() {
      if (_tok && _tok.exp > Date.now() + 60000) return Promise.resolve(_tok.t);
      var a = get();
      if (!a || !a.rt) return Promise.reject(new Error("not-signed-in"));
      return fetch(C.tok + "/v1/token?key=" + C.apiKey, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(a.rt)
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.id_token) throw new Error("session-expired");
        if (j.refresh_token) saveAuth({ refreshToken: j.refresh_token, email: email() });
        _tok = { t: j.id_token, exp: Date.now() + (parseInt(j.expires_in, 10) || 3600) * 1000 };
        return _tok.t;
      });
    }

    function loadJs(u) {
      return new Promise(function (ok, no) {
        var x = document.createElement("script");
        x.src = u;
        x.onload = ok;
        x.onerror = function () { no(new Error("مفيش إنترنت — مش قادر أفتح صفحة جوجل")); };
        document.head.appendChild(x);
      });
    }
    function sdk() {
      if (window.firebase && window.firebase.auth) return Promise.resolve();
      return loadJs(C.sdk + "firebase-app-compat.js").then(function () {
        return loadJs(C.sdk + "firebase-auth-compat.js");
      });
    }
    function app() {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp({ apiKey: C.apiKey, authDomain: C.authDomain, projectId: C.projectId });
      }
      return window.firebase.auth();
    }

    function signInGoogle() {
      if (!C.configured) return Promise.reject(new Error("إعدادات Firebase ناقصة"));
      return sdk().then(function () {
        var p = new window.firebase.auth.GoogleAuthProvider();
        p.setCustomParameters({ prompt: "select_account" });
        return app().signInWithPopup(p).catch(function (e) {
          /* الموبايل بيقفل النافذة — بنحوّل لصفحة جوجل وبنرجع تاني */
          if (e && /popup|blocked|cancelled|operation-not-supported/i.test(String(e.code || e.message))) {
            try { localStorage.setItem("elk_g_redir", "1"); } catch (x) {}
            return app().signInWithRedirect(p);
          }
          throw e;
        });
      }).then(function (res) {
        if (!res || !res.user) return null;
        saveAuth({ refreshToken: res.user.refreshToken, email: res.user.email, name: res.user.displayName || "" });
        return { email: String(res.user.email || "").toLowerCase(), name: res.user.displayName || "" };
      });
    }

    /* الرجوع من صفحة جوجل */
    function finishRedirect() {
      if (!localStorage.getItem("elk_g_redir")) return Promise.resolve(null);
      return sdk().then(function () {
        return app().getRedirectResult();
      }).then(function (r) {
        try { localStorage.removeItem("elk_g_redir"); } catch (e) {}
        if (r && r.user) {
          saveAuth({ refreshToken: r.user.refreshToken, email: r.user.email, name: r.user.displayName || "" });
          return { email: String(r.user.email || "").toLowerCase(), name: r.user.displayName || "" };
        }
        return null;
      }).catch(function () { try { localStorage.removeItem("elk_g_redir"); } catch (e) {} return null; });
    }

    function signOut() {
      put(null); _tok = null;
      try { if (window.firebase && window.firebase.auth) window.firebase.auth().signOut(); } catch (e) {}
    }

    return {
      cfg: C, configured: C.configured, email: email, signedIn: signedIn, token: token, uid: uid,
      signInGoogle: signInGoogle, finishRedirect: finishRedirect, signOut: signOut
    };
  };
})();
