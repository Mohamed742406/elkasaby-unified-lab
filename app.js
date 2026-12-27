/* ============================================================================
   منظومة القصبي — النظام الموحد للمختبر
   الطبقة المشتركة: الدخول، مساحة العمل، السجلات، وربط الأقسام.
   كل إعدادات Firebase في مكان واحد: CFG تحت. لو apiKey فاضي → وضع تجريبي محلي.
   ========================================================================== */
const CFG = {
  firebase: {
    apiKey: 'AIzaSyApfaRj4mvE0Ttz5gp03qcVVq3veL4sKv4',   // نفس مشروع المنصات: elkasaby-lab-reports
    projectId: 'elkasaby-lab-reports',
    authDomain: 'elkasaby-lab-reports.firebaseapp.com'
  },
  labName: 'منظومة القصبي',
  sections: [
    { key:'soil',     name:'قسم التربة',    en:'Soil',      color:'var(--soil)',     entry:'sections/soil/index.html',     tabs:24, tabList:['D6913','D4318','D1883','D2216','D698','CBR'],
      hide:['#elkBanner','#sidebarNav','#elkStatus','#elkMenuBtn','#elkNavBack'], defaultTab:'tabD6913' },
    { key:'asphalt',  name:'قسم الأسفلت',   en:'Asphalt',   color:'var(--asphalt)',  entry:'sections/asphalt/index.html',  tabs:22, tabList:['D6927','C136','D2726','D2041','T283'],
      hide:['#elkBanner','header#elkBanner','#langBtnSec','.lang-btn','#accentSelect','label[for="accentSelect"]','#sidebarNav','#elkMenuBtn','#elkNavBack'], defaultTab:'tabC136' },
    { key:'concrete', name:'قسم الخرسانة',  en:'Concrete',  color:'var(--concrete)', entry:'sections/concrete/c39.html',   tabs:15, tabList:['C39','C127','C136','C29','C143','ECP 203'],
      hide:['aside.cc-side','.mbar','.cc-navov','header.top','header.sticky','.cc-cover','#cc-splitbn','#cc-splitbar','nav.cc-bn','nav.side','#sd'], defaultTab:null,
      pageTabs:[['c39.html','C39 مقاومة الانضغاط'],['index.html','لوحة التحكم'],['tests.html','اختبارات صلاحية المواد'],['quality.html','فحص المطابقة'],['mix.html','تصميم الخلطة ACI'],['bs.html','تصميم BS'],['mixengine.html','الخلطة الاقتصادية'],['mixcalib.html','معايرة الخلطة'],['cubes.html','المكعبات'],['tech.html','ورقة الفني'],['stats.html','الإحصاء'],['samples.html','سجل العينات'],['clients.html','سجل العملاء'],['project.html','بيانات المشروع'],['combined.html','التقرير المجمع'],['reports.html','تقارير المحطة'],['c136.html','C136 التحليل المنخلي'],['c127.html','C127 خشن'],['c128.html','C128 ناعم'],['c29.html','C29 الكثافة الظاهرية'],['c88.html','C88 الأصالة'],['c142.html','C142 كتل الطين'],['c117.html','C117 الأنعم من #200'],['c131.html','C131 لوس أنجلوس'],['d2419.html','D2419 المكافئ الرملي'],['d4791.html','D4791 المفلطحة'],['c40.html','C40 الشوائب العضوية']] },
    { key:'plate',    name:'قسم التحميل',   en:'Plate Load',color:'var(--plate)',    entry:'sections/plate/ecp.html',      tabs:4,  tabList:['ECP','BS','ASTM','DIN'],
      hide:['header.top','footer','.crumbs','#langBtn'], defaultTab:null }
  ],
  materials: { soil:'تربة', asphalt:'أسفلت', concrete:'خرسانة', plate:'تحميل' },
  matLetter: { soil:'S', asphalt:'A', concrete:'C', plate:'P' },
  pages: {
    home:'لوحة التحكم', samples:'سجل العينات', clients:'العملاء والمشاريع', users:'المستخدمون والصلاحيات',
    settings:'الإعدادات والقوائم', workspace:'بيانات المساحة', workspaces:'مساحات العمل',
    soil:'قسم التربة', asphalt:'قسم الأسفلت', concrete:'قسم الخرسانة', plate:'قسم التحميل'
  },
  pageGroups: [
    { t:'الرئيسية', pages:['home'] },
    { t:'السجلات المشتركة', pages:['samples','clients'] },
    { t:'الأقسام', pages:['soil','asphalt','concrete','plate'] },
    { t:'الإدارة', pages:['users','settings','workspace','workspaces'] }
  ],
  roles: {
    gm:             { label:'المدير العام',                 pages:['home','samples','clients','users','settings','workspace','workspaces','soil','asphalt','concrete','plate'] },
    tech_manager:   { label:'المدير الفني',                 pages:['home','samples','clients','users','settings','workspace','workspaces','soil','asphalt','concrete','plate'] },
    qc_manager:     { label:'مدير الجودة',                  pages:['home','samples','clients','soil','asphalt','concrete','plate'] },
    lab_supervisor: { label:'مشرف المختبر',                 pages:['home','samples','clients','soil','asphalt','concrete','plate'] },
    sample_clerk:   { label:'مسؤول استلام وتسجيل العينات',   pages:['home','samples'] },
    lab_tech:       { label:'فني المختبر',                  pages:['home','samples','soil','asphalt','concrete','plate'] },
    site_tech:      { label:'فني الموقع',                   pages:['home','samples'] }
  },
  statuses: { received:'تم الاستلام', testing:'قيد الاختبار', done:'مكتمل', reported:'تقرير صادر' },
  refLists: {
    technicians:'الفنيين', engineers:'المهندسين', consultants:'الاستشاريين',
    owners:'الملاك', contractors:'المقاولين', backfill:'نوع الردم',
    plateDia:'أقطار اللوح', titles:'المسميات الوظيفية'
  },
  headerFields: [
    { k:'contractor',   l:'المقاول',            ref:'contractors' },
    { k:'owner',        l:'المالك',             ref:'owners' },
    { k:'project',      l:'المشروع',            ro:true },
    { k:'consultant',   l:'الاستشاري',          ref:'consultants' },
    { k:'site',         l:'الموقع' },
    { k:'material',     l:'الماتريال المستخدم' },
    { k:'testLocation', l:'موقع الاختبار' },
    { k:'technician',   l:'فني الاختبار',       ref:'technicians' },
    { k:'preparer',     l:'معد التقرير',        ref:'engineers' },
    { k:'testDate',     l:'تاريخ الاختبار',     type:'date' },
    { k:'reportDate',   l:'تاريخ التقرير',      type:'date' },
    { k:'orderNo',      l:'رقم الطلب' },
    { k:'testNumber',   l:'رقم الاختبار', ro:true },
    { k:'testCode',     l:'كود الاختبار', ro:true },
    { k:'elevation',    l:'Elevation' },
    { k:'temperature',  l:'درجة الحرارة' },
    { k:'humidity',     l:'الرطوبة' },
    { k:'longitude',    l:'Longitude' },
    { k:'latitude',     l:'Latitude' }
  ],
  recNav: [
    { t:'الرئيسية', n:0 }, { t:'تسجيل عينة', n:1 }, { t:'الاستلام والتسليم', n:2 },
    { t:'سجل العينات', n:3 }, { t:'سجل العملاء', n:4 }, { t:'الإشعارات', n:5 },
    { t:'الإعدادات', n:6 }, { t:'المستخدمون والصلاحيات', n:7 }, { t:'الحساب والمزامنة', n:8 }
  ],
  plateStages: [
    { key:'c1', label:'Load Cycle 1', load:0.75 },
    { key:'c2', label:'Load Cycle 2', load:1.5 },
    { key:'c3', label:'Load Cycle 3', load:2.25 },
    { key:'c4', label:'Load Cycle 4', load:3 },
    { key:'c5', label:'Load Cycle 5', load:3.75 },
    { key:'c6', label:'Load Cycle 6', load:4.5 },
    { key:'u1', label:'Unloading Cycle 1', load:3 }
  ]
};;
const LIVE = !!(CFG.firebase.apiKey && CFG.firebase.projectId);
/* الدخول بحساب جوجل فقط — Firebase Auth (نفس مشروع المنصات). الملف auth.js بيوفّر المحرك. */
const AUTH = (window.ElkAuthFactory ? window.ElkAuthFactory(CFG.firebase) : null);

/* ---------------------------------------------------------------- utilities */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const pad = (n, w) => String(n).padStart(w, '0');
function dayOfYear(d) { const t = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); return Math.floor((t - Date.UTC(d.getFullYear(), 0, 1)) / 864e5) + 1; }
function todayISO() { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1, 2) + '-' + pad(d.getDate(), 2); }
function fmtDate(iso) { if (!iso) return ''; return iso.slice(0, 10); }
function svg(name, size) {
  const p = {
    home:'M3 10.5 12 3l9 7.5V21H3z', grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    list:'M4 6h16M4 12h16M4 18h16', users:'M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M22 19v-1a4 4 0 0 0-3-3.87',
    flask:'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3', qr:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z',
    out:'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01', plus:'M12 5v14M5 12h14', menu:'M4 7h16M4 12h16M4 17h16',
    back:'M9 6l6 6-6 6', down:'M6 9l6 6 6-6', lock:'M6 11h12v10H6zM9 11V8a3 3 0 0 1 6 0v3', chart:'M4 20V10M10 20V4M16 20v-7M22 20H2'
  }[name] || 'M4 12h16';
  return '<svg viewBox="0 0 24 24" width="' + (size || 16) + '" height="' + (size || 16) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' + p + '"/></svg>';
}


/* ===== الأدوار والصلاحيات ===== */
let ROLEPERM = {};
function rolePages(roleKey) {
  if (ROLEPERM && ROLEPERM[roleKey]) return ROLEPERM[roleKey];
  return (CFG.roles[roleKey] || {}).pages || ['home'];
}
async function loadRolePerms() {
  if (LIVE) { const d = await Store.get('labs/' + Store.lab + '/roleperm/main'); ROLEPERM = (d && d.perms) || {}; }
  else { ROLEPERM = LS.get('roleperm', {}); }
}
async function saveRolePerms() {
  if (LIVE) await Store.put('labs/' + Store.lab + '/roleperm/main', { perms: ROLEPERM });
  else LS.set('roleperm', ROLEPERM);
}
function allowedPages(u) {
  const base = rolePages(u.role);
  const extra = u.pages || [];
  return Array.from(new Set(base.concat(extra)));
}
function can(pageKey) {
  const u = Store.user;
  if (!u) return false;
  return (u.pages || rolePages(u.role)).indexOf(pageKey) >= 0;
}
function roleLabel(u) { return (CFG.roles[(u && u.role) || ''] || {}).label || ''; }

/* مسار آمن لاسم مستند: بنشفّر المسافات والحروف المخفية ونسيب @ و . زي ما هما */
function docId(id) { return encodeURIComponent(String(id)).replace(/%40/g, '@'); }

/* نسخ محتملة من اسم مستند المستخدم — المسافات والحروف المخفية بتبوّظ المطابقة */
function profileIdVariants(e) {
  const out = [];
  const add = v => { if (v && out.indexOf(v) < 0) out.push(v); };
  add(e);
  const junk = [' ', '\u00a0', '\u200b', '\u200e', '\u200f', '\t'];
  junk.forEach(t => add(e + t));
  junk.forEach(t => add(t + e));
  add(e.toUpperCase());
  return out;
}

/* ------------------------------------------------------------------- store */
/* واجهة واحدة للبيانات: وضع تجريبي (localStorage) أو Firestore REST. */
const LS = {
  get(k, d) { try { const v = localStorage.getItem('elk_u_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { localStorage.setItem('elk_u_' + k, JSON.stringify(v)); }
};

/* ---- مقاس لابل العينة محفوظ في بيانات المختبر على الحساب ---- */
function labelSizeOf(settings) { return settings && settings.labelSize === '80' ? '80' : '58'; }

const Store = {
  mode: LIVE ? 'firestore' : 'demo',
  token: null, user: null, lab: null,

  /* ---- auth: تسجيل دخول جوجل فقط (مفيش إيميل ولا كلمة سر) ---- */
  async signInGoogle() {
    if (!AUTH || !AUTH.configured) throw new Error('النظام مش مربوط بفايربيز — إعدادات Firebase ناقصة');
    const r = await AUTH.signInGoogle();
    if (!r) return null;                     /* الموبايل: فتح صفحة جوجل وبيرجع هنا */
    return this.attachProfile(r.email, r.name);
  },
  /* بعد الدخول بجوجل: نجيب مستند lab_users/{email} وناخد منه المختبر والدور.
     اسم المستند ساعات بيتكتب فيه مسافة أو حرف مخفي — فبندوّر على نسخ من الـID
     وبعد كده على المجموعة نفسها لو القواعد بتسمح، ولو لقيناه بنصلّح الـID. */
  async docOr404(path) {
    try { const j = await this.fsReq(path); return this.dec({ mapValue: { fields: j.fields || {} } }); }
    catch (e) {
      const m = String((e && e.message) || '');
      if (/NOT_FOUND|404|not\s*found/i.test(m)) return null;
      if (/UNAUTHENTICATED|401|invalid authentication/i.test(m)) { try { AUTH.signOut(); } catch (x) {} throw new Error('انتهت جلسة الدخول — اضغط «الدخول بحساب جوجل» تاني.'); }
      if (/PERMISSION_DENIED|403|insufficient/i.test(m)) throw new Error('مش قادر أقرأ بيانات حسابك — إعداد الصلاحيات في فايربيز لسه مش مكتمل. كلّم المدير الفني.');
      throw e;
    }
  },
  async profileOf(email) {
    const clean = String(email || '').trim().toLowerCase();
    if (!LIVE) {
      const users = LS.get('users', {}) || {};
      const hit = Object.keys(users).find(k => k.trim().toLowerCase() === clean);
      return hit ? users[hit] : null;
    }
    for (const id of profileIdVariants(clean)) {
      const prof = await this.docOr404('lab_users/' + docId(id));
      if (prof) {
        if (id !== clean) { console.info('[lab_users] اتلقى المستند تحت ID مختلف («' + id + '») — هيتصلّح لـ «' + clean + '»'); this.repairProfile(id, clean, prof); }
        return prof;
      }
    }
    /* آخر محاولة: نقرا المجموعة (لو القواعد بتسمح) ونطابق الـID أو حقل email */
    try {
      const rows = await this.list('lab_users');
      const hit = rows.find(r => String(r._id || '').trim().toLowerCase() === clean || String(r.email || '').trim().toLowerCase() === clean);
      if (hit) {
        const id = String(hit._id || ''); const prof = Object.assign({}, hit); delete prof._id;
        console.info('[lab_users] اتلقى المستند بالبحث في المجموعة («' + id + '»)');
        if (id.trim().toLowerCase() !== clean) this.repairProfile(id, clean, prof);
        return prof;
      }
    } catch (e) { /* القواعد بتمنع list — عادي */ }
    return null;
  },
  /* إصلاح اسم المستند: نكتب نسخة بالـID النضيف بنفس البيانات */
  async repairProfile(oldId, cleanId, prof) {
    try {
      if (!prof || !prof.lab || !prof.role) return;
      await this.put('lab_users/' + docId(cleanId), { name: prof.name || '', role: prof.role, lab: prof.lab, active: prof.active !== false, pages: prof.pages || [] });
      console.info('[lab_users] اتصلّح اسم المستند من «' + oldId + '» لـ «' + cleanId + '»');
    } catch (e) { console.warn('[lab_users] تعذر إصلاح اسم المستند:', e && e.message); }
  },
  async attachProfile(email, name) {
    email = String(email || '').toLowerCase().trim();
    const prof = await this.profileOf(email);
    if (!prof) throw new Error('الإيميل ' + email + ' مش مضاف في أي مساحة عمل — اطلب من مدير المساحة يضيف إيميلك.');
    if (prof.active === false) throw new Error('الحساب موقوف — كلّم مدير المساحة');
    /* مساحات المستخدم: خريطة {معرّف المساحة: الدور} — والحسابات القديمة عندها lab + role بس */
    let labs = (prof.labs && typeof prof.labs === 'object') ? prof.labs : null;
    if (!labs || !Object.keys(labs).length) labs = (prof.lab && prof.role) ? { [prof.lab]: prof.role } : null;
    if (!labs) throw new Error('حسابك مش مربوط بمساحة عمل — مدير المساحة لازم يضيفك فيها.');
    const active = (prof.lab && labs[prof.lab]) ? prof.lab : Object.keys(labs)[0];
    let role = labs[active];
    /* الدور الرسمي من مستند عضوية المساحة؛ ولو مش موجود (حساب قديم) ننشئه مرة واحدة */
    try {
      const m = await this.docOr404('labs/' + active + '/members/' + docId(email));
      if (m && m.role) role = m.role;
      else if (['gm', 'tech_manager'].indexOf(role) >= 0) {
        await this.put('labs/' + active + '/members/' + docId(email), {
          email: email, name: prof.name || name || '', role: role, active: true, pages: [], joinedAt: new Date().toISOString()
        });
      }
    } catch (e) {}
    if (!CFG.roles[role]) throw new Error('الدور المسجّل لحسابك غير معروف: «' + role + '». الأدوار المسموحة: ' + Object.keys(CFG.roles).join(' / '));
    try {
      var myUid = (AUTH && AUTH.uid) ? AUTH.uid() : '';
      if (myUid && prof.uid !== myUid) {
        await this.fsReq('lab_users/' + docId(email) + '?updateMask.fieldPaths=uid',
          { method: 'PATCH', body: { fields: { uid: { stringValue: myUid } } } });
        prof.uid = myUid;
      }
    } catch (e) { console.warn('[lab_users] تعذر تثبيت uid:', e && e.message); }
    this.user = { email: email, uid: prof.uid || '', name: prof.name || name || email, role: role, lab: active, labs: labs, pages: allowedPages({ role: role, pages: prof.pages || [] }) };
    this.lab = active;
    LS.set('session', this.user);
    try {
      if (prof.lab !== active) await this.fsReq('lab_users/' + docId(email) + '?updateMask.fieldPaths=lab', { method: 'PATCH', body: { fields: { lab: { stringValue: active } } } });
    } catch (e) {}
    return this.user;
  },
  async resume() {
    const s = LS.get('session', null);
    if (!s || !s.lab) return null;
    if (AUTH && AUTH.configured) {
      try { await AUTH.token(); } catch (e) { localStorage.removeItem('elk_u_session'); return null; }
    }
    /* الحساب الموقوف ميفتحش حتى لو عنده جلسة قديمة */
    try {
      const prof = await this.profileOf(s.email);
      if (prof && prof.active === false) {
        LS.set('session', null); localStorage.removeItem('elk_u_session');
        try { AUTH && AUTH.signOut && AUTH.signOut(); } catch (e) {}
        this.suspended = { email: s.email, name: prof.name || s.name || s.email };
        return null;
      }
      const mem = await this.docOr404('labs/' + s.lab + '/members/' + docId(String(s.email || '').toLowerCase()));
      if (mem && mem.active === false) {
        LS.set('session', null); localStorage.removeItem('elk_u_session');
        try { AUTH && AUTH.signOut && AUTH.signOut(); } catch (e) {}
        this.suspended = { email: s.email, name: mem.name || s.name || s.email };
        return null;
      }
    } catch (e) { console.warn('resume: فحص إيقاف الحساب', e && e.message); }
    this.user = s; this.lab = s.lab; return s;
  },
  signOut() { try { if (AUTH) AUTH.signOut(); } catch (e) {} this.user = null; this.lab = null; this.token = null; localStorage.removeItem('elk_u_session'); location.hash = '#/login'; },

  /* ---- firestore primitives ---- */
  enc(v) {
    if (v === null || v === undefined) return { nullValue: null };
    if (typeof v === 'string') return { stringValue: v };
    if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
    if (typeof v === 'boolean') return { booleanValue: v };
    if (Array.isArray(v)) return { arrayValue: { values: v.map(x => this.enc(x)) } };
    const f = {}; Object.keys(v).forEach(k => f[k] = this.enc(v[k])); return { mapValue: { fields: f } };
  },
  dec(v) {
    if (!v) return null;
    if ('stringValue' in v) return v.stringValue;
    if ('integerValue' in v) return Number(v.integerValue);
    if ('doubleValue' in v) return v.doubleValue;
    if ('booleanValue' in v) return v.booleanValue;
    if ('nullValue' in v) return null;
    if ('arrayValue' in v) return (v.arrayValue.values || []).map(x => this.dec(x));
    if ('mapValue' in v) { const o = {}; const f = v.mapValue.fields || {}; Object.keys(f).forEach(k => o[k] = this.dec(f[k])); return o; }
    return null;
  },
  fsUrl(path) { return 'https://firestore.googleapis.com/v1/projects/' + CFG.firebase.projectId + '/databases/(default)/documents/' + path; },
  async fsReq(path, opts) {
    const o = opts || {};
    const headers = Object.assign({ 'Content-Type': 'application/json' }, o.headers || {});
    const fresh = async () => { if (AUTH && AUTH.configured) { try { this.token = await AUTH.token(); } catch (e) {} } };
    await fresh();
    if (this.token) headers.Authorization = 'Bearer ' + this.token;
    const call = () => fetch(this.fsUrl(path) + (o.qs || ''), { method: o.method || 'GET', headers, body: o.body ? JSON.stringify(o.body) : undefined });
    let r = await call();
    if (r.status === 401) { await fresh(); if (this.token) headers.Authorization = 'Bearer ' + this.token; r = await call(); }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error((j.error && j.error.message) || ('HTTP ' + r.status));
    return j;
  },
  async get(path) {
    if (!LIVE) { const all = LS.get('db', {}); return all[path] || null; }
    try { const j = await this.fsReq(path); return this.dec({ mapValue: { fields: j.fields || {} } }); }
    catch (e) { return null; }
  },
  async put(path, obj) {
    if (!LIVE) { const all = LS.get('db', {}); all[path] = Object.assign({}, all[path] || {}, obj); LS.set('db', all); return obj; }
    const fields = {}; Object.keys(obj).forEach(k => fields[k] = this.enc(obj[k]));
    await this.fsReq(path, { method: 'PATCH', body: { fields } });
    return obj;
  },
  async list(colPath) {
    if (!LIVE) { const all = LS.get('db', {}); return Object.keys(all).filter(k => k.indexOf(colPath + '/') === 0 && k.split('/').length === colPath.split('/').length + 1).map(k => Object.assign({ _id: k.split('/').pop() }, all[k])); }
    const j = await this.fsReq(colPath, { qs: '?pageSize=300' });
    return (j.documents || []).map(d => Object.assign({ _id: d.name.split('/').pop() }, this.dec({ mapValue: { fields: d.fields || {} } })));
  },
  async add(colPath, obj) {
    const id = obj._id || (Date.now().toString(36) + Math.random().toString(36).slice(2, 7));
    await this.put(colPath + '/' + id, obj);
    return Object.assign({ _id: id }, obj);
  },
  /* counters: labs/{lab}/counters/{YY-DDD} */
  async nextSampleCode(material) {
    const d = new Date(); const yy = pad(d.getFullYear() % 100, 2); const doy = pad(dayOfYear(d), 3);
    const base = (LABPREFIX || 'ST') + '-' + CFG.matLetter[material] + '-' + yy + '-' + doy;
    const key = yy + '-' + doy + '-' + material;
    const path = 'labs/' + this.lab + '/counters/' + key;
    const cur = await this.get(path);
    const n = ((cur && cur.n) || 0) + 1;
    await this.put(path, { n: n, at: new Date().toISOString() });
    return n === 1 ? base : base + '-' + n;
  }
};

/* ===== سجل العينات — مصدر واحد للبيانات على حسابك في فايربيز =====
   كل عينة مستند في labs/{lab}/samples فيه: الكود + المادة + الاختبارات المطلوبة + بيانات العينة،
   والنتايج في labs/{lab}/reports/{code}__{test}. مفيش أي بيانات تجريبية ومفيش تخزين على الجهاز. */
const MAT2SEC = { C: 'concrete', S: 'soil', A: 'asphalt', P: 'plate' };
let LABPREFIX = 'ST';

/* أي بيانات ديمو اتحفظت على الجهاز من النسخ القديمة تتشال مرة واحدة */
function cleanLegacyStorage() {
  try {
    ['samples_system_v2', 'samples_system_v1', 'elk_src_demo_seeded', 'elk_u_db', 'elk_u_seeded',
      'lss_sync_base', 'lss_sync_conf', 'lss_me', 'lss_auth'].forEach(k => localStorage.removeItem(k));
  } catch (e) {}
}

function sampleSection(sm) { return sm.material || MAT2SEC[sm.mat] || 'concrete'; }
function sampleDate(sm) { return String(sm.date || sm.createdAt || '').slice(0, 10); }
function sampleKey(sm) { return sm.code || sm._id || ''; }
function matName(k) { return CFG.materials[k] || k; }
function testTitle(code) { const T = (typeof TEST_SPECS !== 'undefined' ? TEST_SPECS : {}); const sp = T[code]; return sp ? sp.title : ''; }
function testsFor(material) {
  const T = (typeof TEST_SPECS !== 'undefined' ? TEST_SPECS : {}), M = (typeof TEST_MAT !== 'undefined' ? TEST_MAT : {});
  return Object.keys(T).filter(k => (M[k] || 'concrete') === material);
}
function sampleTestLabels(sm) { return (sm.tests || []).slice(); }
function reportIdOf(sm, test) { return sampleKey(sm) + '__' + test; }
function reportOf(reports, sm, test) { return (reports || []).find(r => r._id === reportIdOf(sm, test)) || null; }
function sampleStatus(sm, reports) {
  const tests = sm.tests || [];
  const done = tests.filter(t => reportOf(reports, sm, t)).length;
  if (!tests.length) return 'received';
  if (done === 0) return sm.status === 'testing' ? 'testing' : 'received';
  if (done === tests.length) return sm.status === 'reported' ? 'reported' : 'done';
  return 'testing';
}
function arPlural(n, one, two, few, many) {
  const k = Math.abs(n) % 100, k1 = k % 10;
  if (n === 1) return one;
  if (n === 2) return two;
  if (k1 >= 3 && k1 <= 10 && !(k >= 11 && k <= 99)) return few;
  return many;
}
function dmy(iso) { const v = String(iso || '').slice(0, 10); const m = v.match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? (m[3] + '/' + m[2] + '/' + m[1]) : v; }

/* كود العينة: ST-C-26-337 — بادئة + حرف المادة + السنة + يوم السنة، والتاني في نفس اليوم -1 وهكذا */
function codeBase(material, d) {
  d = d || new Date();
  return (LABPREFIX || 'ST') + '-' + CFG.matLetter[material] + '-' + pad(d.getFullYear() % 100, 2) + '-' + pad(dayOfYear(d), 3);
}
async function peekSampleCode(material) {
  const d = new Date();
  const base = codeBase(material, d);
  const key = pad(d.getFullYear() % 100, 2) + '-' + pad(dayOfYear(d), 3) + '-' + material;
  let cur = null;
  try { cur = await Store.get('labs/' + Store.lab + '/counters/' + key); } catch (e) { cur = null; }
  const n = ((cur && cur.n) || 0) + 1;
  return n === 1 ? base : base + '-' + n;
}
async function saveSampleRecord(rec, id) {
  const now = new Date().toISOString();
  const out = Object.assign({}, rec);
  out.updatedAt = now;
  out.updatedBy = (Store.user && Store.user.name) || '';
  if (!id) {
    out.createdAt = now; out.createdBy = out.updatedBy;
    out.ownerEmail = myEmail(); out.ownerName = out.updatedBy;
  } else if (!out.ownerEmail) {
    const prev = (await Store.get('labs/' + Store.lab + '/samples/' + id)) || {};
    if (prev.ownerEmail) { out.ownerEmail = prev.ownerEmail; out.ownerName = prev.ownerName || ''; }
  }
  const docId = id || (Date.now().toString(36) + Math.random().toString(36).slice(2, 7));
  await Store.put('labs/' + Store.lab + '/samples/' + docId, out);
  return docId;
}
async function deleteSampleRecord(id) {
  await Store.fsReq('labs/' + Store.lab + '/samples/' + id, { method: 'DELETE' });
}
async function markTestDone(sm, test) {
  const now = new Date().toISOString();
  const results = Object.assign({}, sm.results || {});
  results[test] = { at: now, by: (Store.user && Store.user.name) || '' };
  const done = (sm.tests || []).filter(t => results[t]).length;
  const status = done >= (sm.tests || []).length ? 'done' : 'testing';
  try { await Store.put('labs/' + Store.lab + '/samples/' + sm._id, { results, status, updatedAt: now }); } catch (e) {}
}

/* رسالة سريعة أسفل الشاشة */
function toastMsg(msg, err) {
  let el = document.getElementById('elkToast');
  if (!el) { el = document.createElement('div'); el.id = 'elkToast'; document.body.appendChild(el); }
  el.className = 'elkt' + (err ? ' err' : '');
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(window.__elkToastT);
  window.__elkToastT = setTimeout(() => { el.style.display = 'none'; }, 3400);
}

/* لابل العينة (حراري 58 / 80 مم): كود + باركود/QR + الاختبارات + التاريخ — بدون بيانات العميل */
function printSampleLabel(sm, settings) {
  const sz = (settings && settings.labelSize === '80') ? 80 : 58;
  const code = sampleKey(sm);
  const h = sz === 80 ? 34 : 25;
  let qr = '';
  try { const q = qrcode(0, 'M'); q.addData(code); q.make(); qr = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch (e) {}
  const tests = (sm.tests || []).join(' · ');
  const doc = '<!doctype html><html dir="rtl"><head><meta charset="utf-8"><title>' + esc(code) + '</title>' +
    '<style>@page{size:' + sz + 'mm ' + h + 'mm;margin:2mm}' +
    'body{margin:0;font-family:Cairo,Tahoma,sans-serif;color:#111}' +
    '.lb{display:flex;gap:2mm;align-items:center;padding:1mm}' +
    '.qr svg{width:' + (sz === 80 ? 20 : 15) + 'mm;height:' + (sz === 80 ? 20 : 15) + 'mm;display:block}' +
    '.id{font-weight:800;font-size:' + (sz === 80 ? 17 : 13) + 'pt;direction:ltr;letter-spacing:.3px}' +
    '.t{font-size:' + (sz === 80 ? 9 : 8) + 'pt;font-weight:700;margin-top:1mm}' +
    '.m{font-size:' + (sz === 80 ? 8 : 7) + 'pt;color:#333;margin-top:.6mm}' +
    '</style></head><body><div class="lb"><div class="qr">' + qr + '</div><div>' +
    '<div class="id">' + esc(code) + '</div>' +
    '<div class="t">' + esc(matName(sampleSection(sm))) + ' · ' + esc(dmy(sampleDate(sm))) + '</div>' +
    '<div class="m">' + esc(tests) + '</div>' +
    '<div class="m">' + esc((settings && settings.name) || '') + '</div>' +
    '</div></div></body></html>';
  const w = window.open('', '_blank', 'width=460,height=340');
  if (!w) { toastMsg('المتصفح منع نافذة الطباعة — اسمح بالنوافذ المنبثقة وجرب تاني', true); return; }
  w.document.open(); w.document.write(doc); w.document.close();
  setTimeout(() => { try { w.focus(); w.print(); } catch (e) {} }, 400);
}

/* ============================================================================
   مساحات العمل — كل مختبر مساحة مستقلة باسمها وفريقها وبياناتها وكليشيهها
   ========================================================================== */

/* ---------- أدوات الصور: تصغير + معاينة ---------- */
function readImageFile(file, maxW, cb) {
  if (!file) return;
  const fr = new FileReader();
  fr.onload = () => {
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, maxW / (img.width || maxW));
        const cv = document.createElement('canvas');
        cv.width = Math.round((img.width || maxW) * scale);
        cv.height = Math.round((img.height || maxW) * scale);
        const cx = cv.getContext('2d');
        cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height);
        cx.drawImage(img, 0, 0, cv.width, cv.height);
        cb(cv.toDataURL('image/jpeg', 0.82));
      } catch (e) { cb(fr.result); }
    };
    img.onerror = () => cb(fr.result);
    img.src = fr.result;
  };
  fr.readAsDataURL(file);
}

/* ---------- بيانات المساحة ---------- */
async function loadSettings() {
  const s = (await Store.get('labs/' + Store.lab + '/settings/main')) || {};
  return s;
}
async function loadLetterhead() {
  try { return (await Store.get('labs/' + Store.lab + '/settings/letterhead')) || {}; } catch (e) { return {}; }
}
async function saveWorkspaceData(rec) {
  await Store.put('labs/' + Store.lab + '/settings/main', rec);
  LABPREFIX = String(rec.codePrefix || 'ST').trim().toUpperCase() || 'ST';
}

/* ---------- قائمة مساحات المستخدم ---------- */
async function loadWorkspaceList() {
  const labs = (Store.user && Store.user.labs) || {};
  const ids = Object.keys(labs);
  const out = [];
  for (const id of ids) {
    let nm = '';
    try { const w = await Store.get('workspaces/' + id); nm = (w && w.name) || ''; } catch (e) {}
    out.push({ id: id, name: nm, role: labs[id] });
  }
  return out;
}

async function switchWorkspace(id) {
  if (!id || id === Store.lab) return;
  const labs = Object.assign({}, (Store.user && Store.user.labs) || {});
  if (!labs[id]) { toastMsg('مش عضو في المساحة دي', true); return; }
  try {
    await Store.fsReq('lab_users/' + docId(Store.user.email) + '?updateMask.fieldPaths=lab', {
      method: 'PATCH', body: { fields: { lab: { stringValue: id } } }
    });
  } catch (e) { toastMsg('مش قادر أبدّل المساحة: ' + e.message, true); return; }
  Store.lab = id;
  Store.user.lab = id;
  Store.user.role = labs[id];
  Store.user.pages = allowedPages({ role: labs[id], pages: Store.user.pages || [] });
  LS.set('session', Store.user);
  toastMsg('اتحوّلت لمساحة العمل');
  location.hash = '#/home';
  route();
}

/* ---------- إنشاء مساحة عمل جديدة ---------- */
async function createWorkspace(rec) {
  const id = 'ws-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const email = Store.user.email;
  const now = new Date().toISOString();
  /* ١) مستند المساحة — المالك هو منشئها */
  await Store.put('workspaces/' + id, { name: rec.name, owner: email, createdAt: now });
  /* ٢) عضويتها: المنشئ مدير عام */
  await Store.put('labs/' + id + '/members/' + docId(email), {
    email: email, name: Store.user.name || '', role: 'gm', active: true, pages: [], joinedAt: now
  });
  /* ٣) بيانات المساحة */
  await Store.put('labs/' + id + '/settings/main', {
    name: rec.name, address: rec.address || '', phone: rec.phone || '', email: rec.email || '',
    city: rec.city || '', codePrefix: (rec.codePrefix || 'ST').toUpperCase(), labelSize: rec.labelSize === '80' ? '80' : '58'
  });
  if (rec.logo) await Store.put('labs/' + id + '/settings/main', { logo: rec.logo });
  /* ٤) فهرس مساحات المستخدم */
  const labs = Object.assign({}, Store.user.labs || {});
  labs[id] = 'gm';
  await Store.put('lab_users/' + docId(email), { name: Store.user.name || '', lab: id, labs: labs, active: true });
  Store.user.labs = labs;
  Store.lab = id; Store.user.lab = id; Store.user.role = 'gm';
  Store.user.pages = allowedPages({ role: 'gm', pages: [] });
  LS.set('session', Store.user);
  return id;
}

/* ---------- شريط المساحة في الهيدر ---------- */
function wsChip() {
  const name = (window.__wsName || '') || 'مساحة بدون اسم';
  return '<button class="tbtn wsbtn" id="wsBtn" title="مساحات العمل"><span class="wsdot"></span><span class="lbl">' + esc(name) + '</span><span class="lbl-s">▾</span></button>';
}

/* ---------- شاشة مساحات العمل: القائمة + إنشاء ---------- */
async function viewWorkspaces() {
  const settings = await loadSettings();
  const list = await loadWorkspaceList();
  const rows = list.map(w => '<tr><td class="full" data-l="المساحة"><b>' + esc(w.name || w.id) + '</b></td>' +
    '<td data-l="دورك">' + esc((CFG.roles[w.role] || {}).label || w.role) + '</td>' +
    '<td data-l="الحالة">' + (w.id === Store.lab ? '<span class="badge b-green"><span class="dot"></span>المفتوحة دلوقتي</span>' : '<span class="badge b-gray"><span class="dot"></span>متاحة</span>') + '</td>' +
    '<td style="white-space:nowrap">' + (w.id === Store.lab ? '' : '<button class="btn sm pri" data-sw="' + esc(w.id) + '">فتح</button>') + '</td></tr>').join('');

  const body = '<div class="hd"><div><h1>مساحات العمل</h1><div class="desc">كل مساحة مختبر مستقل: اسمها وفريقها وبياناتها وكليشيهها — وتفتح اللي تحب من غير كونسول</div></div></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('labs', 15) + '<span>مساحاتك</span><div class="grow"></div><span class="tiny">' + list.length + '</span></div>' +
    '<table class="tbl resp"><thead><tr><th>المساحة</th><th>دورك</th><th>الحالة</th><th>خيارات</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<div class="card"><div class="card-h">' + svg('plus', 15) + '<span>مساحة عمل جديدة</span><div class="grow"></div><span class="tiny">تبدأ فاضية — الاسم والعنوان من عندك</span></div>' +
    '<div class="card-b"><div class="hgrid">' +
      '<label class="f"><span>اسم المساحة / المختبر</span><input class="in" id="wName" placeholder="مثال: معمل سمارت تك"></label>' +
      '<label class="f"><span>العنوان</span><input class="in" id="wAddr" placeholder="المدينة — الحي — الشارع"></label>' +
      '<label class="f"><span>التليفون</span><input class="in" id="wPhone" dir="ltr" placeholder="05xxxxxxxx"></label>' +
      '<label class="f"><span>الإيميل</span><input class="in" id="wEmail" dir="ltr" placeholder="lab@example.com"></label>' +
      '<label class="f"><span>بادئة كود العينة</span><input class="in" id="wPrefix" dir="ltr" value="ST" maxlength="6"></label>' +
      '<label class="f"><span>مقاس اللابل</span><select class="in" id="wLbl" dir="ltr"><option value="58">58 mm</option><option value="80">80 mm</option></select></label>' +
    '</div>' +
    '<div class="hgrid"><label class="f"><span>لوجو المساحة</span><input class="in" type="file" id="wLogo" accept="image/*"></label>' +
      '<div class="f"><span>معاينة اللوجو</span><div id="wLogoPrev" class="imgprev">—</div></div></div>' +
    '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px">' +
      '<button class="btn pri" id="wCreate">' + svg('check', 16) + ' إنشاء المساحة وفتحها</button>' +
      '<span class="tiny" id="wMsg"></span></div>' +
    '<div class="tiny" style="margin-top:8px">بعد الإنشاء تضيف فريقك من «المستخدمون والصلاحيات» (إيميل + دور)، وكل واحد يدخل بحساب جوجل بنفس الإيميل.</div>' +
    '</div></div>';

  $('#app').innerHTML = layout('workspace', body, { labName: settings.name });
  bindChrome();
  $$('[data-sw]').forEach(b => b.onclick = () => switchWorkspace(b.getAttribute('data-sw')));
  let logo = '';
  $('#wLogo').onchange = e => {
    readImageFile(e.target.files[0], 320, data => {
      logo = data;
      $('#wLogoPrev').innerHTML = '<img src="' + data + '" alt="logo">';
    });
  };
  $('#wCreate').onclick = async () => {
    const name = $('#wName').value.trim();
    if (!name) { $('#wMsg').textContent = 'اكتب اسم المساحة الأول'; return; }
    const btn = $('#wCreate'); btn.disabled = true; $('#wMsg').textContent = 'جاري الإنشاء...';
    try {
      await createWorkspace({
        name: name, address: $('#wAddr').value.trim(), phone: $('#wPhone').value.trim(),
        email: $('#wEmail').value.trim(), codePrefix: $('#wPrefix').value.trim(), labelSize: $('#wLbl').value, logo: logo
      });
      toastMsg('اتعملت المساحة واتفتحت');
      location.hash = '#/workspace';
      route();
    } catch (e) {
      $('#wMsg').textContent = 'مش قادر أنشئ المساحة: ' + e.message;
      btn.disabled = false;
    }
  };
}

/* ---------- شاشة بيانات المساحة الحالية + الكليشيه ---------- */
async function viewWorkspace() {
  const settings = await loadSettings();
  const lh = await loadLetterhead();
  window.__wsName = settings.name || '';
  let wsMembers = {}, wsOwner = '', canManageMembers = false;
  try {
    wsMembers = await loadUsers();
    const ws = await Store.get('workspaces/' + Store.lab);
    wsOwner = String((ws && ws.owner) || '').toLowerCase();
    canManageMembers = ['gm', 'tech_manager'].indexOf((Store.user || {}).role) >= 0 || (wsOwner && wsOwner === myEmail());
  } catch (e) { wsMembers = {}; }
  const body = '<div class="hd"><div><h1>بيانات المساحة</h1><div class="desc">الاسم والعنوان والتليفون واللوجو والكليشيه — تظهر في رأس كل تقرير</div></div>' +
      '<div class="grow"></div><a class="btn" href="#/workspaces">مساحات العمل</a></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('labs', 15) + '<span>بيانات المختبر</span><div class="grow"></div><span class="tiny">' + esc(Store.lab) + '</span></div>' +
    '<div class="card-b"><div class="hgrid">' +
      '<label class="f"><span>اسم المختبر / المساحة</span><input class="in" id="labName" value="' + esc(settings.name || '') + '" placeholder="اكتب اسم مختبرك"></label>' +
      '<label class="f"><span>العنوان</span><input class="in" id="labAddr" value="' + esc(settings.address || '') + '" placeholder="المدينة — الحي — الشارع"></label>' +
      '<label class="f"><span>التليفون</span><input class="in" id="labPhone" dir="ltr" value="' + esc(settings.phone || '') + '"></label>' +
      '<label class="f"><span>الإيميل</span><input class="in" id="labEmail" dir="ltr" value="' + esc(settings.email || '') + '"></label>' +
      '<label class="f"><span>المدينة</span><input class="in" id="labCity" value="' + esc(settings.city || '') + '"></label>' +
      '<label class="f"><span>بادئة كود العينة</span><input class="in" id="labPrefix" dir="ltr" value="' + esc(settings.codePrefix || 'ST') + '" maxlength="6"></label>' +
      '<label class="f"><span>مقاس لابل العينة</span><select class="in" id="lblSize" dir="ltr"><option value="58"' + (settings.labelSize !== '80' ? ' selected' : '') + '>58 mm</option><option value="80"' + (settings.labelSize === '80' ? ' selected' : '') + '>80 mm</option></select></label>' +
      '<label class="f"><span>لوجو المختبر</span><input class="in" type="file" id="labLogo" accept="image/*"></label>' +
    '</div><div class="hgrid"><div class="f"><span>معاينة اللوجو</span><div id="logoPrev" class="imgprev">' +
      (settings.logo ? '<img src="' + settings.logo + '" alt="logo">' : '—') + '</div></div></div>' +
    '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:4px">' +
      '<button class="btn pri" id="saveLab">حفظ بيانات المساحة</button><span class="tiny" id="labMsg"></span></div></div></div>' +

    '<div class="card"><div class="card-h">' + svg('print', 15) + '<span>كليشيه التقارير (هيدر وفوتر)</span><div class="grow"></div><span class="tiny">صورة واحدة تُطبع في كل تقرير</span></div>' +
    '<div class="card-b"><div class="tiny" style="margin-bottom:8px;line-height:1.7">ارفع صورة الهيدر (شعار + اسم + عنوان) وصورة الفوتر (عناوين وتليفونات) — تظهر زي ما هي في أول وآخر كل صفحة تقرير، والصور بتتصغّر تلقائي عشان تفضل سريعة.</div>' +
    '<div class="hgrid">' +
      '<label class="f"><span>صورة الهيدر</span><input class="in" type="file" id="lhHead" accept="image/*"></label>' +
      '<label class="f"><span>صورة الفوتر</span><input class="in" type="file" id="lhFoot" accept="image/*"></label>' +
    '</div><div class="hgrid">' +
      '<div class="f"><span>معاينة الهيدر</span><div id="lhHeadPrev" class="imgprev lhprev">' + (lh.header ? '<img src="' + lh.header + '" alt="header">' : '—') + '</div></div>' +
      '<div class="f"><span>معاينة الفوتر</span><div id="lhFootPrev" class="imgprev lhprev">' + (lh.footer ? '<img src="' + lh.footer + '" alt="footer">' : '—') + '</div></div>' +
    '</div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
      '<button class="btn pri" id="saveLh">حفظ الكليشيه</button>' +
      '<button class="btn" id="clearLh">مسح الكليشيه</button>' +
      '<span class="tiny" id="lhMsg"></span></div>' +
    '</div></div>';

  $('#app').innerHTML = layout('workspace', body + membersCardHtml(wsMembers, canManageMembers), { labName: settings.name });
  bindChrome();
  bindMemberActions(wsMembers);

  let logo = settings.logo || '';
  let lhH = lh.header || '', lhF = lh.footer || '';
  $('#labLogo').onchange = e => readImageFile(e.target.files[0], 320, d => { logo = d; $('#logoPrev').innerHTML = '<img src="' + d + '">'; });
  $('#lhHead').onchange = e => readImageFile(e.target.files[0], 1400, d => { lhH = d; $('#lhHeadPrev').innerHTML = '<img src="' + d + '">'; });
  $('#lhFoot').onchange = e => readImageFile(e.target.files[0], 1400, d => { lhF = d; $('#lhFootPrev').innerHTML = '<img src="' + d + '">'; });

  $('#saveLab').onclick = async () => {
    const name = $('#labName').value.trim();
    if (!name) { $('#labMsg').textContent = 'اكتب اسم المختبر الأول'; return; }
    const rec = {
      name: name, address: $('#labAddr').value.trim(), phone: $('#labPhone').value.trim(),
      email: $('#labEmail').value.trim(), city: $('#labCity').value.trim(),
      codePrefix: ($('#labPrefix').value.trim().toUpperCase() || 'ST'),
      labelSize: $('#lblSize').value === '80' ? '80' : '58',
      logo: logo || ''
    };
    try {
      await saveWorkspaceData(rec);
      await Store.put('workspaces/' + Store.lab, { name: name });
      window.__wsName = name;
      toastMsg('اتحفظت بيانات المساحة');
      route();
    } catch (e) { $('#labMsg').textContent = 'مش قادر أحفظ: ' + e.message; }
  };
  $('#saveLh').onclick = async () => {
    if (!lhH && !lhF) { $('#lhMsg').textContent = 'ارفع صورة الهيدر أو الفوتر الأول'; return; }
    try {
      await Store.put('labs/' + Store.lab + '/settings/letterhead', { header: lhH || '', footer: lhF || '', updatedAt: new Date().toISOString() });
      toastMsg('اتحفظ الكليشيه — هيطبع في كل تقرير');
    } catch (e) { $('#lhMsg').textContent = 'مش قادر أحفظ الكليشيه: ' + e.message; }
  };
  $('#clearLh').onclick = async () => {
    try {
      await Store.put('labs/' + Store.lab + '/settings/letterhead', { header: '', footer: '', updatedAt: new Date().toISOString() });
      lhH = ''; lhF = '';
      $('#lhHeadPrev').textContent = '—'; $('#lhFootPrev').textContent = '—';
      toastMsg('اتمسح الكليشيه');
    } catch (e) { $('#lhMsg').textContent = e.message; }
  };
}

/* ---------- الكليشيه في التقارير ---------- */
function letterheadHtml(lh) {
  if (!lh || (!lh.header && !lh.footer)) return '';
  return '<div class="lhprint">' +
    (lh.header ? '<div class="lh-h"><img src="' + lh.header + '" alt=""></div>' : '') +
    (lh.footer ? '<div class="lh-f"><img src="' + lh.footer + '" alt=""></div>' : '') +
    '</div>';
}
function reportBrandHtml(settings) {
  const s = settings || {};
  const line = [s.address, s.phone ? ('ت: ' + s.phone) : '', s.email ? ('بريد: ' + s.email) : ''].filter(Boolean).join(' · ');
  return '<div class="ph-row"><div class="ph-lab">' + (s.logo ? '<img class="ph-logo" src="' + s.logo + '" alt="">' : '') + esc(s.name || '') + '</div>' +
    '<div class="ph-meta">' + esc(todayISO()) + '</div></div>' +
    (line ? '<div class="ph-contact">' + esc(line) + '</div>' : '');
}

/* ------------------------------------------------------------------- views */
function layout(active, body, opts) {
  const u = Store.user || {};
  const o = opts || {};
  const nav = [
    { g:'الرئيسية', items: can('home') ? [ { k:'home', t:'لوحة التحكم', i:'home', h:'#/home' } ] : [] },
    { g:'الأقسام', items: CFG.sections.filter(s => can(s.key)).map(s => ({ k:'section:' + s.key, t:s.name, i:'flask', h:'#/section/' + s.key })) },
    { g:'السجلات المشتركة', items: [
      can('samples') ? { k:'samples', t:'سجل العينات', i:'list', h:'#/samples' } : null,
      can('clients') ? { k:'clients', t:'العملاء والمشاريع', i:'users', h:'#/clients' } : null,
      can('users') ? { k:'perms', t:'الأدوار والصلاحيات', i:'lock', h:'#/perms' } : null,
      can('settings') ? { k:'settings', t:'الإعدادات والقوائم', i:'grid', h:'#/settings' } : null,
      can('workspace') ? { k:'workspace', t:'بيانات المساحة', i:'labs', h:'#/workspace' } : null,
      can('workspaces') ? { k:'workspaces', t:'مساحات العمل', i:'labs', h:'#/workspaces' } : null
    ].filter(Boolean) }
  ];
  const side = nav.map(g => '<div class="sb-group">' + g.g + '</div>' + g.items.map(it =>
    '<a class="sb-item ' + (active === it.k ? 'on' : '') + '" href="' + it.h + '"><span class="ic">' + svg(it.i, 16) + '</span><span>' + it.t + '</span></a>').join('')).join('') +
    '<div class="sb-foot">' + esc(roleLabel(u)) + '<br>بيانات مختبرك لوحده</div>';

  return '<div class="topbar"><div class="mbar"><button class="tbtn" id="navBtn">' + svg('menu', 18) + '</button></div>' +
    '<div class="brand"><div class="logo">' + LOGO + '</div><div><div class="ttl">' + CFG.labName + ' — النظام الموحد</div><div class="sub">Elkasaby Unified Lab System</div></div></div>' +
    '<div class="grow"></div><div class="tools">' +
    '<button class="tbtn" id="sideBtn" title="إظهار/إخفاء القائمة">' + svg('menu', 18) + '</button>' +
    '<button class="tbtn" id="langBtn"><span class="lbl">English / عربي</span><span class="lbl-s">EN</span></button>' +
    wsChip() +
    '<div class="userchip"><span class="av">' + esc((u.name || 'م').trim().charAt(0)) + '</span><span>' + esc(u.name || '') + ' · ' + esc(roleLabel(u)) + '</span></div>' +
    '<button class="tbtn" id="outBtn">خروج</button></div></div>' +
    '<div class="layout"><div class="navveil" id="navVeil"></div><aside class="sidebar" id="side">' + side + '</aside><main class="main">' + body + '</main></div>';
}

/* إخفاء/إظهار قائمة الأقسام ولوحة التحكم — بتتحفظ للجهاز */
function setSideHidden(hide) {
  document.body.classList.toggle('side-hidden', !!hide);
  try { localStorage.setItem('elk_side_hidden', hide ? '1' : '0'); } catch (e) {}
  if (hide) closeSideDrawer();
  syncSideBtns();
  try { if (window.__secFit) window.__secFit(); } catch (e) {}
  setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 60);
}
/* قائمة الأقسام على الموبايل بتفتح كدرج فوق الصفحة */
function closeSideDrawer() {
  const sb = $('#side'), nv = $('#navVeil');
  if (sb) sb.classList.remove('open');
  if (nv) nv.classList.remove('on');
}
function sideIsHidden() {
  if (window.innerWidth <= 900) { const sb = $('#side'); return !(sb && sb.classList.contains('open')); }
  return document.body.classList.contains('side-hidden');
}
function syncSideBtns() {
  const hidden = sideIsHidden();
  const label = hidden ? 'إظهار القائمة' : 'إخفاء القائمة';
  const b = $('#sideBtn'); if (b) { b.classList.toggle('on', !hidden); b.title = label; }
  const t = $('#sideToggle');
  if (t) { t.textContent = label; t.classList.toggle('on', !hidden); }
}
function toggleSide() {
  if (window.innerWidth <= 900) {
    const sb = $('#side'), nv = $('#navVeil');
    const open = sb ? sb.classList.toggle('open') : false;
    if (nv) nv.classList.toggle('on', !!open);
    syncSideBtns();
    setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 60);
    return;
  }
  setSideHidden(!document.body.classList.contains('side-hidden'));
}
/* إخفاء/إظهار قائمة اختبارات القسم */
function setTestsHidden(hide) {
  document.body.classList.toggle('tests-hidden', !!hide);
  try { localStorage.setItem('elk_tests_hidden', hide ? '1' : '0'); } catch (e) {}
  const b = $('#testsBtn');
  if (b) b.innerHTML = hide ? 'إظهار قائمة الاختبارات' : 'إخفاء قائمة الاختبارات';
  try { if (window.__secFit) window.__secFit(); } catch (e) {}
  setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 60);
}

[1200, 5000, 15000].forEach(function (t) { setTimeout(checkBuild, t); });
setInterval(function () { if (!document.hidden) checkBuild(); }, 300000);
document.addEventListener('visibilitychange', function () { if (!document.hidden) checkBuild(); });

function bindChrome() {
  const nb = $('#navBtn'), sb = $('#side'), nv = $('#navVeil');
  if (nb) nb.onclick = () => { sb.classList.toggle('open'); nv.classList.toggle('on'); syncSideBtns(); };
  if (nv) nv.onclick = () => { closeSideDrawer(); syncSideBtns(); };
  const sbtn = $('#sideBtn');
  if (sbtn) sbtn.onclick = () => { toggleSide(); };
  const stog = $('#sideToggle');
  if (stog) stog.onclick = () => { toggleSide(); };
  syncSideBtns();
  window.addEventListener('resize', () => { try { syncSideBtns(); } catch (e) {} });
  const ob = $('#outBtn'); if (ob) ob.onclick = () => Store.signOut();
  const wb = $('#wsBtn'); if (wb) wb.onclick = () => { location.hash = '#/workspaces'; };
  const lb = $('#langBtn');
  if (lb) {
    const cur = (window.ELK_LANG ? ELK_LANG.get() : 'ar');
    lb.innerHTML = '<span class="lbl">' + (cur === 'en' ? 'Arabic' : 'English / عربي') + '</span><span class="lbl-s">' + (cur === 'en' ? 'AR' : 'EN') + '</span>';
    lb.title = cur === 'en' ? 'Switch to Arabic' : 'Switch to English';
    lb.onclick = () => { if (window.ELK_LANG) ELK_LANG.toggle(); };
  }
}

/* ── إصدار البناء: أي رفعة جديدة تظهر من غير ما حد يعمل تحديث قوي ── */
const BUILD_ID = '20261227a';
function withBuild(u) {
  if (!u) return u;
  if (/^(https?:|blob:|data:|about:)/i.test(u)) return u;
  return u + (u.indexOf('?') >= 0 ? '&' : '?') + 'v=' + encodeURIComponent(BUILD_ID);
}
function showUpdateBar(id) {
  if (document.getElementById('elkUpdBar')) return;
  const bar = document.createElement('div');
  bar.id = 'elkUpdBar';
  bar.style.cssText = 'position:fixed;inset-inline:0;bottom:0;z-index:99999;background:#0f2a4a;color:#fff;padding:10px 16px;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;font:700 13px Cairo,system-ui,sans-serif;box-shadow:0 -4px 16px rgba(0,0,0,.25)';
  bar.innerHTML = '<span>فيه نسخة أحدث من النظام جاهزة.</span>';
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = 'تحديث الآن';
  b.style.cssText = 'background:#fff;color:#0f2a4a;border:0;border-radius:8px;padding:7px 16px;font:700 13px Cairo,system-ui,sans-serif;cursor:pointer';
  b.onclick = function () { location.replace(withBuild(location.pathname) + (location.hash || '')); };
  bar.appendChild(b);
  document.body.appendChild(bar);
}
function checkBuild() {
  try {
    fetch(withBuild('build.json') + '&t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.id || d.id === BUILD_ID) return;
        const key = 'elk_build_' + d.id;
        let seen = false;
        try { seen = sessionStorage.getItem(key) === '1'; } catch (e) {}
        if (!seen) {
          try { sessionStorage.setItem(key, '1'); } catch (e) {}
          const u = new URL(location.href);
          u.searchParams.set('b', d.id);
          location.replace(u.toString());
          return;
        }
        showUpdateBar(d.id);
      })
      .catch(function () {});
  } catch (e) {}
}

const LOGO = '<img class="logoimg" src="img/logo.png" alt="شعار منصة القصبي">';

const GSVG = '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true" style="flex:0 0 auto">' +
  '<path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.6 30.2 0 24 0 14.6 0 6.4 5.4 2.5 13.2l7.8 6.1C12.2 13.2 17.6 9.5 24 9.5z"/>' +
  '<path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-2.8-.4-4.1H24v8.1h12.7c-.3 2.1-1.6 5.2-4.6 7.3l7.5 5.8c4.4-4.1 6.9-10.1 6.9-17.1z"/>' +
  '<path fill="#FBBC05" d="M10.3 28.7c-.5-1.4-.8-2.9-.8-4.7s.3-3.3.8-4.7l-7.8-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.5 10.8l7.8-6.1z"/>' +
  '<path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.6l-7.5-5.8c-2 1.4-4.7 2.4-7.7 2.4-6.4 0-11.8-3.7-13.7-9.8l-7.8 6.1C6.4 42.6 14.6 48 24 48z"/></svg>';

async function viewLogin() {
  document.getElementById('app').innerHTML =
    '<div class="login"><div class="art">' +
    '</div><div class="form"><div class="box">' +
      '<div class="logo" style="background:#fff">' + LOGO + '</div><h2>تسجيل الدخول</h2><div class="sub">حساب واحد للنظام — ثم تختار مساحة العمل</div>' +
      '<div class="err" id="err"></div>' +
      '<button class="btn pri" id="go" style="width:100%;justify-content:center;padding:12px;gap:9px">' + GSVG + ' الدخول بحساب جوجل</button>' +
      '<div class="note">مفيش إيميل ولا كلمة سر. تدخل بحساب جوجل اللي المدير الفني ضاف إيميله، وتاخد دورك على طول. لو إيميلك مش مضاف، اطلب منه يضيفه الأول.</div>' +
    '</div></div></div>';
  const err = $('#err');
  const pe = sessionStorage.getItem('elk_login_err');
  if (pe) { sessionStorage.removeItem('elk_login_err'); err.textContent = pe; err.classList.add('on'); }
  else if (Store.suspended) {
    err.textContent = 'حسابك موقوف — كلّم مدير المساحة' + (Store.suspended.email ? ' (' + Store.suspended.email + ')' : '');
    err.classList.add('on');
  }
  const go = async () => {
    const btn = $('#go'); const old = btn.innerHTML;
    err.classList.remove('on'); btn.disabled = true; btn.innerHTML = 'جاري الدخول بجوجل...';
    try { const u = await Store.signInGoogle(); if (u) location.hash = '#/home'; }
    catch (e) { err.textContent = (e && e.message) || 'فشل تسجيل الدخول'; err.classList.add('on'); }
    finally { btn.disabled = false; btn.innerHTML = old; }
  };
  $('#go').onclick = go;
}

async function loadAll() {
  const L = 'labs/' + Store.lab + '/';
  const keys = Object.keys(CFG.refLists);
  const [samples, clients, projects, settings, reports] = await Promise.all([
    Store.list(L + 'samples'), Store.list(L + 'clients'), Store.list(L + 'projects'),
    Store.get(L + 'settings/main'), Store.list(L + 'reports')
  ]);
  const refsArr = await Promise.all(keys.map(k => Store.get(L + 'refs/' + k)));
  const refs = {}; keys.forEach((k, i) => refs[k] = (refsArr[i] && refsArr[i].items) || []);
  const st = settings || { name: '' };
  LABPREFIX = String(st.codePrefix || 'ST').trim().toUpperCase() || 'ST';
  window.__wsName = st.name || '';
  return { samples, clients, projects, reports, refs, settings: st };
}

async function viewHome() {
  const { samples, reports, clients, projects, settings } = await loadAll();
  const today = todayISO();
  const todayN = samples.filter(s => sampleDate(s) === today).length;
  const monthN = samples.filter(s => sampleDate(s).slice(0, 7) === today.slice(0, 7)).length;
  const clientsN = clients.length;
  const projectsN = projects.length;

  const cards = CFG.sections.map(sec => {
    const list = samples.filter(s => sampleSection(s) === sec.key);
    const last = list.slice().sort((a, b) => (sampleDate(b) || '').localeCompare(sampleDate(a) || ''))[0];
    const open = list.filter(s => ['received', 'testing'].indexOf(sampleStatus(s, reports)) >= 0).length;
    return '<div class="sect"><div class="bar" style="background:' + sec.color + '"></div>' +
      '<div class="sb"><div class="ico" style="background:' + sec.color + '">' + svg('flask', 19) + '</div><div><div class="nm">' + sec.name + '</div><div class="sub">' + sec.en + ' · ' + sec.tabs + ' تبويب</div></div><div style="flex:1"></div>' +
      '<div style="text-align:left"><div class="tiny">آخر عينة</div><div class="code">' + (last ? esc(sampleKey(last)) : '—') + '</div></div></div>' +
      '<div class="body"><div class="chips">' + (sec.tabList || []).map(t => '<span class="chip mono">' + t + '</span>').join('') + '</div>' +
      '<div class="meta"><span>عينات: <b>' + list.length + '</b></span><span>تحت التنفيذ: <b>' + open + '</b></span></div>' +
      '<div class="go"><a class="btn pri" href="#/section/' + sec.key + '">دخول القسم</a><a class="btn" href="#/samples?m=' + sec.key + '">سجل العينات</a></div></div></div>';
  }).join('');

  const recent = samples.slice().sort((a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || ''))).slice(0, 6);
  const rows = recent.map(s => {
    const sec = CFG.sections.find(x => x.key === sampleSection(s)) || {};
    const tests = (s.tests || []).map(t => '<span class="chip tchk' + (reportOf(reports, s, t) ? ' ok' : '') + '">' + (reportOf(reports, s, t) ? '✓ ' : '') + esc(t) + '</span>').join(' ');
    return '<tr><td class="full" data-l="الكود"><a class="code" href="#/samples/view/' + esc(s._id) + '">' + esc(sampleKey(s)) + '</a></td>' +
      '<td data-l="المادة"><span class="mat"><i style="background:' + (sec.color || '#888') + '"></i>' + esc(matName(sampleSection(s))) + '</span></td>' +
      '<td data-l="العميل">' + esc(s.clientName || '—') + '</td><td class="mut" data-l="المشروع">' + esc(s.projectName || '—') + '</td>' +
      '<td class="tiny" data-l="الاختبارات">' + (tests || '—') + '</td><td class="num" data-l="التاريخ">' + esc(dmy(sampleDate(s))) + '</td>' +
      '<td data-l="الحالة">' + badge(sampleStatus(s, reports)) + '</td>' +
      '<td style="white-space:nowrap"><a class="btn sm" href="#/samples/view/' + esc(s._id) + '">فتح العينة</a></td></tr>';
  }).join('');

  const body = '<div class="stats">' +
      stat('list', todayN, 'عينات اليوم') + stat('chart', monthN, 'عينات الشهر') +
      stat('users', clientsN, 'عملاء مسجلين') + stat('flask', projectsN, 'مشاريع') +
    '</div>' + '<div class="sects">' + cards + '</div>' +
    '<div class="card"><div class="card-h">' + svg('list', 16) + '<span>أحدث العينات المسجلة</span><div class="grow"></div><a class="btn sm" href="#/samples">السجل الكامل</a></div>' +
    '<table class="tbl resp"><thead><tr><th>الكود</th><th>المادة</th><th>العميل</th><th>المشروع</th><th>الاختبارات</th><th>التاريخ</th><th>الحالة</th><th>خيارات</th></tr></thead><tbody>' +
    (rows || '<tr><td colspan="8" class="empty">مفيش عينات مسجلة — سجّل من «سجل العينات»</td></tr>') + '</tbody></table></div>';

  $('#app').innerHTML = layout('home', body, { labName: settings.name });
  bindChrome();
}

function cover(settings, todayN) {
  const d = new Date();
  const days = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const dateTxt = days[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  return '<div class="cover"><div class="cover-in">' +
    '<div class="kick">مساحة عمل — ' + esc(settings.name || '') + '</div>' +
    '<div class="ct">لوحة التحكم</div>' +
    '<div class="cs">أربعة أقسام وسجل موحد للعينات والعملاء والمشاريع · ' + dateTxt + '</div>' +
    '</div><div class="cover-side"><div class="tiny" style="color:rgba(255,255,255,.7)">عينات اليوم</div><div class="cv">' + todayN + '</div></div></div>';
}
function stat(icon, v, l) { return '<div class="stat"><div class="ico">' + svg(icon, 18) + '</div><div><div class="v">' + v + '</div><div class="l">' + l + '</div></div></div>'; }
function badge(st) {
  const m = { received:'b-gray', testing:'b-amber', done:'b-green', reported:'b-blue' };
  return '<span class="badge ' + (m[st] || 'b-gray') + '"><span class="dot"></span>' + esc(CFG.statuses[st] || st) + '</span>';
}
function paintQRs() {
  if (typeof qrcode !== 'function') return;
  $$('[data-qr]').forEach(el => {
    const q = qrcode(0, 'M'); q.addData(el.getAttribute('data-qr')); q.make();
    el.innerHTML = q.createSvgTag({ cellSize: 2, margin: 0, scalable: true });
    const s = el.querySelector('svg'); if (s) { s.setAttribute('width', '22'); s.setAttribute('height', '22'); }
  });
}

/* ------------------------------------------- سجل العينات (المصدر الوحيد) */
async function viewSamples(params) {
  const { samples, reports, settings } = await loadAll();
  const st = { q: params.get('q') || '', mat: params.get('m') || '' };
  const body = '<div class="hd"><div><h1>سجل العينات</h1><div class="desc">كل عينة بكودها واختباراتها وحالتها — التسجيل هنا، والبيانات على حسابك في فايربيز تفتحها من أي جهاز</div></div>' +
      '<div class="grow"></div><a class="btn pri" href="#/samples/new">' + svg('plus', 16) + ' تسجيل عينة جديدة</a></div>' +
    '<div class="card"><div class="toolbar">' +
      '<input class="in" id="rq" placeholder="ابحث بالكود أو العميل أو المشروع" style="max-width:300px" value="' + esc(st.q) + '">' +
      '<div class="chips" style="margin:0" id="rmat">' +
        '<button class="tabchip' + (!st.mat ? ' on' : '') + '" data-m="">الكل</button>' +
        CFG.sections.map(s => '<button class="tabchip' + (st.mat === s.key ? ' on' : '') + '" data-m="' + s.key + '">' + esc(s.name.replace('قسم ', '')) + '</button>').join('') +
      '</div><div class="grow"></div><span class="tiny" id="rcount"></span></div>' +
    '<div id="regBox"></div></div>';
  $('#app').innerHTML = layout('samples', body, { labName: settings.name });
  bindChrome();

  const rows = () => {
    const q = st.q.trim().toLowerCase();
    return samples.filter(s => {
      if (st.mat && sampleSection(s) !== st.mat) return false;
      if (q) {
        const hay = [s.code, s.clientName, s.projectName, s.site, s.sampler, s.desc].join(' ').toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    }).sort((a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || '')));
  };

  const draw = () => {
    const list = rows();
    $('#rcount').textContent = list.length + ' عينة';
    const box = $('#regBox');
    if (!list.length) {
      box.innerHTML = '<div class="empty">' + (samples.length ? 'مفيش نتايج للبحث' : 'السجل فاضي — سجّل أول عينة') +
        '<div style="margin-top:12px"><a class="btn pri" href="#/samples/new">' + svg('plus', 16) + ' تسجيل عينة جديدة</a></div></div>';
      return;
    }
    const top = ['gm', 'tech_manager'].indexOf((Store.user || {}).role) >= 0;
    box.innerHTML = '<div class="tblwrap"><table class="tbl resp"><thead><tr>' +
      '<th>الكود</th><th>المادة</th><th>العميل</th><th>المشروع</th><th>التاريخ</th><th>الاختبارات</th><th>الحالة</th><th>خيارات</th></tr></thead><tbody>' +
      list.map(s => {
        const sec = CFG.sections.find(x => x.key === sampleSection(s)) || {};
        const tests = (s.tests || []).map(t => {
          const done = !!reportOf(reports, s, t);
          return '<span class="chip tchk' + (done ? ' ok' : '') + '" title="' + esc(testTitle(t) || t) + '">' + (done ? '✓ ' : '') + esc(t) + '</span>';
        }).join(' ');
        return '<tr>' +
          '<td class="full" data-l="الكود"><a class="code" href="#/samples/view/' + esc(s._id) + '">' + esc(sampleKey(s)) + '</a></td>' +
          '<td data-l="المادة"><span class="mat"><i style="background:' + (sec.color || '#888') + '"></i>' + esc(matName(sampleSection(s))) + '</span></td>' +
          '<td data-l="العميل">' + esc(s.clientName || '—') + '</td>' +
          '<td class="mut" data-l="المشروع">' + esc(s.projectName || '—') + '</td>' +
          '<td class="num" data-l="التاريخ" style="white-space:nowrap">' + esc(dmy(sampleDate(s))) + '</td>' +
          '<td data-l="الاختبارات">' + (tests || '<span class="tiny">—</span>') + '</td>' +
          '<td data-l="الحالة">' + badge(sampleStatus(s, reports)) + '</td>' +
          '<td data-l="خيارات" style="white-space:nowrap">' +
            '<a class="btn sm" href="#/samples/view/' + esc(s._id) + '">فتح</a> ' +
            '<a class="btn sm" href="#/report/' + encodeURIComponent(sampleKey(s)) + '">النتايج</a> ' +
            '<button class="btn sm" data-lbl="' + esc(s._id) + '">لابل</button>' +
            (top ? ' <button class="btn sm" data-del="' + esc(s._id) + '" style="color:#9c3b33">حذف</button>' : '') +
          '</td></tr>';
      }).join('') + '</tbody></table></div>';
    $$('[data-lbl]', box).forEach(b => b.onclick = () => {
      const s = samples.find(x => x._id === b.getAttribute('data-lbl'));
      if (s) printSampleLabel(s, settings);
    });
    $$('[data-del]', box).forEach(b => b.onclick = async () => {
      const s = samples.find(x => x._id === b.getAttribute('data-del'));
      if (!s || !confirm('تحذف العينة ' + sampleKey(s) + '؟ النتايج المسجلة تفضل محفوظة في التقارير.')) return;
      try { await deleteSampleRecord(s._id); toastMsg('اتحذفت العينة'); route(); }
      catch (e) { toastMsg('مش قادر أحذف: ' + e.message, true); }
    });
  };
  $('#rq').oninput = e => { st.q = e.target.value; draw(); };
  $$('#rmat .tabchip').forEach(b => b.onclick = () => {
    st.mat = b.getAttribute('data-m');
    $$('#rmat .tabchip').forEach(x => x.classList.toggle('on', x === b));
    draw();
  });
  draw();
}

/* ------------------------------------------- تسجيل / تعديل عينة */
async function viewSampleForm(id) {
  const { samples, clients, projects, refs, settings } = await loadAll();
  const sm = id ? samples.find(x => x._id === id) : null;
  const isEdit = !!sm;
  let material = sm ? sampleSection(sm) : 'concrete';
  let code = sm ? sampleKey(sm) : await peekSampleCode(material);

  const matBtns = CFG.sections.map(s =>
    '<button type="button" class="tabchip' + (material === s.key ? ' on' : '') + '" data-mat="' + s.key + '"' + (isEdit ? ' disabled' : '') + '>' +
    esc(s.name.replace('قسم ', '')) + '</button>').join('');


  const body = '<div class="hd"><div><h1>' + (isEdit ? 'تعديل العينة' : 'تسجيل عينة جديدة') + '</h1>' +
      '<div class="desc">' + (isEdit ? esc(code) : 'الكود بيتولد تلقائي — بادئة المختبر + المادة + السنة + يوم السنة') + '</div></div>' +
      '<div class="grow"></div><a class="btn" href="#/samples">السجل</a></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('flask', 15) + '<span>المادة والكود</span><div class="grow"></div>' +
      '<span class="code" id="codeBox">' + esc(code) + '</span></div><div class="card-b">' +
      '<div class="chips" id="matBox" style="margin:0 0 10px">' + matBtns + '</div>' +
      '<div class="tiny">' + (isEdit ? 'المادة مش بتتغير بعد التسجيل — لو غلطت امسح العينة وسجلها من جديد.' : 'الكود النهائي بيتحجز وقت الحفظ.') + '</div>' +
    '</div></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('grid', 15) + '<span>بيانات العينة</span></div><div class="card-b"><div class="hgrid">' +
      '<label class="f"><span>تاريخ السحب</span><input class="in" type="date" id="fDate" dir="ltr" value="' + esc((sm && sm.date) || todayISO()) + '"></label>' +
      '<label class="f"><span>تاريخ الاستلام</span><input class="in" type="date" id="fRecv" dir="ltr" value="' + esc((sm && sm.received) || todayISO()) + '"></label>' +
      '<label class="f"><span>العميل</span><input class="in" id="fClient" list="dlClient" value="' + esc((sm && sm.clientName) || '') + '" placeholder="اكتب اسم العميل"></label>' +
      '<label class="f"><span>المشروع</span><input class="in" id="fProject" list="dlProject" value="' + esc((sm && sm.projectName) || '') + '" placeholder="اكتب اسم المشروع"></label>' +
      '<label class="f"><span>الموقع</span><input class="in" id="fSite" value="' + esc((sm && sm.site) || '') + '"></label>' +
      '<label class="f"><span>فني السحب</span><input class="in" id="fSampler" list="dlTech" value="' + esc((sm && sm.sampler) || (Store.user && Store.user.name) || '') + '"></label>' +
      '<label class="f"><span>الوصف</span><input class="in" id="fDesc" value="' + esc((sm && sm.desc) || '') + '" placeholder="مثال: مكعبات 15×15 — 3 عينات"></label>' +
      '<label class="f"><span>العدد</span><input class="in" id="fQty" value="' + esc((sm && sm.qty) || '') + '" placeholder="3"></label>' +
    '</div><datalist id="dlTech">' + (refs.technicians || []).map(t => '<option>' + esc(t) + '</option>').join('') + '</datalist>' +
    '<datalist id="dlClient">' + clients.map(c => '<option>' + esc(c.name) + '</option>').join('') + '</datalist>' +
    '<datalist id="dlProject">' + projects.map(pp => '<option>' + esc(pp.name) + '</option>').join('') + '</datalist>' +
    '<label class="f"><span>ملاحظات</span><input class="in" id="fNotes" value="' + esc((sm && sm.notes) || '') + '"></label></div></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('list', 15) + '<span>الاختبارات المطلوبة</span><div class="grow"></div>' +
      '<span class="tiny" id="tcount"></span></div><div class="card-b"><div class="chips" id="testBox"></div>' +
      '<div class="tiny">الاختبارات دي هي اللي هتظهر في السجل وتدخل نتايجها تباعًا.</div></div></div>' +
    '<div class="card"><div class="card-b" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      '<button class="btn pri" id="saveS">' + svg('check', 16) + (isEdit ? ' حفظ التعديل' : ' حفظ العينة') + '</button>' +
      '<a class="btn" href="#/samples">إلغاء</a><span class="tiny" id="fmsg"></span></div></div>';

  $('#app').innerHTML = layout('samples', body, { labName: settings.name });
  bindChrome();

  const chosen = new Set(sm ? (sm.tests || []) : []);
  function drawTests() {
    const list = testsFor(material);
    const box = $('#testBox');
    box.innerHTML = list.map(t => '<label class="tbox' + (chosen.has(t) ? ' on' : '') + '"><input type="checkbox" data-t="' + esc(t) + '"' + (chosen.has(t) ? ' checked' : '') + '>' +
      '<span><b class="mono">' + esc(t) + '</b> ' + esc(testTitle(t) || '') + '</span></label>').join('') ||
      '<span class="tiny">مفيش اختبارات معرّفة للمادة دي</span>';
    $$('#testBox input').forEach(c => c.onchange = () => {
      if (c.checked) chosen.add(c.getAttribute('data-t')); else chosen.delete(c.getAttribute('data-t'));
      c.closest('.tbox').classList.toggle('on', c.checked);
      $('#tcount').textContent = chosen.size + ' اختبار';
    });
    $('#tcount').textContent = chosen.size + ' اختبار';
  }
  drawTests();

  $$('#matBox [data-mat]').forEach(b => b.onclick = async () => {
    if (isEdit) return;
    material = b.getAttribute('data-mat');
    $$('#matBox [data-mat]').forEach(x => x.classList.toggle('on', x === b));
    code = await peekSampleCode(material);
    $('#codeBox').textContent = code;
    drawTests();
  });

  $('#saveS').onclick = async () => {
    const tests = Array.from(chosen);
    if (!tests.length) { $('#fmsg').textContent = 'اختار اختبار واحد على الأقل'; return; }
    const rec = {
      material,
      date: $('#fDate').value || todayISO(),
      received: $('#fRecv').value || '',
      clientName: $('#fClient').value.trim(),
      projectName: $('#fProject').value.trim(),
      site: $('#fSite').value.trim(),
      sampler: $('#fSampler').value.trim(),
      desc: $('#fDesc').value.trim(),
      qty: $('#fQty').value.trim(),
      notes: $('#fNotes').value.trim(),
      tests
    };
    const c = clients.find(x => x.name && x.name.trim() === rec.clientName);
    const p = projects.find(x => x.name && x.name.trim() === rec.projectName);
    rec.clientId = c ? c._id : '';
    rec.projectId = p ? p._id : '';
    const btn = $('#saveS'); btn.disabled = true;
    try {
      if (isEdit) {
        rec.code = sm.code;
        rec.status = sm.status || 'received';
        await saveSampleRecord(rec, sm._id);
        toastMsg('اتحفظ التعديل');
        location.hash = '#/samples/view/' + sm._id;
      } else {
        rec.code = await Store.nextSampleCode(material);
        const nid = await saveSampleRecord(rec);
        toastMsg('اتسجلت العينة ' + rec.code);
        location.hash = '#/samples/view/' + nid;
      }
    } catch (e) {
      $('#fmsg').textContent = 'مش قادر أحفظ: ' + e.message;
      btn.disabled = false;
    }
  };
}

/* ------------------------------------------- كارت العينة */
async function viewSampleCard(id) {
  const { samples, reports, settings } = await loadAll();
  const sm = samples.find(x => x._id === id) || samples.find(x => sampleKey(x) === id);
  if (!sm) {
    $('#app').innerHTML = layout('samples', '<div class="card"><div class="card-b">العينة مش موجودة في السجل — يمكن اتحذفت. <a class="btn sm" href="#/samples">السجل</a></div></div>', { labName: settings.name });
    bindChrome(); return;
  }
  const sec = CFG.sections.find(x => x.key === sampleSection(sm)) || {};
  const stt = sampleStatus(sm, reports);
  const tests = sm.tests || [];
  const doneN = tests.filter(t => reportOf(reports, sm, t)).length;
  const testRows = tests.map(t => {
    const r = reportOf(reports, sm, t);
    return '<tr><td class="code">' + esc(t) + '</td><td>' + esc(testTitle(t) || '—') + '</td>' +
      '<td>' + (r ? '<span class="badge b-green"><span class="dot"></span>النتايج متسجلة</span>' : '<span class="badge b-gray"><span class="dot"></span>لسه</span>') + '</td>' +
      '<td class="mut" style="white-space:nowrap">' + (r && (r.updatedAt || r.at) ? esc(dmy(r.updatedAt || r.at)) : '—') + '</td>' +
      '<td style="white-space:nowrap"><a class="btn sm" href="#/report/' + encodeURIComponent(sampleKey(sm)) + '?test=' + encodeURIComponent(t) + '">' + (r ? 'عرض / تعديل' : 'إدخال النتايج') + '</a></td></tr>';
  }).join('') || '<tr><td colspan="5" class="empty">مفيش اختبارات — <a href="#/samples/edit/' + esc(sm._id) + '">عدّل العينة</a> واختار اختباراتها</td></tr>';

  const body = '<div class="hd"><div><h1 class="code" style="font-size:22px">' + esc(sampleKey(sm)) + '</h1>' +
      '<div class="desc">' + esc(matName(sampleSection(sm))) + ' · ' + esc(sm.clientName || 'بدون عميل') + ' · ' + esc(sm.projectName || 'بدون مشروع') + '</div></div>' +
      '<div class="grow"></div>' + badge(stt) + ' ' +
      '<button class="btn" id="lblBtn">لابل</button>' +
      '<a class="btn" href="#/section/' + sampleSection(sm) + '?sample=' + encodeURIComponent(sampleKey(sm)) + '">فتح في القسم</a>' +
      '<a class="btn" href="#/samples/edit/' + esc(sm._id) + '">تعديل</a>' +
      '<a class="btn" href="#/samples">السجل</a></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('grid', 15) + '<span>بيانات العينة</span><div class="grow"></div>' +
      '<span class="tiny">' + esc(dmy(sampleDate(sm))) + '</span></div><div class="card-b"><div class="hgrid">' +
      '<div class="f"><span>المادة</span><b>' + esc(matName(sampleSection(sm))) + '</b></div>' +
      '<div class="f"><span>العميل</span><b>' + esc(sm.clientName || '—') + '</b></div>' +
      '<div class="f"><span>المشروع</span><b>' + esc(sm.projectName || '—') + '</b></div>' +
      '<div class="f"><span>الموقع</span><b>' + esc(sm.site || '—') + '</b></div>' +
      '<div class="f"><span>فني السحب</span><b>' + esc(sm.sampler || '—') + '</b></div>' +
      '<div class="f"><span>تاريخ السحب</span><b dir="ltr">' + esc(sm.date || '—') + '</b></div>' +
      '<div class="f"><span>تاريخ الاستلام</span><b dir="ltr">' + esc(sm.received || '—') + '</b></div>' +
      '<div class="f"><span>العدد / الوصف</span><b>' + esc([sm.qty, sm.desc].filter(Boolean).join(' · ') || '—') + '</b></div>' +
      '</div>' + (sm.notes ? '<div class="tiny" style="margin-top:6px">ملاحظات: ' + esc(sm.notes) + '</div>' : '') +
      '<div class="tiny" style="margin-top:6px">سجّلها: ' + esc(sm.createdBy || '—') + (sm.createdAt ? ' · ' + esc(dmy(sm.createdAt)) : '') + '</div>' +
    '</div></div>' +
    '<div class="card"><div class="card-h">' + svg('list', 15) + '<span>الاختبارات والنتايج</span><div class="grow"></div>' +
      '<span class="tiny">' + doneN + ' من ' + tests.length + ' خلصوا</span></div>' +
      '<div class="tblwrap"><table class="tbl resp"><thead><tr><th>الكود</th><th>الاختبار</th><th>الحالة</th><th>آخر تحديث</th><th>خيارات</th></tr></thead><tbody>' +
      testRows + '</tbody></table></div></div>';

  $('#app').innerHTML = layout('samples', body, { labName: settings.name });
  bindChrome();
  $('#lblBtn').onclick = () => printSampleLabel(sm, settings);
}

/* ------------------------------------------------------------------ clients */
async function viewClients() {
  const { clients, projects, samples, settings } = await loadAll();
  const rows = clients.map(c => {
    const ps = projects.filter(p => p.clientId === c._id);
    return '<tr><td class="full" data-l="العميل"><b>' + esc(c.name) + '</b></td><td class="mut" data-l="مسؤول التواصل">' + esc(c.contact || '—') + '</td><td class="num" dir="ltr" data-l="الهاتف">' + esc(c.phone || '—') + '</td>' +
      '<td class="num" data-l="مشاريع">' + ps.length + '</td><td class="num" data-l="عينات">' + samples.filter(s => s.clientId === c._id).length + '</td></tr>';
  }).join('');
  const prow = projects.map(p => {
    const c = clients.find(x => x._id === p.clientId) || {};
    return '<tr><td class="full" data-l="المشروع"><b>' + esc(p.name) + '</b></td><td class="mut" data-l="العميل">' + esc(c.name || '') + '</td><td class="mut" data-l="المالك">' + esc(p.owner || '—') + '</td>' +
      '<td class="mut" data-l="الاستشاري">' + esc(p.consultant || '—') + '</td><td class="num" data-l="البداية" style="white-space:nowrap">' + esc(dmy(p.start || '')) + '</td><td class="num" data-l="المدة" style="white-space:nowrap">' + esc((p.months || '') + ' شهر') + '</td></tr>';
  }).join('');
  const body = '<div class="hd"><div><h1>سجل العملاء والمشاريع</h1><div class="desc">عميل واحد بمشاريعه، والمشروع فيه الاختبارات المطلوبة لكل قسم</div></div></div>' +
    '<div class="split"><div>' +
      '<div class="card" style="margin-bottom:14px"><div class="card-h">' + svg('users', 16) + '<span>العملاء</span><div class="grow"></div><span class="tiny">' + clients.length + ' ' + arPlural(clients.length,'عميل','عميلان','عملاء','عميلاً') + '</span></div>' +
      '<table class="tbl resp"><thead><tr><th>العميل</th><th>مسؤول التواصل</th><th>الهاتف</th><th>مشاريع</th><th>عينات</th></tr></thead><tbody>' + (rows || '<tr><td colspan="5" class="empty">لا يوجد</td></tr>') + '</tbody></table></div>' +
      '<div class="card"><div class="card-h">' + svg('grid', 16) + '<span>المشاريع</span></div>' +
      '<table class="tbl resp"><thead><tr><th>المشروع</th><th>العميل</th><th>المالك</th><th>الاستشاري</th><th>البداية</th><th>المدة</th></tr></thead><tbody>' + (prow || '<tr><td colspan="6" class="empty">لا يوجد</td></tr>') + '</tbody></table></div>' +
    '</div><div>' +
      '<div class="card"><div class="card-h">' + svg('flask', 16) + '<span>اختبارات المشروع لكل قسم</span></div><div class="card-b">' +
      projects.slice(0, 3).map(p => '<div style="margin-bottom:12px"><div style="font-weight:700;font-size:12.5px;margin-bottom:5px">' + esc(p.name) + '</div>' +
        CFG.sections.map(s => { const t = (p.tests || {})[s.key] || []; return t.length ? '<div style="display:flex;gap:6px;align-items:center;margin-bottom:4px"><span class="tiny" style="width:62px">' + s.name.replace('قسم ', '') + '</span>' + t.map(x => '<span class="chip mono">' + esc(x) + '</span>').join('') + '</div>' : ''; }).join('') +
        '</div>').join('') +
      '<div class="tiny">الحقول اللي بتضيفها للمشروع بتطبع في تقارير القسم.</div></div></div>' +
    '</div></div>';
  $('#app').innerHTML = layout('clients', body, { labName: settings.name });
  bindChrome();
}

/* ------------------------------------------------------------------ section */
async function viewSection(key, params) {
  const sec = CFG.sections.find(s => s.key === key);
  if (!sec) { location.hash = '#/home'; return; }
  const { samples, reports, settings } = await loadAll();
  window.__labSet = settings || {};
  try { window.__lh = await loadLetterhead(); } catch (e) { window.__lh = {}; }
  const code = params.get('sample');
  const s = code ? (samples.find(x => x.code === code || x._id === code) || null) : null;
  const isEn = !!(window.ELK_LANG && ELK_LANG.get() === 'en');
  const secList = samples.filter(x => sampleSection(x) === sec.key)
    .sort((a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || '')));

  const sbar = s ? '<div class="sec-sample"><span class="code">' + esc(sampleKey(s)) + '</span>' +
      '<span class="mat"><i style="background:' + sec.color + '"></i>' + esc(matName(sampleSection(s))) + '</span>' +
      '<span class="tiny">' + esc(s.clientName || '—') + ' · ' + esc(s.projectName || '—') + '</span>' +
      '<span class="tiny">' + (s.tests || []).filter(t => reportOf(reports, s, t)).length + '/' + (s.tests || []).length + ' نتايج</span>' +
      '<div class="grow"></div>' +
      '<a class="btn sm" href="#/samples/view/' + esc(s._id) + '">كارت العينة</a>' +
      '<a class="btn sm" href="#/report/' + encodeURIComponent(sampleKey(s)) + '">إدخال النتايج</a>' : '';

  const body = '<div class="sec-page">' +
    '<div class="sec-top">' +
      '<div class="sec-name">' + svg('flask', 16) + '<b>' + esc(sec.name) + '</b><span class="tiny">' + esc(sec.en) + ' · ' + sec.tabs + ' اختبار</span></div>' +
      '<div class="grow"></div>' +
      '<button class="btn sm" id="sideToggle" type="button">إخفاء القائمة</button>' +
      '<button class="btn sm" id="testsBtn" type="button">إخفاء قائمة الاختبارات</button>' +
      '<a class="btn sm" href="#/samples?m=' + sec.key + '">' + svg('list', 14) + ' عينات القسم (' + secList.length + ')</a>' +
      '<a class="btn sm pri" href="#/samples/new?m=' + sec.key + '">' + svg('plus', 14) + ' عينة جديدة</a>' +
    '</div>' +
    sbar +
    '<div class="sec-shell">' +
      '<aside class="sec-side">' +
        '<div class="sec-side-h">' + svg('list', 14) + ' اختبارات القسم</div>' +
        '<div class="sec-tests" id="testList"></div>' +
      '</aside>' +
      '<div class="sec-main">' +
        '<div class="sec-mbar"><select class="in" id="testSel" aria-label="اختبار"></select></div>' +
        '<div class="sec-frame"><iframe id="fr" allowfullscreen webkitallowfullscreen mozallowfullscreen src="' + withBuild(sec.entry) + '" title="' + esc(sec.name) + '"></iframe></div>' +
      '</div>' +
    '</div></div>';
  $('#app').innerHTML = layout('section:' + sec.key, body, { labName: settings.name });
  document.body.classList.add('sec-open');
  bindChrome();
  try {
    if (localStorage.getItem('elk_side_hidden') === '1') setSideHidden(true);
    const tb = $('#testsBtn');
    if (tb) tb.onclick = () => setTestsHidden(!document.body.classList.contains('tests-hidden'));
    const st = $('#sideToggle');
    if (st) st.onclick = () => toggleSide();
    try { syncSideBtns(); } catch (e) {}
    setTestsHidden(localStorage.getItem('elk_tests_hidden') === '1');
  } catch (e) {}
  const fr = $('#fr');
  const runIntegrate = () => { try { integrate(sec, fr, s); } catch (e) {} };
  /* موبايل: الصفحة كلها بتسكرول مرة واحدة — بنظبط طول الإطار على طول المحتوى */
  const fitFrame = () => {
    if (!document.body.contains(fr)) { window.__secFit = null; return; }
    if (window.innerWidth > 900) { fr.style.height = ''; return; }
    try {
      const d = fr.contentDocument; if (!d) return;
      const h = Math.max(d.documentElement ? d.documentElement.scrollHeight : 0, d.body ? d.body.scrollHeight : 0);
      if (h > 200) fr.style.height = (h + 10) + 'px';
    } catch (e) {}
  };
  window.__secFit = fitFrame;
  if (!window.__secFitBound) {
    window.__secFitBound = 1;
    window.addEventListener('resize', () => { clearTimeout(window.__secFitT); window.__secFitT = setTimeout(() => { if (window.__secFit) window.__secFit(); }, 250); });
  }
  fr.onload = () => { runIntegrate(); setTimeout(fitFrame, 300); setTimeout(fitFrame, 1200); setTimeout(fitFrame, 2600); };
  [200, 700, 1600, 3000].forEach(ms => setTimeout(() => {
    const row = $('#testList');
    if (row && !row.children.length) runIntegrate();
  }, ms));
}

/* تمرير بيانات العينة لحقول التبويب (بيسيب أي حقل مليان زي ما هو) */
function prefillSample(doc, sm) {
  if (!sm) return;
  const labelOf = (el) => { const p = el.closest('label') || el.parentElement; return (p && p.innerText || '').replace(/\s+/g, ' ').slice(0, 80); };
  const sig = (el) => ((el.placeholder || '') + ' ' + (el.id || '') + ' ' + (el.name || '') + ' ' + labelOf(el)).toLowerCase();
  const inputs = Array.from(doc.querySelectorAll('input[type=text],input:not([type]),textarea,select'));
  const map = [
    { k: ['المشروع', 'project'], v: sm.projectName },
    { k: ['العميل', 'client'], v: sm.clientName },
    { k: ['الموقع', 'site', 'location'], v: sm.site },
    { k: ['فني', 'sampler', 'technician'], v: sm.sampler },
    { k: ['وصف', 'desc', 'العينة'], v: sm.desc }
  ];
  map.forEach(m => {
    if (!m.v) return;
    const el = inputs.find(i => !i.value && m.k.some(k => sig(i).indexOf(k.toLowerCase()) >= 0));
    if (!el) return;
    el.value = m.v;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  const dEl = inputs.find(i => (i.type === 'date' || (i.placeholder || '').indexOf('YYYY') === 0) && !i.value);
  if (dEl && sm.date) {
    dEl.value = sm.date;
    dEl.dispatchEvent(new Event('input', { bubbles: true }));
    dEl.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

/* يشيل أي زر لغة/ثيم/طباعة جاي من المنصة الأصلية جوه القسم */
function killLegacy(doc) {
  try {
    doc.querySelectorAll('button,a,select').forEach(function (b) {
      var t = (b.textContent || '').trim();
      if (/^(English|Arabic|عربي|العربية|Night|Dark|Light|Theme|Navy)$/.test(t)) b.style.display = 'none';
      try { if (b.tagName === 'BUTTON' && getComputedStyle(b).position === 'fixed') b.style.display = 'none'; } catch (e) {}
    });
  } catch (e) {}
}

/* ينضّف اسم التبويب: مسافة بين الاسم والكود */
function cleanLabel(s) {
  return String(s || '').replace(/\s+/g, ' ')
    .replace(/([a-z\u0621-\u064A])([A-Z])/g, '$1 $2')
    .replace(/([a-z\u0621-\u064A])(?=\d)/g, '$1 ')
    .replace(/(\d)(?=[A-Za-z])/g, '$1 ')
    .replace(/([\u0600-\u06FF])(?=[A-Za-z0-9])/g, '$1 ')
    .replace(/\s*·\s*/g, ' · ')
    .trim();
}

/* يترجم نص التبويب بالقاموس المدمج (قاموس القسم + قاموس التربة + قاموس البوابة) */
function trChip(txt, key) {
  if (!window.ELK_LANG || ELK_LANG.get() !== 'en') return txt;
  const maps = [ELK_LANG.map[key], ELK_LANG.map.soil, ELK_LANG.map.portal].filter(Boolean);
  let out = String(txt || '');
  for (let pass = 0; pass < 4; pass++) {
    if (!/[\u0600-\u06FF]/.test(out)) break;
    let best = null, bestMap = null;
    maps.forEach(mp => (mp.list || []).forEach(k => {
      if (k.length > 2 && out.indexOf(k) >= 0 && (!best || k.length > best.length)) { best = k; bestMap = mp; }
    }));
    if (!best) break;
    out = out.split(best).join(bestMap.m[best]);
  }
  return out;
}

/* يضبط ارتفاع إطار القسم على الموبايل بحيث يظهر المحتوى كاملًا وقابلًا للتمرير */
function sizeFrame() { /* الارتفاع بقى من flex — مفيش قياس يدوي */ }

/* يشيل أي زرار مثال/بيانات تجريبية من صفحة القسم (الزراير دي مش جزء من الشغل الحقيقي) */
function stripDemo(doc) {
  try {
    const re = /(بيانات\s*تجريبية|مثال\s*تجريبي|مثال|Demo|Example)/i;
    const keep = /(تقرير|report|طباع|print|حفظ|save|تحميل|upload)/i;
    doc.querySelectorAll('button,a.btn,input[type=button],a[role=button]').forEach(function (b) {
      const t = String(b.innerText || b.value || '').replace(/\s+/g, ' ').trim();
      if (t && re.test(t) && !keep.test(t)) b.remove();
    });
  } catch (e) {}
}

/* يحقن الكليشيه (هيدر/فوتر/بيانات المعمل) في صفحة القسم بحيث تظهر في الطباعة و PDF */
function applyLetterheadToFrame(fr) {
  try {
    const doc = fr.contentDocument; if (!doc || !doc.body || !doc.head) return;
    const lh = window.__lh || {}, st = window.__labSet || {};
    if (!doc.getElementById('elk-lh-css')) {
      const st2 = doc.createElement('style'); st2.id = 'elk-lh-css';
      st2.textContent = '@media print{@page{margin:26mm 11mm 22mm !important}' +
        '.elk-lh-fx{position:fixed;left:0;right:0;background-repeat:no-repeat;background-size:contain;display:none;z-index:9999}' +
        '.elk-lh-head{top:-20mm;height:24mm;background-position:center top}' +
        '.elk-lh-foot{bottom:-16mm;height:18mm;background-position:center bottom}' +
        '.elk-lh-bar{top:-20mm;height:22mm;display:flex;align-items:center;font:700 12px Cairo,Arial,sans-serif;color:#1f2937;border-bottom:1.5px solid #334155;padding:0 4mm}' +
        '@media print{.elk-lh-fx{display:block}}}';
      doc.head.appendChild(st2);
    }
    const bar = [st.name, st.address, st.phone ? ('ت: ' + st.phone) : '', st.email]
      .filter(Boolean).map(function (x) { return esc(x); }).join(' · ');
    let head = doc.getElementById('elk-lh-head');
    if (lh.header) {
      if (!head) { head = doc.createElement('div'); head.id = 'elk-lh-head'; doc.body.appendChild(head); }
      head.className = 'elk-lh-fx elk-lh-head';
      head.innerHTML = '';
      head.style.backgroundImage = 'url(\'' + String(lh.header).replace(/"/g, '%22').replace(/'/g, '%27') + '\')';
    } else if (bar) {
      if (!head) { head = doc.createElement('div'); head.id = 'elk-lh-head'; doc.body.appendChild(head); }
      head.className = 'elk-lh-fx elk-lh-bar';
      head.style.backgroundImage = '';
      head.innerHTML = '<span>' + bar + '</span>';
    } else if (head) { head.remove(); }
    let foot = doc.getElementById('elk-lh-foot');
    if (lh.footer) {
      if (!foot) { foot = doc.createElement('div'); foot.id = 'elk-lh-foot'; doc.body.appendChild(foot); }
      foot.className = 'elk-lh-fx elk-lh-foot';
      foot.style.backgroundImage = 'url(\'' + String(lh.footer).replace(/"/g, '%22').replace(/'/g, '%27') + '\')';
    } else if (foot) { foot.remove(); }
  } catch (e) {}
}

/* يخفي غلاف المنصة وقائمتها الجانبية، ويبني شريط تبويبات موحد من تبويبات المنصة نفسها */
function integrate(sec, fr, sampleCode) {
  let doc;
  try { doc = fr.contentDocument; } catch (e) { return; }
  if (!doc || !doc.head) return;
  if (!doc.getElementById('elk-unified-style')) {
    const st = doc.createElement('style');
    st.id = 'elk-unified-style';
    st.textContent = (sec.hide || []).join(',') + '{display:none !important}' + 'html,body{overflow-x:hidden}' + '#mainContent{padding-top:4px}';
    doc.head.appendChild(st);
  }
  setTimeout(sizeFrame, 30);
  killLegacy(doc);
  stripDemo(doc);
  applyLetterheadToFrame(fr);
  setTimeout(function () { killLegacy(doc); stripDemo(doc); applyLetterheadToFrame(fr); }, 900);
  setTimeout(function () { stripDemo(doc); applyLetterheadToFrame(fr); }, 2200);
  try {
    if (!doc.__elkDemoObs) {
      doc.__elkDemoObs = new MutationObserver(function () { stripDemo(doc); });
      doc.__elkDemoObs.observe(doc.body, { childList: true, subtree: true });
    }
  } catch (e) {}
  const tabs = [];
  if (sec.pageTabs && sec.pageTabs.length) {
    sec.pageTabs.forEach(function (t) { tabs.push({ href: t[0], label: t[1], kind: 'page' }); });
  }
  const side = sec.pageTabs && sec.pageTabs.length ? null : doc.querySelector('#sidebarNav');
  if (side) {
    Array.from(side.querySelectorAll('button')).forEach(b => {
      if (!b.id || b.id === 'collapseBtn' || b.id === 'tabHome' || b.id === 'tabClients') return;
      const label = (b.innerText || '').trim().split('\n').filter(Boolean);
      tabs.push({ id: b.id, label: cleanLabel(label.join(' ') || b.id), kind: 'btn' });
    });
  }
  if (sec.key === 'plate') {
    tabs.length = 0;
    [['ecp.html','ECP'],['bs.html','BS'],['astm.html','ASTM'],['din.html','DIN']].forEach(function (t) { tabs.push({ href: t[0], label: t[1], kind: 'page' }); });
  }
  if (!tabs.length) {
    const seen = {};
    Array.from(doc.querySelectorAll('a[href]')).forEach(a => {
      const h = a.getAttribute('href') || '';
      if (!/\.html$/.test(h) || seen[h]) return;
      const t = (a.innerText || '').trim();
      if (!t || t.length > 40) return;
      seen[h] = 1; tabs.push({ href: h, label: t, kind: 'page' });
    });
  }
  if (sec.key === 'plate' && !tabs.length) {
    ['ecp.html', 'bs.html', 'astm.html', 'din.html'].forEach((h, i) => tabs.push({ href: h, label: ['ECP', 'BS', 'ASTM', 'DIN'][i], kind: 'page' }));
  }
  const cur = (fr.getAttribute('src') || '').split('/').pop().split('?')[0];
  const listEl = $('#testList'), selEl = $('#testSel');
  function pick(i) {
    const t = tabs[i]; if (!t) return;
    $$('.sec-test', listEl || document).forEach(x => x.classList.toggle('on', +x.getAttribute('data-i') === i));
    if (selEl) selEl.value = String(i);
    if (t.kind === 'btn') { const el = doc.getElementById(t.id); if (el) el.click(); }
    else { fr.setAttribute('src', withBuild('sections/' + sec.key + '/' + t.href)); }
    /* اختيار اختبار يقفل قائمة الاختبارات وقائمة الأقسام والصفحة تبقى بعرض كامل */
    try { setTestsHidden(true); } catch (e) {}
    try { closeSideDrawer(); syncSideBtns(); } catch (e) {}
    try { if (window.innerWidth <= 900) window.scrollTo(0, 0); } catch (e) {}
    if (window.ELK_LANG && ELK_LANG.get() === 'en') {
      [120, 400, 900, 1600, 2600].forEach(ms => setTimeout(function () {
        try {
          const d2 = fr.contentDocument;
          if (d2 && d2.body) { ELK_LANG.apply(d2.body, ELK_LANG.map[sec.key]); killLegacy(d2); }
        } catch (e) {}
      }, ms));
    }
  }
  if (listEl) {
    listEl.innerHTML = tabs.slice(0, 30).map((t, i) =>
      '<button type="button" class="sec-test' + ((t.kind === 'page' && t.href === cur) ? ' on' : '') + '" data-i="' + i + '">' +
      '<span class="st-n">' + (i + 1) + '</span><span class="st-t">' + esc(cleanLabel(trChip(t.label, sec.key))) + '</span></button>').join('');
    $$('.sec-test', listEl).forEach(btn => btn.onclick = () => pick(+btn.getAttribute('data-i')));
  }
  if (selEl) {
    selEl.innerHTML = tabs.slice(0, 30).map((t, i) =>
      '<option value="' + i + '"' + ((t.kind === 'page' && t.href === cur) ? ' selected' : '') + '>' + esc(cleanLabel(trChip(t.label, sec.key))) + '</option>').join('');
    selEl.onchange = () => pick(+selEl.value);
  }
  if (window.ELK_LANG && ELK_LANG.get() === 'en') {
    try { ELK_LANG.apply(doc.body, ELK_LANG.map[sec.key]); } catch (e) {}
    try {
      let t = null, busy = false;
      new MutationObserver(function () {
        if (busy) return;
        clearTimeout(t);
        t = setTimeout(function () {
          busy = true;
          try { ELK_LANG.apply(doc.body, ELK_LANG.map[sec.key]); killLegacy(doc); } catch (e) {}
          busy = false;
        }, 140);
      }).observe(doc.body, { childList: true, subtree: true, characterData: true });
      [300, 1000, 2200, 4000, 6000].forEach(ms => setTimeout(function () {
        if (window.ELK_LANG && ELK_LANG.get() === 'en') { try { ELK_LANG.apply(doc.body, ELK_LANG.map[sec.key]); killLegacy(doc); } catch (e) {} }
      }, ms));
    } catch (e) {}
  }
  if (!fr.__elkSweepOn) {
    fr.__elkSweepOn = 1;
    const id = setInterval(function () {
      if (!window.ELK_LANG || ELK_LANG.get() !== 'en') return;
      try {
        const d2 = fr.contentDocument;
        if (!d2 || !d2.body) return;
        const rw = document.querySelector('#testList');
        if (rw && !rw.children.length && !fr.__elkRetry) {
          fr.__elkRetry = 1;
          try { integrate(sec, fr, sampleCode); } catch (e) {}
          setTimeout(function () { fr.__elkRetry = 0; }, 2500);
          return;
        }
        if (!/[\u0600-\u06FF]/.test(d2.body.textContent || '')) return;
        ELK_LANG.apply(d2.body, ELK_LANG.map[sec.key]);
        killLegacy(d2);
      } catch (e) {}
    }, 1500);
    window.__elkSweeps = window.__elkSweeps || [];
    window.__elkSweeps.push(id);
  }
  /* التبويب الافتراضي: نستنى لحد ما القسم يعرّف switchTab قبل ما ندوس عليه */
  if (sec.defaultTab) {
    let n = 0;
    const openDefault = () => {
      const el = doc.getElementById(sec.defaultTab);
      const ready = doc.defaultView && typeof doc.defaultView.switchTab === 'function';
      if (el && ready) { try { el.click(); } catch (e) {} return; }
      if (n++ < 15) setTimeout(openDefault, 150);
    };
    openDefault();
  }
  if (sampleCode) setTimeout(() => { try { prefillSample(doc, sampleCode); } catch (e) {} }, 700);
}

/* ---------------------------------------------------------------- settings */
async function viewSettings() {
  const { refs, settings } = await loadAll();
  const cards = Object.keys(CFG.refLists).map(k => {
    const items = refs[k] || [];
    return '<div class="card"><div class="card-h">' + svg('grid', 15) + '<span>' + CFG.refLists[k] + '</span><div class="grow"></div><span class="tiny">' + items.length + '</span></div>' +
      '<div class="card-b"><div class="chips" style="margin-bottom:8px">' +
      (items.length ? items.map((it, i) => '<span class="chip" style="display:inline-flex;gap:6px;align-items:center">' + esc(it) +
        '<button class="delx" data-k="' + k + '" data-i="' + i + '" style="border:0;background:transparent;color:#9c3b33;cursor:pointer;font-weight:800;font-size:12px">×</button></span>').join('')
        : '<span class="tiny">مفيش عناصر — ضيف من تحت</span>') +
      '</div><div style="display:flex;gap:6px"><input class="in" id="in-' + k + '" placeholder="إضافة عنصر..."><button class="btn sm pri" data-add="' + k + '">إضافة</button></div></div></div>';
  }).join('');

  const labCard = '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('labs', 15) +
      '<span>بيانات المساحة والكليشيه</span><div class="grow"></div><span class="tiny">' + esc(settings.name || 'بدون اسم') + '</span></div>' +
    '<div class="card-b" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
      '<a class="btn pri" href="#/workspace">اسم المختبر والعنوان والتليفون واللوجو والكليشيه</a>' +
      '<a class="btn" href="#/workspaces">مساحات العمل</a>' +
      '<span class="tiny">الاسم والعنوان والكليشيه بيظهروا في رأس كل تقرير.</span></div></div>';

  const body = '<div class="hd"><div><h1>الإعدادات والقوائم المرجعية</h1><div class="desc">القوائم اللي الحقول بتختار منها في كل التقارير — تضيف وتعدل براحتك</div></div></div>' +
    labCard + '<div class="sgrid">' + cards + '</div>' +
    '<div class="card" style="margin-top:12px"><div class="card-h">' + svg('users', 15) + '<span>العملاء</span><div class="grow"></div><a class="btn sm" href="#/clients">إدارة العملاء والمشاريع</a></div>' +
    '<div class="card-b tiny">العملاء والمشاريع بتتدار من صفحة «العملاء والمشاريع» عشان كل مشروع يبقى له بياناته واختباراته.</div></div>';

  $('#app').innerHTML = layout('settings', body, { labName: settings.name });
  bindChrome();

  $$('[data-add]').forEach(b => b.onclick = async () => {
    const k = b.getAttribute('data-add');
    const v = $('#in-' + k).value.trim(); if (!v) return;
    const items = (refs[k] || []).slice(); items.push(v);
    await Store.put('labs/' + Store.lab + '/refs/' + k, { items }); route();
  });
  $$('.delx').forEach(b => b.onclick = async () => {
    const k = b.getAttribute('data-k'), i = +b.getAttribute('data-i');
    const items = (refs[k] || []).slice(); items.splice(i, 1);
    await Store.put('labs/' + Store.lab + '/refs/' + k, { items }); route();
  });
}

/* ------------------------------------------------------------------ report */
const TEST_INPUT = {
  plate:    { title:'قراءات اختبار التحميل', cols:[['stage','المرحلة'],['load','الحمل kN'],['settle','الهبوط mm'],['time','الزمن دقيقة']] },
  concrete: { title:'قراءات الاختبار',        cols:[['sample','العينة'],['load','الحمل kN'],['area','المساحة mm²'],['stress','المقاومة MPa','calc']] },
  soil:     { title:'قراءات الاختبار',        cols:[['sample','العينة'],['reading','القراءة'],['note','ملاحظات']] },
  asphalt:  { title:'قراءات الاختبار',        cols:[['sample','العينة'],['reading','القراءة'],['note','ملاحظات']] }
};

function refSelect(k, val, refs, listKey) {
  const items = refs[listKey || k] || refs[k] || [];
  const has = items.indexOf(val) >= 0;
  return '<select class="in" data-h="' + k + '">' + '<option value="">— اختر —</option>' +
    items.map(i => '<option' + (i === val ? ' selected' : '') + '>' + esc(i) + '</option>').join('') +
    (!val || has ? '' : '<option selected>' + esc(val) + '</option>') + '</select>';
}


/* -------- تقرير اختبار التحميل: مطابق لتبويب Input في ملف الإكسل -------- */
async function viewPlateReport(s, pr, cl, refs, settings, saved, code, test, lh) {
  const repId = code + '__' + test;
  const base = Object.assign({}, pr.header || {}, {
    project: pr.name || '', material: (pr.header && pr.header.material) || 'Sub Base',
    testCode: test, testDate: todayISO(), reportDate: todayISO()
  });
  const hdr = Object.assign(base, (saved && saved.header) || {});
  const pl = (saved && saved.plate) || {};
  const stages = CFG.plateStages.map(st => {
    const sv = ((pl.stages || []).find(x => x.key === st.key)) || {};
    return { key: st.key, label: st.label, load: sv.load == null ? st.load : sv.load, time: sv.time || '', rows: sv.rows || [] };
  });

  const fields = CFG.headerFields.map(f => {
    const v = hdr[f.k] == null ? '' : hdr[f.k];
    let ctl;
    if (f.ro) ctl = '<input class="in" data-h="' + f.k + '" value="' + esc(v) + '" readonly style="background:#f6f8fc">';
    else if (f.ref) ctl = refSelect(f.k, v, refs, f.ref);
    else if (f.type === 'date') ctl = '<input class="in" type="date" data-h="' + f.k + '" value="' + esc(v || todayISO()) + '" dir="ltr">';
    else ctl = '<input class="in" data-h="' + f.k + '" value="' + esc(v) + '">';
    return '<label class="f"><span>' + f.l + '</span>' + ctl + '</label>';
  }).join('');

  const stageCards = stages.map((st, si) => {
    const rows = st.rows.length ? st.rows : [[], [], [], [], [], [], []];
    return '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('chart', 15) +
      '<span>' + st.label + '</span><div class="grow"></div>' +
      '<span class="tiny">وقت المرحلة</span><input class="in mono" style="width:110px" dir="ltr" data-st="' + si + '" data-f="time" value="' + esc(st.time) + '" placeholder="hh:mm">' +
      '<span class="tiny">Load</span><input class="in mono" style="width:80px" dir="ltr" data-st="' + si + '" data-f="load" value="' + esc(st.load) + '"></div>' +
      '<div class="tblwrap"><table class="tbl"><thead><tr><th style="width:46px">#</th><th>Gauge 1</th><th>Gauge 2</th><th>Gauge 3</th></tr></thead><tbody id="st' + si + '">' +
      rows.map((r, ri) => '<tr><td class="num tiny">' + (ri + 1) + '</td>' + [0, 1, 2].map(gi => '<td><input class="in mono" dir="ltr" data-st="' + si + '" data-row="' + ri + '" data-g="' + gi + '" value="' + esc(r[gi] == null ? '' : r[gi]) + '"></td>').join('') + '</tr>').join('') +
      '</tbody></table></div><div class="card-b" style="padding-top:8px"><button class="btn sm" data-addrow="' + si + '">+ صف قراءة</button> <button class="btn sm" data-delrow="' + si + '">− صف</button></div></div>';
  }).join('');

  const testChips = (s.tests || []).map(t => '<a class="tabchip' + (t === test ? ' on' : '') + '" href="#/report/' + encodeURIComponent(code) + '?test=' + encodeURIComponent(t) + '">' + esc(t) + '</a>').join('');
  const pHead = letterheadHtml(lh) + '<div class="print-only printhd">' + reportBrandHtml(settings) + '<div class="ph-title">اختبار التحميل — ' + esc(test) + '</div><div class="ph-sub">' + esc(cl.name || '') + ' · ' + esc(pr.name || '') + ' · عينة ' + esc(code) + '</div></div>';
  const body = pHead + '<div class="hd"><div><h1>إدخال تقرير اختبار التحميل — ' + esc(test) + '</h1>' +
      '<div class="desc">' + esc(cl.name || '') + ' · ' + esc(pr.name || '') + ' · ' + esc(code) + '</div></div><div class="grow"></div>' +
      '<button class="btn" onclick="window.print()">طباعة</button>' +
      '<a class="btn" href="#/section/plate?sample=' + encodeURIComponent(code) + '">فتح في القسم</a><a class="btn" href="#/samples">السجل</a></div>' +
    (testChips ? '<div class="chips" style="margin-bottom:10px">' + testChips + '</div>' : '') +
    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('grid', 15) + '<span>البيانات العامة</span><div class="grow"></div>' +
      '<span class="tiny">تتكتب مرة وتنزل في كل تقارير المشروع — وتقدر تعدلها للتقرير ده</span></div><div class="card-b"><div class="hgrid">' + fields + '</div></div></div>' +
    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('flask', 15) + '<span>معلومات الاختبار</span></div><div class="card-b"><div class="hgrid">' +
      '<label class="f"><span>قطر الـ Plate</span>' + refSelect('__dia', pl.plateDia || '', { __dia: refs.plateDia || [] }) + '</label>' +
      '<label class="f"><span>قدرة التحمل (Bearing Capacity)</span><input class="in mono" dir="ltr" id="bc" value="' + esc(pl.bearingCapacity == null ? '' : pl.bearingCapacity) + '"></label>' +
      '<label class="f"><span>عدد المراحل</span><input class="in" value="' + stages.length + ' مراحل (6 تحميل + تفريغ)" readonly style="background:#f6f8fc"></label>' +
      '<label class="f"><span>نوع الردم</span>' + refSelect('__bf', pl.backfill || '', { __bf: refs.backfill || [] }) + '</label>' +
    '</div></div></div>' + stageCards +
    '<div class="card"><div class="card-b" style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" id="saveRep">حفظ التقرير</button>' +
      '<button class="btn" id="saveProj">حفظ البيانات العامة كافتراضي للمشروع</button><span class="tiny" id="st" style="align-self:center"></span></div></div>';

  $('#app').innerHTML = layout('samples', body, { labName: settings.name });
  bindChrome();

  const collectHeader = () => { const o = {}; $$('[data-h]').forEach(el => o[el.getAttribute('data-h')] = el.value); return o; };
  const collectStages = () => {
    const out = [];
    for (let si = 0; si < stages.length; si++) {
      const st = stages[si];
      const timeEl = $('[data-st="' + si + '"][data-f="time"]'), loadEl = $('[data-st="' + si + '"][data-f="load"]');
      const rows = {};
      $$('[data-st="' + si + '"][data-row]').forEach(el => {
        const ri = el.getAttribute('data-row'), gi = +el.getAttribute('data-g');
        rows[ri] = rows[ri] || ['', '', '']; rows[ri][gi] = el.value;
      });
      out.push({ key: st.key, label: st.label, time: timeEl ? timeEl.value : '', load: loadEl ? loadEl.value : '', rows: Object.keys(rows).sort((a, b) => a - b).map(k => rows[k]) });
    }
    return out;
  };
  const redraw = (si, rows) => {
    const tb = $('#st' + si);
    tb.innerHTML = rows.map((r, ri) => '<tr>' + [0, 1, 2].map(gi => '<td><input class="in mono" dir="ltr" data-st="' + si + '" data-row="' + ri + '" data-g="' + gi + '" value="' + esc(r[gi] == null ? '' : r[gi]) + '"></td>').join('') + '<td class="num tiny">' + (ri + 1) + '</td></tr>').join('');
  };
  $$('[data-addrow]').forEach(b => b.onclick = () => {
    const si = +b.getAttribute('data-addrow');
    const cur = collectStages()[si].rows; cur.push(['', '', '']); redraw(si, cur);
  });
  $$('[data-delrow]').forEach(b => b.onclick = () => {
    const si = +b.getAttribute('data-delrow');
    const cur = collectStages()[si].rows; if (cur.length > 1) cur.pop(); redraw(si, cur);
  });
  const save = async (toProject) => {
    const rec = { code, test, material: 'plate', projectId: s.projectId, clientId: s.clientId,
      ownerEmail: myEmail(), ownerName: myName(),
      header: collectHeader(), plate: { plateDia: $('[data-h="__dia"]') ? $('[data-h="__dia"]').value : '', bearingCapacity: $('#bc').value, backfill: $('[data-h="__bf"]') ? $('[data-h="__bf"]').value : '', stages: collectStages() },
      updatedAt: new Date().toISOString(), by: Store.user.name };
    await Store.put('labs/' + Store.lab + '/reports/' + repId, rec);
    await markTestDone(s, test);
    if (toProject && s.projectId) await Store.put('labs/' + Store.lab + '/projects/' + s.projectId, { header: collectHeader() });
    $('#st').textContent = toProject ? 'تم الحفظ في التقرير وبيانات المشروع' : 'تم حفظ التقرير';
  };
  $('#saveRep').onclick = () => save(false);
  $('#saveProj').onclick = () => save(true);
}

async function viewReport(code, params) {
  const { samples, clients, projects, refs, reports, settings } = await loadAll();
  const s = samples.find(x => x.code === code || x._id === code);
  if (!s) {
    $('#app').innerHTML = layout('samples', '<div class="card"><div class="card-b">العينة مش موجودة في سجل العينات — ارجع للسجل واختار عينة. <a class="btn sm" href="#/samples">السجل</a></div></div>', { labName: settings.name });
    bindChrome(); return;
  }
  const pr = projects.find(p => p._id === s.projectId) || { name: s.projectName || '' };
  const cl = clients.find(c => c._id === s.clientId) || { name: s.clientName || '' };
  if (!(s.tests || []).length && !params.get('test')) {
    const body0 = '<div class="hd"><div><h1>إدخال التقرير</h1><div class="desc">' + esc(cl.name || '') + ' · ' + esc(pr.name || '') + ' · ' + esc(s.code) + '</div></div><div class="grow"></div>' +
      '<a class="btn" href="#/samples">سجل العينات</a></div>' +
      '<div class="card"><div class="card-b" style="text-align:center;padding:26px"><div style="font-weight:800;font-size:16px;margin-bottom:6px">العينة دي ما فيهاش اختبارات مسجلة</div>' +
      '<div class="tiny" style="margin-bottom:14px">افتح العينة من سجل العينات واختار اختباراتها، وبعدين تقدر تدخل نتايج كل اختبار من هنا</div>' +
      '<a class="btn pri" href="#/samples">فتح سجل العينات</a></div></div>';
    $('#app').innerHTML = layout('samples', body0, { labName: settings.name }); bindChrome(); return;
  }
  const test = params.get('test') || (s.tests || [])[0] || '—';
  const repId = code + '__' + test;
  const saved = reports.find(r => r._id === repId) || null;
  const ph = Object.assign({}, pr.header || {}, { material: CFG.materials[s.material], orderNo: s.orderNo || '', testCode: test, testNumber: s.code });
  const hdr = Object.assign(ph, (saved && saved.header) || {});
  const inp = (saved && saved.input) || { rows: [] };
  const lh = await loadLetterhead();
  if (s.material === 'plate') { return viewPlateReport(s, pr, cl, refs, settings, saved, code, test, lh); }
  const tspec = TEST_SPECS[test];
  const spec = (tspec && tspec.cols) ? tspec : (TEST_INPUT[s.material] || TEST_INPUT.soil);

  const fields = CFG.headerFields.map(f => {
    const v = hdr[f.k] == null ? '' : hdr[f.k];
    let ctl;
    if (f.ro) ctl = '<input class="in" data-h="' + f.k + '" value="' + esc(v) + '" readonly style="background:#f6f8fc">';
    else if (f.ref) ctl = refSelect(f.k, v, refs, f.ref);
    else if (f.type === 'date') ctl = '<input class="in" type="date" data-h="' + f.k + '" value="' + esc(v || todayISO()) + '" dir="ltr">';
    else ctl = '<input class="in" data-h="' + f.k + '" value="' + esc(v) + '">';
    return '<label class="f"><span>' + f.l + '</span>' + ctl + '</label>';
  }).join('');

  const rowsHtml = (inp.rows || []).map((r, i) => '<tr>' + spec.cols.map(c =>
    '<td><input class="in ' + (c[2] === 'calc' ? 'mono' : '') + '" data-r="' + i + '" data-c="' + c[0] + '" value="' + esc(r[c[0]] == null ? '' : r[c[0]]) + '"' + (c[2] === 'calc' ? ' readonly style="background:#eef3fa;font-weight:700"' : '') + '></td>').join('') +
    '<td><button class="btn sm" data-del="' + i + '">حذف</button></td></tr>').join('');

  const testChips = (s.tests || []).map(t => '<a class="tabchip' + (t === test ? ' on' : '') + '" href="#/report/' + encodeURIComponent(code) + '?test=' + encodeURIComponent(t) + '">' + esc(t) + '</a>').join('');
  const printHead = letterheadHtml(lh) + '<div class="print-only printhd">' + reportBrandHtml(settings) + '<div class="ph-title">' + esc((tspec && tspec.title) || test) + ' — ' + esc(test) + '</div><div class="ph-sub">' + esc(cl.name || '') + ' · ' + esc(pr.name || '') + ' · عينة ' + esc(s.code) + '</div></div>';
  const printSign = '<div class="print-only printsign"><div class="sg"><span>فني المختبر</span><b></b></div><div class="sg"><span>مشرف المختبر</span><b></b></div><div class="sg"><span>مدير الجودة</span><b></b></div></div>';
  const body = printHead + '<div class="hd"><div><h1>' + esc((tspec && tspec.title) || ('إدخال التقرير — ' + test)) + '</h1><div class="desc">' + esc(cl.name || '') + ' · ' + esc(pr.name || '') + ' · ' + esc(s.code) + ((tspec && tspec.std) ? ' · ' + esc(tspec.std) : '') + '</div></div><div class="grow"></div>' +
'<button class="btn" onclick="window.print()">طباعة</button>' +
      '<a class="btn" href="#/section/' + s.material + '?sample=' + encodeURIComponent(code) + '">فتح في القسم</a>' +
      '<a class="btn" href="#/samples">السجل</a></div>' +
    (testChips ? '<div class="chips" style="margin-bottom:10px">' + testChips + '</div>' : '') +
    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('grid', 15) + '<span>البيانات العامة</span><div class="grow"></div>' +
      '<span class="tiny">تتكتب مرة واحدة وتنزل في كل تقارير المشروع — وتقدر تعدلها للتقرير ده</span></div><div class="card-b">' +
      '<div class="hgrid">' + fields + '</div></div></div>' +
    '<div class="card"><div class="card-h">' + svg('chart', 15) + '<span>' + spec.title + '</span><div class="grow"></div>' +
      '<button class="btn sm" id="addRow">+ صف</button></div>' +
      '<div class="tblwrap"><table class="tbl"><thead><tr>' + spec.cols.map(c => '<th>' + c[1] + '</th>').join('') + '<th>حذف</th></tr></thead><tbody id="rws">' +
      (rowsHtml || '<tr><td colspan="' + (spec.cols.length + 1) + '" class="empty">مفيش قراءات — اضغط «+ صف»</td></tr>') + '</tbody></table></div>' +
      '<div class="card-b" style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" id="saveRep">حفظ التقرير</button>' +
      '<button class="btn" id="saveProj">حفظ كافتراضي للمشروع</button><span class="tiny" id="st" style="align-self:center"></span><div class="grow"></div><span id="sum" style="align-self:center;font-weight:800;font-size:13px;color:#2f4b75"></span></div></div>' + printSign;

  $('#app').innerHTML = layout('samples', body, { labName: settings.name });
  bindChrome();

  const collectHeader = () => { const o = {}; $$('[data-h]').forEach(el => o[el.getAttribute('data-h')] = el.value); return o; };
  const collectRows = () => { const rows = {}; $$('[data-r]').forEach(el => { const i = el.getAttribute('data-r'), c = el.getAttribute('data-c'); rows[i] = rows[i] || {}; rows[i][c] = el.value; }); return Object.keys(rows).sort((a, b) => a - b).map(k => rows[k]); };
  const recalc = () => {
    const calcCols = spec.cols.filter(c => typeof c[3] === 'function');
    if (!calcCols.length) return;
    $$('#rws tr').forEach(tr => {
      const obj = {};
      $$('[data-c]', tr).forEach(el => obj[el.getAttribute('data-c')] = el.value);
      calcCols.forEach(c => { const el = $('[data-c="' + c[0] + '"]', tr); if (el) el.value = c[3](obj); });
    });
    const sm = $('#sum');
    if (sm) {
      const st = $$('#rws [data-c="stress"]').map(e => parseFloat(e.value)).filter(v => v > 0);
      sm.textContent = (st.length ? 'المتوسط: ' + (st.reduce((a, b) => a + b, 0) / st.length).toFixed(2) + ' MPa · عدد المكعبات: ' + st.length : '');
    }
  };
  const rowHtml = (r, i) => '<tr>' + spec.cols.map(c => '<td><input class="in ' + (c[2] === 'calc' ? 'mono' : '') + '" data-r="' + i + '" data-c="' + c[0] + '" value="' + esc(r[c[0]] == null ? '' : r[c[0]]) + '"' + (c[2] === 'calc' ? ' readonly style="background:#eef3fa;font-weight:700"' : '') + '></td>').join('') + '<td><button class="btn sm" data-del="' + i + '">حذف</button></td></tr>';
  $('#addRow').onclick = () => { const rows = collectRows(); rows.push({}); $('#rws').innerHTML = rows.map(rowHtml).join(''); bindRows(); };
  function bindRows() {
    $$('[data-del]').forEach(b => b.onclick = () => { const rows = collectRows(); rows.splice(+b.getAttribute('data-del'), 1); const sp = spec; $('#rws').innerHTML = rows.map((r, i) => '<tr>' + sp.cols.map(c => '<td><input class="in" data-r="' + i + '" data-c="' + c[0] + '" value="' + esc(r[c[0]] || '') + '"></td>').join('') + '<td><button class="btn sm" data-del="' + i + '">حذف</button></td></tr>').join(''); bindRows(); });
    $$('[data-c]').forEach(el => el.oninput = recalc); recalc();
  }
  bindRows();
  const save = async (toProject) => {
    const rec = { code, test, material: s.material, projectId: s.projectId, clientId: s.clientId, header: collectHeader(), input: { rows: collectRows() }, updatedAt: new Date().toISOString(), by: Store.user.name };
    await Store.put('labs/' + Store.lab + '/reports/' + repId, rec);
    await markTestDone(s, test);
    if (toProject && s.projectId) await Store.put('labs/' + Store.lab + '/projects/' + s.projectId, { header: collectHeader() });
    $('#st').textContent = toProject ? 'تم الحفظ في التقرير وبيانات المشروع' : 'تم حفظ التقرير';
  };
  $('#saveRep').onclick = () => save(false);
  $('#saveProj').onclick = () => save(true);
}


function viewBlocked(pageKey) {
  const label = CFG.pages[pageKey] || pageKey;
  const body = '<div class="card" style="max-width:560px;margin:40px auto"><div class="card-b" style="text-align:center;padding:28px">' +
    '<div style="width:52px;height:52px;border-radius:14px;background:#fbeceb;color:#9c3b33;display:grid;place-items:center;margin:0 auto 12px">' + svg('lock', 24) + '</div>' +
    '<div style="font-size:17px;font-weight:800;margin-bottom:6px">الصفحة دي مش ضمن صلاحياتك</div>' +
    '<div class="tiny" style="margin-bottom:14px">حسابك: ' + esc(Store.user.name) + ' — ' + esc(roleLabel(Store.user)) + '. صفحة «' + esc(label) + '» مش مفتوحة لدورك.</div>' +
    '<a class="btn pri" href="#/home">رجوع للوحة التحكم</a></div></div>';
  $('#app').innerHTML = layout('', body, {});
  bindChrome();
}

/* المستخدمون: في فايربيز lab_users/{email} — كل مختبر بيشوف مستخدميه بس */
async function loadUsers() {
  if (!LIVE) return LS.get('users', {}) || {};
  /* أعضاء المساحة هم المصدر؛ ولو مفيش نرجع للفهرس القديم */
  let rows = [];
  try { rows = await Store.list('labs/' + Store.lab + '/members'); } catch (e) { rows = []; }
  if (rows.length) {
    const out = {};
    rows.forEach(r => { const em = String(r._id || r.email || '').toLowerCase(); if (em) out[em] = Object.assign({}, r, { email: em }); });
    return out;
  }
  const d = await Store.get('labs/' + Store.lab + '/users/main');
  return (d && d.byEmail) || {};
}
async function saveUser(email, rec) {
  email = String(email || '').toLowerCase().trim();
  const prev = (await loadUsers())[email] || {};
  const rec2 = { name: rec.name || '', role: rec.role, active: rec.active !== false, pages: rec.pages || [],
                 mat: rec.mat || '', joinedAt: prev.joinedAt || new Date().toISOString() };
  if (!LIVE) { const all = LS.get('users', {}) || {}; all[email] = rec2; LS.set('users', all); return; }
  /* ١) عضوية المساحة — الدور الرسمي هنا */
  await Store.put('labs/' + Store.lab + '/members/' + docId(email), Object.assign({ email: email }, rec2));
  /* ٢) فهرس مساحات المستخدم عشان يدخل ويختار المساحة */
  let u = null;
  try { u = await Store.get('lab_users/' + docId(email)); } catch (e) { u = null; }
  const labs = Object.assign({}, (u && u.labs) || {});
  if (!Object.keys(labs).length && u && u.lab && u.role) labs[u.lab] = u.role;
  labs[Store.lab] = rec2.role;
  await Store.put('lab_users/' + docId(email), {
    name: rec2.name || (u && u.name) || '', lab: Store.lab, labs: labs,
    active: rec2.active, pages: rec2.pages
  });
}

async function viewUsers() {
  const L = 'labs/' + Store.lab + '/';
  const settings = (await Store.get(L + 'settings/main')) || { name: Store.lab };
  const users = await loadUsers();
  const rows = Object.keys(users).map(em => {
    const u = users[em];
    const pages = allowedPages(u);
    return '<tr><td class="full" data-l="المستخدم"><b>' + esc(u.name) + '</b><div class="tiny" dir="ltr">' + esc(em) + '</div></td>' +
      '<td data-l="الدور"><span class="badge b-blue"><span class="dot"></span>' + esc(roleLabel(u)) + '</span>' + (u.mat ? ' <span class="chip mono">' + esc(u.mat) + '</span>' : '') + '</td>' +
      '<td class="tiny full" data-l="الصفحات المفتوحة"><div class="pglist">' + pages.map(p => '<span class="pgitem">' + esc(CFG.pages[p] || p) + '</span>').join('') + '</div></td>' +
      '<td data-l="الحالة">' + (u.active === false ? '<span class="badge b-red"><span class="dot"></span>موقوف</span>' : '<span class="badge b-green"><span class="dot"></span>مفعّل</span>') + '</td>' +
      '<td style="white-space:nowrap"><button class="btn sm" data-edit="' + esc(em) + '">تعديل</button> ' +
      (em === myEmail() ? '<span class="tiny">حسابك</span>'
        : (u.active === false ? '<button class="btn sm" data-restore="' + esc(em) + '">إرجاع الحساب</button>'
                              : '<button class="btn sm" data-suspend="' + esc(em) + '">إيقاف الحساب</button>')) + '</td></tr>';
  }).join('');

  const body = '<div class="hd"><div><h1>المستخدمون والصلاحيات</h1><div class="desc">كل دور بيشوف صفحاته بس — والقائمة والروابط الاتنين مقفولين عليه</div></div><div class="grow"></div>' +
    '<button class="btn pri" id="addU">' + svg('plus', 15) + ' مستخدم جديد</button></div>' +
    '<div class="card"><div class="card-h">' + svg('lock', 15) + '<span>المستخدمون</span><div class="grow"></div><span class="tiny">' + Object.keys(users).length + ' مستخدم</span></div>' +
    '<div class="tblwrap"><table class="tbl resp"><thead><tr><th>المستخدم</th><th>الدور</th><th>الصفحات المفتوحة</th><th>الحالة</th><th>خيارات</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
    '<div class="card" style="margin-top:12px"><div class="card-h">' + svg('lock', 15) + '<span>صلاحيات الأدوار — الصفحات اللي كل دور يفتحها</span><div class="grow"></div><span class="tiny">الحفظ بيتطبق على كل مستخدمي الدور</span></div><div class="card-b">' +
    Object.keys(CFG.roles).map(r => '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap;border-bottom:1px solid #eef2f8;padding-bottom:8px">' +
      '<span style="width:130px;font-weight:800;font-size:12.5px">' + esc(CFG.roles[r].label) + '</span>' +
      Object.keys(CFG.pages).map(pg => { const on = rolePages(r).indexOf(pg) >= 0;
        return '<button class="chip pgtog" data-role="' + r + '" data-pg="' + pg + '" style="cursor:pointer;' + (on ? 'background:#2f4b75;color:#fff;border-color:#2f4b75' : 'opacity:.55') + '">' + (on ? '✓ ' : '') + esc(CFG.pages[pg]) + '</button>'; }).join('') +
      '</div>').join('') +
    '<div class="tiny">دوس على أي صفحة تفتحها أو تقفلها للدور. القفل بيتطبق على القائمة والرابط المباشر الاتنين.</div></div></div>';

  $('#app').innerHTML = layout('users', body, { labName: settings.name });
  bindChrome();
  $('#addU').onclick = () => userModal(null, users);
  $$('.pgtog').forEach(b => b.onclick = async () => {
    const r = b.getAttribute('data-role'), pg = b.getAttribute('data-pg');
    const cur = rolePages(r).slice();
    const i = cur.indexOf(pg);
    if (i >= 0) { if (pg === 'home') return; cur.splice(i, 1); } else cur.push(pg);
    ROLEPERM[r] = cur; await saveRolePerms(); route();
  });
  $$('[data-edit]').forEach(b => b.onclick = () => userModal(b.getAttribute('data-edit'), users));
  bindMemberActions(users);
}

function userModal(email, users) {
  const u = email ? users[email] : { name:'', role:'site_tech', lab: Store.lab, active: true, pages: [] };
  const veil = document.createElement('div');
  veil.className = 'veil on';
  veil.innerHTML = '<div class="modal"><div class="mh">' + svg('users', 16) + ' ' + (email ? 'تعديل مستخدم' : 'مستخدم جديد') + '</div><div class="mb">' +
    '<label class="f"><span>الاسم</span><input class="in" id="uName" value="' + esc(u.name) + '"></label>' +
    '<label class="f"><span>البريد الإلكتروني (للدخول)</span><input class="in" id="uEmail" dir="ltr" value="' + esc(email || '') + '" ' + (email ? 'readonly style="background:#f6f8fc"' : '') + '></label>' +
    '<label class="f"><span>الدور</span><select class="in" id="uRole">' + Object.keys(CFG.roles).map(r => '<option value="' + r + '"' + (u.role === r ? ' selected' : '') + '>' + esc(CFG.roles[r].label) + '</option>').join('') + '</select></label>' +

    '<div class="f"><span style="display:block;font-size:11.5px;font-weight:700;color:#5b6b84;margin-bottom:6px">صفحات إضافية مسموحة</span><div style="display:flex;flex-wrap:wrap;gap:6px">' +
      Object.keys(CFG.pages).map(p => '<label class="chip" style="display:inline-flex;gap:5px;align-items:center;cursor:pointer"><input type="checkbox" data-p="' + p + '"' + ((u.pages || []).indexOf(p) >= 0 ? ' checked' : '') + '> ' + esc(CFG.pages[p]) + '</label>').join('') +
    '</div></div>' +
    '<div class="note">الصفحات الأساسية بتيجي من الدور. اللي تعلّمه هنا بيتزاد عليه للمستخدم ده بس.<br>مفيش كلمة سر — المستخدم بيدخل بحساب جوجل بنفس الإيميل ده.</div>' +
    '</div><div class="mf"><button class="btn pri" id="uSave">حفظ</button><button class="btn" id="uCancel">إلغاء</button></div></div>';
  document.body.appendChild(veil);
  $('#uCancel').onclick = () => veil.remove();
  $('#uSave').onclick = async () => {
    const em = ($('#uEmail').value || '').trim().toLowerCase();
    if (!em || !$('#uName').value.trim()) { alert('الاسم والبريد مطلوبين'); return; }
    const all = await loadUsers();
    const extra = $$('[data-p]', veil).filter(c => c.checked).map(c => c.getAttribute('data-p'));
    const rec = Object.assign({}, all[em] || {}, {
      name: $('#uName').value.trim(), role: $('#uRole').value, lab: Store.lab, active: (all[em] || {}).active !== false,
      pages: extra
    });
    try { await saveUser(em, rec); } catch (e) { alert('مش قادر أحفظ المستخدم: ' + e.message); return; }
    veil.remove(); route();
  };
}



/* ══════════════════════════════════════════════════════════════════
   إيقاف الحساب وتحويل الشغل المفتوح
   - الإيقاف = active:false على العضوية + فهرس المستخدم (والقواعد بتمنعه من كل حاجة)
   - التحويل = بيغيّر المسؤول عن العينات المفتوحة والتقارير غير المنشورة بس
   - الاسم/التوقيع على تقرير منشور أو معتمد مبيتلمسش خالص
   ══════════════════════════════════════════════════════════════════ */
function myEmail() { return String((Store.user && Store.user.email) || '').toLowerCase(); }
function myName() { return (Store.user && Store.user.name) || ''; }

async function auditLog(action, target, detail) {
  const rec = { at: new Date().toISOString(), by: myEmail(), byName: myName(),
                action: action || '', target: target || '', detail: detail || '' };
  try { await Store.add('labs/' + Store.lab + '/audit', rec); } catch (e) { console.warn('audit log', e); }
  return rec;
}

/* مالك السجل: ownerEmail لو موجود، وإلا نرجع للاسم القديم createdBy/updatedBy/by */
function recOwnerEmail(rec) {
  return String((rec && (rec.ownerEmail || rec.assigneeEmail)) || '').toLowerCase();
}
function recBelongsTo(rec, email, name) {
  const own = recOwnerEmail(rec);
  if (own) return own === String(email || '').toLowerCase();
  const n = String(name || '').trim();
  if (!n) return false;
  return [rec.createdBy, rec.updatedBy, rec.by].some(x => String(x || '').trim() === n);
}
function isOpenSample(s) {
  const st = String(s.status || '');
  return !(st === 'done' || st === 'reported');
}
function isOpenReport(r) {
  return !(r && (r.publishedAt || r.approvedAt || r.published || r.approved));
}

async function openWorkOf(email, users) {
  const L = 'labs/' + Store.lab + '/';
  const em = String(email || '').toLowerCase();
  const all = users || await loadUsers();
  const uname = (all[em] && all[em].name) || '';
  let samples = [], reports = [];
  try { samples = await Store.list(L + 'samples'); } catch (e) { samples = []; }
  try { reports = await Store.list(L + 'reports'); } catch (e) { reports = []; }
  const openS = samples.filter(s => isOpenSample(s) && recBelongsTo(s, em, uname));
  const openR = reports.filter(r => isOpenReport(r) && recBelongsTo(r, em, uname));
  return { samples: openS, reports: openR, name: uname };
}

async function transferWork(fromEmail, toEmail) {
  const L = 'labs/' + Store.lab + '/';
  const users = await loadUsers();
  const to = users[toEmail] || {};
  const toName = to.name || toEmail;
  const w = await openWorkOf(fromEmail, users);
  const now = new Date().toISOString();
  for (const s of w.samples) {
    await Store.put(L + 'samples/' + s._id, { ownerEmail: toEmail, ownerName: toName, updatedAt: now });
  }
  for (const r of w.reports) {
    /* بس حقول المسؤولية — by/التوقيع/الاعتماد زي ما هي */
    await Store.put(L + 'reports/' + r._id, { ownerEmail: toEmail, ownerName: toName, updatedAt: now });
  }
  if (w.samples.length || w.reports.length) {
    await auditLog('تحويل شغل', fromEmail,
      'إلى ' + toEmail + ' — ' + w.samples.length + ' عينة مفتوحة و' + w.reports.length + ' تقرير غير منشور');
  }
  return { samples: w.samples.length, reports: w.reports.length, toName: toName };
}

async function suspendUser(email, opts) {
  const users = await loadUsers();
  const u = users[email] || {};
  await saveUser(email, Object.assign({}, u, { active: false }));
  await auditLog('إيقاف حساب', email, (u.name || '') + (u.role ? ' — ' + roleLabel(u) : ''));
  let tr = null;
  if (opts && opts.transferTo) tr = await transferWork(email, opts.transferTo);
  return tr;
}

async function restoreUser(email) {
  const users = await loadUsers();
  const u = users[email] || {};
  await saveUser(email, Object.assign({}, u, { active: true }));
  await auditLog('إرجاع حساب', email, u.name || '');
}

/* كارت التأكيد: بيانات الحساب + الشغل المفتوح + اختيار اللي هيتحوّل له */
async function suspendModal(email, users, onDone) {
  users = users || await loadUsers();
  const u = users[email] || {};
  const sameRole = Object.keys(users).filter(em => em !== email && users[em].active !== false && users[em].role === u.role);
  const veil = document.createElement('div');
  veil.className = 'veil on';
  veil.innerHTML = '<div class="modal" style="max-width:560px">' +
    '<div class="mh">' + svg('lock', 16) + ' إيقاف حساب</div>' +
    '<div class="mb">' +
      '<div class="card" style="margin:0 0 10px;box-shadow:none;border:1px solid #e3eaf5"><div class="card-b" style="padding:10px 12px">' +
        '<div style="font-weight:800">' + esc(u.name || email) + '</div>' +
        '<div class="tiny" dir="ltr">' + esc(email) + '</div>' +
        '<div class="tiny">الدور: <b>' + esc(roleLabel(u)) + '</b></div>' +
      '</div></div>' +
      '<div id="swWork" class="tiny" style="margin:8px 0">بجمع الشغل المفتوح…</div>' +
      '<label class="f"><span>حوّل الشغل المفتوح إلى (نفس الدور)</span><select class="in" id="swTo">' +
        (sameRole.length
          ? sameRole.map(em => '<option value="' + esc(em) + '">' + esc(users[em].name || em) + ' — ' + esc(users[em].email || em) + '</option>').join('')
          : '<option value="">مفيش مستخدم نشط بنفس الدور</option>') +
      '</select></label>' +
      '<div class="note">الحساب هيتوقف فورًا ومش هيفتح أي صفحة أو بيانات (القفل من قواعد فايربيز). ' +
        'الاسم والتوقيع في أي تقرير منشور أو معتمد مش هيتغيّر.</div>' +
    '</div>' +
    '<div class="mf"><button class="btn pri" id="swOk">تأكيد الإيقاف</button><button class="btn" id="swCancel">إلغاء</button></div></div>';
  document.body.appendChild(veil);
  const close = () => veil.remove();
  veil.querySelector('#swCancel').onclick = close;

  let work = { samples: [], reports: [] };
  try {
    work = await openWorkOf(email, users);
    const list = [];
    if (work.samples.length) list.push('<div style="margin-top:4px"><b>عينات مفتوحة (' + work.samples.length + '):</b> ' +
      work.samples.slice(0, 8).map(s => esc(sampleKey(s))).join(' · ') + (work.samples.length > 8 ? ' …' : '') + '</div>');
    if (work.reports.length) list.push('<div style="margin-top:4px"><b>تقارير غير منشورة (' + work.reports.length + '):</b> ' +
      work.reports.slice(0, 8).map(r => esc((r.code || r._id) + (r.test ? ' / ' + r.test : ''))).join(' · ') + (work.reports.length > 8 ? ' …' : '') + '</div>');
    if (!list.length) list.push('<div style="margin-top:4px">مفيش شغل مفتوح باسمه.</div>');
    const wEl = veil.querySelector('#swWork');
    if (wEl) wEl.innerHTML = '<div style="font-weight:800;margin-bottom:2px">الشغل المفتوح باسمه</div>' + list.join('');
  } catch (e) {
    const wEl = veil.querySelector('#swWork');
    if (wEl) wEl.textContent = 'مش قادر أقرأ الشغل المفتوح: ' + e.message;
  }

  veil.querySelector('#swOk').onclick = async () => {
    const to = (veil.querySelector('#swTo') || {}).value || '';
    const btn = veil.querySelector('#swOk');
    btn.disabled = true; btn.textContent = 'بيتم الإيقاف…';
    try {
      const tr = await suspendUser(email, { transferTo: to });
      close();
      toastMsg(tr
        ? ('اتوقف الحساب، واتحوّل ' + (tr.samples + tr.reports) + ' سجل لـ ' + tr.toName)
        : 'اتوقف الحساب');
      if (onDone) onDone(); else route();
    } catch (e) {
      btn.disabled = false; btn.textContent = 'تأكيد الإيقاف';
      alert('مش قادر أوقف الحساب: ' + e.message);
    }
  };
}

/* كارت أعضاء المساحة — لمالك المساحة أو المدير */
function membersCardHtml(users, canManage) {
  const rows = Object.keys(users).map(em => {
    const u = users[em];
    const off = u.active === false;
    return '<tr><td class="full" data-l="العضو"><b>' + esc(u.name || em) + '</b><div class="tiny" dir="ltr">' + esc(em) + '</div></td>' +
      '<td data-l="الدور"><span class="badge b-blue"><span class="dot"></span>' + esc(roleLabel(u)) + '</span></td>' +
      '<td data-l="الحالة">' + (off ? '<span class="badge b-red"><span class="dot"></span>موقوف</span>' : '<span class="badge b-green"><span class="dot"></span>مفعّل</span>') + '</td>' +
      '<td style="white-space:nowrap">' + (canManage
        ? (em === myEmail() ? '<span class="tiny">حسابك</span>'
           : (off ? '<button class="btn sm" data-restore="' + esc(em) + '">إرجاع الحساب</button>'
                  : '<button class="btn sm" data-suspend="' + esc(em) + '">إيقاف الحساب</button>'))
        : '<span class="tiny">—</span>') + '</td></tr>';
  }).join('');
  return '<div class="card" style="margin-top:12px"><div class="card-h">' + svg('users', 15) + '<span>أعضاء المساحة</span>' +
    '<div class="grow"></div><span class="tiny">' + Object.keys(users).length + ' عضو</span></div>' +
    '<div class="tblwrap"><table class="tbl resp"><thead><tr><th>العضو</th><th>الدور</th><th>الحالة</th><th>خيارات</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
}

function bindMemberActions(users) {
  $$('[data-suspend]').forEach(b => b.onclick = () => suspendModal(b.getAttribute('data-suspend'), users));
  $$('[data-restore]').forEach(b => b.onclick = async () => {
    const em = b.getAttribute('data-restore');
    const u = users[em] || {};
    if (!confirm('إرجاع حساب ' + (u.name || em) + '؟ هيرجع بنفس دوره وصلاحياته.')) return;
    b.disabled = true;
    try { await restoreUser(em); toastMsg('اترجّع الحساب'); route(); }
    catch (e) { b.disabled = false; alert('مش قادر أرجّع الحساب: ' + e.message); }
  });
}

/* ===== شاشة واحدة للأدوار والصلاحيات ===== */
async function viewPerms(params) {
  params = params || new URLSearchParams();
  const settings = (await Store.get('labs/' + Store.lab + '/settings/main')) || { name: Store.lab };
  const users = await loadUsers();
  const roleKeys = Object.keys(CFG.roles);
  const curRole = params.get('r') || roleKeys[0];
  const curPages = rolePages(curRole);
  const boxes = CFG.pageGroups.map(g =>
    '<div class="card" style="margin-bottom:10px"><div class="card-h">' + svg('grid', 14) + '<span>' + g.t + '</span></div><div class="card-b">' +
    '<div style="display:flex;flex-wrap:wrap;gap:8px">' + g.pages.map(pg =>
      '<label class="pgbox' + (curPages.indexOf(pg) >= 0 ? ' on' : '') + '"><input type="checkbox" data-pg="' + pg + '"' + (curPages.indexOf(pg) >= 0 ? ' checked' : '') + '> ' + esc(CFG.pages[pg]) + '</label>').join('') +
    '</div></div></div>').join('');

  const userList = Object.keys(users);
  const curUser = params.get('u') || '';
  const u = curUser ? users[curUser] : null;
  const uPages = u ? (u.pages && u.pages.length ? u.pages : rolePages(u.role)) : [];
  const userBoxes = CFG.pageGroups.map(g =>
    '<div style="margin-bottom:8px"><div class="tiny" style="font-weight:800;color:#41506a;margin-bottom:4px">' + g.t + '</div><div style="display:flex;flex-wrap:wrap;gap:8px">' +
    g.pages.map(pg => '<label class="pgbox' + (uPages.indexOf(pg) >= 0 ? ' on' : '') + '"><input type="checkbox" data-up="' + pg + '"' + (uPages.indexOf(pg) >= 0 ? ' checked' : '') + '> ' + esc(CFG.pages[pg]) + '</label>').join('') + '</div></div>').join('');

  const body = '<div class="hd"><div><h1>الأدوار والصلاحيات</h1><div class="desc">اختار الدور، وحدد الصفحات اللي يفتحها — أو ظبط مستخدم واحد لوحده</div></div><div class="grow"></div>' +
    '<a class="btn" href="#/users">' + svg('users', 14) + ' المستخدمون</a></div>' +

    '<div class="card" style="margin-bottom:12px"><div class="card-h">' + svg('lock', 15) + '<span>١) اختار الدور</span><div class="grow"></div><span class="tiny">الحفظ بيطبق على كل مستخدمي الدور</span></div>' +
    '<div class="card-b"><div style="display:flex;flex-wrap:wrap;gap:7px">' +
    roleKeys.map(r => '<a class="chip" href="#/perms?r=' + r + '" style="padding:7px 12px;font-size:12px;' + (r === curRole ? 'background:#2f4b75;color:#fff;border-color:#2f4b75' : '') + '">' + esc(CFG.roles[r].label) + '</a>').join('') +
    '</div></div></div>' +

    '<div class="split"><div>' +
      '<div class="card"><div class="card-h">' + svg('grid', 15) + '<span>٢) صفحات «' + esc(CFG.roles[curRole].label) + '»</span><div class="grow"></div>' +
      '<button class="btn sm" id="allOn">تحديد الكل</button><button class="btn sm" id="allOff">مسح الكل</button></div>' +
      '<div class="card-b" id="roleBoxes">' + boxes + '</div>' +
      '<div class="card-b" style="border-top:1px solid var(--line2);display:flex;gap:8px;align-items:center"><button class="btn pri" id="saveRole">حفظ صلاحيات الدور</button><span class="tiny" id="rst"></span></div></div>' +
    '</div><div>' +
      '<div class="card"><div class="card-h">' + svg('users', 15) + '<span>٣) استثناء لمستخدم واحد</span></div><div class="card-b">' +
      '<label class="f"><span>اختار المستخدم</span><select class="in" id="uPick"><option value="">— اختار —</option>' +
      userList.map(em => '<option value="' + esc(em) + '"' + (em === curUser ? ' selected' : '') + '>' + esc(users[em].name) + ' — ' + esc(roleLabel(users[em])) + '</option>').join('') + '</select></label>' +
      (u ? '<div class="note" style="margin-bottom:10px">دور المستخدم: <b>' + esc(roleLabel(u)) + '</b>. أي تعديل هنا بيخصه لوحده ومش بيأثر على باقي الدور.</div>' + userBoxes +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri sm" id="saveUser">حفظ للمستخدم</button><button class="btn sm" id="resetUser">رجوع لصلاحيات الدور</button></div>'
        : '<div class="tiny">اختار مستخدم عشان تظبط صفحاته لوحده.</div>') +
      '</div></div>' +
    '</div></div>';

  $('#app').innerHTML = layout('perms', body, { labName: settings.name });
  bindChrome();

  $$('#roleBoxes [data-pg]').forEach(c => c.onchange = () => c.closest('.pgbox').classList.toggle('on', c.checked));
  $('#allOn').onclick = () => $$('#roleBoxes [data-pg]').forEach(c => { c.checked = true; c.closest('.pgbox').classList.add('on'); });
  $('#allOff').onclick = () => $$('#roleBoxes [data-pg]').forEach(c => { c.checked = false; c.closest('.pgbox').classList.remove('on'); });
  $('#saveRole').onclick = async () => {
    const on = $$('#roleBoxes [data-pg]').filter(c => c.checked).map(c => c.getAttribute('data-pg'));
    if (on.indexOf('home') < 0) on.push('home');
    ROLEPERM[curRole] = on; await saveRolePerms();
    $('#rst').textContent = 'تم حفظ صلاحيات ' + CFG.roles[curRole].label;
  };
  $('#uPick').onchange = (e) => { location.hash = '#/perms?r=' + curRole + (e.target.value ? '&u=' + encodeURIComponent(e.target.value) : ''); };
  if (u) {
    $$('[data-up]').forEach(c => c.onchange = () => c.closest('.pgbox').classList.toggle('on', c.checked));
    $('#saveUser').onclick = async () => {
      const on = $$('[data-up]').filter(c => c.checked).map(c => c.getAttribute('data-up'));
      await saveUser(curUser, Object.assign({}, users[curUser], { pages: on }));
      $('#rst').textContent = 'تم حفظ صفحات ' + users[curUser].name;
    };
    $('#resetUser').onclick = async () => {
      await saveUser(curUser, Object.assign({}, users[curUser], { pages: [] })); route();
    };
  }
}

/* ------------------------------------------------------------------- router */
async function route() {
  document.body.classList.remove('sec-open');
  (window.__elkSweeps || []).forEach(function (id) { clearInterval(id); });
  window.__elkSweeps = [];
  const h = location.hash.replace(/^#/, '') || '/home';
  const [path, qs] = h.split('?');
  const params = new URLSearchParams(qs || '');
  if (path === '/login') { viewLogin(); return; }
  if (!Store.user && !(await Store.resume())) { location.hash = '#/login'; return; }
  const parts = path.split('/').filter(Boolean);
  if (!Object.keys(ROLEPERM).length && Store.user) await loadRolePerms();
  const pageKey = parts[0] === 'section' ? parts[1] : (parts[0] === 'perms' ? 'users' : (parts[0] === 'report' ? 'samples' : parts[0]));
  if (pageKey && !can(pageKey)) { viewBlocked(pageKey); return; }
  /* إدخال التقارير لأدوار المختبر فقط */
  if (parts[0] === 'report') {
    const rr = (Store.user && Store.user.role) || '';
    const labRoles = ['lab_tech', 'lab_supervisor', 'qc_manager', 'tech_manager', 'gm'];
    const hasSection = ['soil', 'asphalt', 'concrete', 'plate'].some(k => can(k));
    if (labRoles.indexOf(rr) < 0 && !hasSection) { viewBlocked('samples'); return; }
  }
  try {
    if (parts[0] === 'home') await viewHome();
    else if (parts[0] === 'users') await viewUsers();
    else if (parts[0] === 'perms') await viewPerms(params);
    else if (parts[0] === 'samples') {
      if (parts[1] === 'new') await viewSampleForm(null);
      else if (parts[1] === 'edit') await viewSampleForm(parts[2]);
      else if (parts[1] === 'view') await viewSampleCard(parts[2]);
      else await viewSamples(params);
    }
    else if (parts[0] === 'clients') await viewClients();
    else if (parts[0] === 'section') await viewSection(parts[1], params);
    else if (parts[0] === 'settings') await viewSettings();
    else if (parts[0] === 'workspace') await viewWorkspace();
    else if (parts[0] === 'workspaces') await viewWorkspaces();
    else if (parts[0] === 'report') await viewReport(decodeURIComponent(parts[1]), params);
    else await viewHome();
  } catch (e) {
    $('#app').innerHTML = layout('home', '<div class="card"><div class="card-b"><b>خطأ:</b> ' + esc(e.message) + '</div></div>');
    bindChrome();
  }
}

window.addEventListener('hashchange', route);
/* الإقلاع: لو راجع من صفحة جوجل (redirect) نكمّل الدخول، وبعدين نفتح الشاشة */
(async function boot() {
  cleanLegacyStorage();
  let authErr = null;
  if (AUTH && AUTH.configured) {
    try {
      const back = await AUTH.finishRedirect();
      if (back) { try { await Store.attachProfile(back.email, back.name); } catch (e) { authErr = e.message; try { AUTH.signOut(); } catch (x) {} } }
    } catch (e) {}
  }
  await Store.resume();
  if (Store.user && AUTH && AUTH.configured) { try { await Store.attachProfile(Store.user.email, Store.user.name); } catch (e) {} }
  if (authErr) sessionStorage.setItem('elk_login_err', authErr);
  route();
})();

/* إعادة رسم الصفحة الحالية عند تغيير اللغة */
window.ELK_ONLANG = function () { try { route(); } catch (e) {} };
