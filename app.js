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
      hide:['#elkBanner','header#elkBanner','.tb-btn','#langBtnSec','.lang-btn','#accentSelect','label[for="accentSelect"]','#sidebarNav','#elkMenuBtn','#elkNavBack'], defaultTab:'tabC136' },
    { key:'concrete', name:'قسم الخرسانة',  en:'Concrete',  color:'var(--concrete)', entry:'sections/concrete/c39.html',   tabs:15, tabList:['C39','C127','C136','C29','C143','ECP 203'],
      hide:['aside.cc-side','.mbar','.cc-navov','header.top','header.sticky','.cc-cover','#cc-splitbn','#cc-splitbar','nav.cc-bn'], defaultTab:null },
    { key:'plate',    name:'قسم التحميل',   en:'Plate Load',color:'var(--plate)',    entry:'sections/plate/ecp.html',      tabs:4,  tabList:['ECP','BS','ASTM','DIN'],
      hide:['header.top','footer','.crumbs','#langBtn'], defaultTab:null }
  ],
  materials: { soil:'تربة', asphalt:'أسفلت', concrete:'خرسانة', plate:'تحميل' },
  matLetter: { soil:'S', asphalt:'A', concrete:'C', plate:'P' },
  pages: {
    home:'لوحة التحكم', samples:'سجل العينات', clients:'العملاء والمشاريع', users:'المستخدمون والصلاحيات',
    settings:'الإعدادات والقوائم', soil:'قسم التربة', asphalt:'قسم الأسفلت', concrete:'قسم الخرسانة', plate:'قسم التحميل'
  },
  pageGroups: [
    { t:'الرئيسية', pages:['home'] },
    { t:'السجلات المشتركة', pages:['samples','clients'] },
    { t:'الأقسام', pages:['soil','asphalt','concrete','plate'] },
    { t:'الإدارة', pages:['users','settings'] }
  ],
  roles: {
    gm:             { label:'المدير العام',                 pages:['home','samples','clients','users','settings','soil','asphalt','concrete','plate'] },
    tech_manager:   { label:'المدير الفني',                 pages:['home','samples','clients','users','settings','soil','asphalt','concrete','plate'] },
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

/* ---- sample label (thermal): the size lives in the samples register on this origin ---- */
const LBL_DB_KEY = 'samples_system_v2';
function labelDb() { try { return JSON.parse(localStorage.getItem(LBL_DB_KEY) || 'null'); } catch (e) { return null; } }
function labelLab() {
  const db = labelDb();
  if (!db || !Array.isArray(db.labs) || !db.labs.length) return null;
  return db.labs.find(l => l.id === db.activeLabId) || db.labs[0];
}
function labelSize() { const l = labelLab(); return (l && l.labelSize === '80') ? '80' : '58'; }
function setLabelSize(v) {
  const db = labelDb(), l = labelLab();
  if (!l) return false;
  l.labelSize = v === '80' ? '80' : '58';
  try { localStorage.setItem(LBL_DB_KEY, JSON.stringify(db)); return true; } catch (e) { return false; }
}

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
    if (!prof) throw new Error('الإيميل ' + email + ' مش مسجّل في أي مختبر — اطلب من المدير الفني يضيف إيميلك الأول.');
    /* الحقول بالإنجليزي: lab / role / name / active — أي أسماء تانية مش بتتقرأ */
    if (!prof.lab) throw new Error('حسابك موجود بس ناقصه ربط المختبر — المدير الفني لازم يحدد المختبر (lab) والدور (role).');
    if (!prof.role) throw new Error('حسابك موجود بس ناقصه الدور (role) — المدير الفني لازم يحدده. الأدوار: ' + Object.keys(CFG.roles).join(' / '));
    if (!CFG.roles[prof.role]) throw new Error('الدور المسجّل لحسابك غير معروف: «' + prof.role + '». الأدوار المسموحة: ' + Object.keys(CFG.roles).join(' / '));
    if (prof.active === false) throw new Error('الحساب موقوف — كلّم المدير الفني');
    /* تثبيت رقم المستخدم (uid) على مستنده — القواعد بتسمح لصاحب المستند يكتب uid بس */
    try {
      var myUid = (AUTH && AUTH.uid) ? AUTH.uid() : '';
      if (myUid && prof.uid !== myUid) {
        await this.fsReq('lab_users/' + docId(email) + '?updateMask.fieldPaths=uid',
          { method: 'PATCH', body: { fields: { uid: { stringValue: myUid } } } });
        prof.uid = myUid;
      }
    } catch (e) { console.warn('[lab_users] تعذر تثبيت uid:', e && e.message); }
    this.user = { email: email, uid: prof.uid || '', name: prof.name || name || email, role: prof.role, lab: prof.lab, pages: allowedPages({ role: prof.role, pages: prof.pages || [] }) };
    this.lab = prof.lab;
    LS.set('session', this.user);
    return this.user;
  },
  async resume() {
    const s = LS.get('session', null);
    if (!s || !s.lab) return null;
    if (AUTH && AUTH.configured) {
      try { await AUTH.token(); } catch (e) { localStorage.removeItem('elk_u_session'); return null; }
    }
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
    const base = 'ST-' + CFG.matLetter[material] + '-' + yy + '-' + doy;
    const key = yy + '-' + doy + '-' + material;
    const path = 'labs/' + this.lab + '/counters/' + key;
    const cur = await this.get(path);
    const n = ((cur && cur.n) || 0) + 1;
    await this.put(path, { n: n, at: new Date().toISOString() });
    return n === 1 ? base : base + '-' + n;
  }
};

/* -------------------------------------------------------------------- seed */
function seedDemo() {
  if (LS.get('seeded', false)) return;
  const U = {
    'mohamed@elkasaby.com': { name:'محمد أحمد', role:'gm', lab:'jeddah', active:true },
    'tech@elkasaby.com':    { name:'م. سامي الحربي', role:'tech_manager', lab:'jeddah', active:true },
    'clerk@elkasaby.com':   { name:'أ. عبدالله العمري', role:'sample_clerk', lab:'jeddah', active:true },
    'techlab@elkasaby.com': { name:'أ. يوسف الأنصاري', role:'lab_tech', lab:'jeddah', active:true },
    'site@elkasaby.com':    { name:'أ. ماجد الغامدي', role:'site_tech', lab:'jeddah', active:true },
    'lab@elkasaby.com':     { name:'أ. يوسف الأنصاري', role:'lab_supervisor', lab:'jeddah', active:true },
    'qc@elkasaby.com':      { name:'م. ريم الزهراني', role:'qc_manager', lab:'jeddah', active:true },
    'riyadh@elkasaby.com':  { name:'م. فهد القحطاني', role:'gm', lab:'riyadh', active:true }
  };
  LS.set('users', U);
  const db = {};
  const L = 'labs/jeddah/';
  const clients = [
    { _id:'cl1', name:'شركة البناء الحديث للمقاولات', contact:'م. طارق الشريف', phone:'012 234 5678' },
    { _id:'cl2', name:'مؤسسة جبال السروات', contact:'م. علي الزهراني', phone:'055 123 4567' },
    { _id:'cl3', name:'شركة الطرق المتحدة', contact:'م. حسن الدوسري', phone:'056 998 1122' },
    { _id:'cl4', name:'أمانة الطائف', contact:'م. سعد العتيبي', phone:'012 745 3300' }
  ];
  clients.forEach(c => db[L + 'clients/' + c._id] = c);
  const projects = [
    { _id:'pr1', clientId:'cl1', name:'أبراج الواجهة — المرحلة 2', owner:'شركة الواجهة العقارية', consultant:'مكتب البناء الاستشاري', contractor:'البناء الحديث', site:'جدة — طريق الملك', start:'2026-09-01', months:'18', tests:{ concrete:['C39','C127','C136'], soil:['D6913','D4318'], asphalt:[], plate:[] } },
    { _id:'pr2', clientId:'cl2', name:'توسعة طريق الهدا — قطاع 3', owner:'وزارة النقل', consultant:'دار الهندسة', contractor:'جبال السروات', site:'الطائف — الهدا', start:'2026-07-15', months:'10', tests:{ soil:['D6913','D4318','D1883'], asphalt:['D6927','C136'], concrete:['C39'], plate:['ECP'] } },
    { _id:'pr3', clientId:'cl3', name:'طريق الملك فهد — طبقة سطحية', owner:'أمانة جدة', consultant:'مكتب الطرق', contractor:'الطرق المتحدة', site:'جدة — الملك فهد', start:'2026-10-01', months:'6', tests:{ asphalt:['D6927','C136','D2726'], soil:[], concrete:[], plate:[] } },
    { _id:'pr4', clientId:'cl4', name:'طريق الردف — 1', owner:'أمانة الطائف', consultant:'إدارة المشاريع', contractor:'مؤسسة الردف', site:'الطائف', start:'2026-11-10', months:'8', tests:{ plate:['DIN'], asphalt:['D6927'], soil:['D6913'], concrete:[] } }
  ];
  projects.forEach(p => db[L + 'projects/' + p._id] = p);
  const samples = [
    { _id:'s1', code:'ST-C-26-337', material:'concrete', clientId:'cl1', projectId:'pr1', tests:['C39','C127'], status:'testing', createdAt:'2026-12-21', by:'أ. عبدالله العمري' },
    { _id:'s2', code:'ST-S-26-341', material:'soil', clientId:'cl2', projectId:'pr2', tests:['D6913','D4318'], status:'received', createdAt:'2026-12-21', by:'أ. عبدالله العمري' },
    { _id:'s3', code:'ST-A-26-335', material:'asphalt', clientId:'cl3', projectId:'pr3', tests:['D6927','C136'], status:'done', createdAt:'2026-12-20', by:'م. سامي الحربي' },
    { _id:'s4', code:'ST-P-26-329', material:'plate', clientId:'cl4', projectId:'pr4', tests:['DIN'], status:'reported', createdAt:'2026-12-19', by:'م. سامي الحربي' },
    { _id:'s5', code:'ST-C-26-338', material:'concrete', clientId:'cl1', projectId:'pr1', tests:['C39'], status:'received', createdAt:'2026-12-21', by:'أ. عبدالله العمري' }
  ];
  samples.forEach(s => db[L + 'samples/' + s._id] = s);
  const refs = {
    technicians:['أ. عبدالله العمري','أ. ماجد الغامدي','أ. يوسف الأنصاري'],
    engineers:['م. سامي الحربي','م. أحمد الشهري','م. ريم الزهراني'],
    consultants:['مكتب البناء الاستشاري','دار الهندسة','مكتب الطرق','إدارة المشاريع'],
    owners:['شركة الواجهة العقارية','وزارة النقل','أمانة جدة','أمانة الطائف'],
    contractors:['شركة البناء الحديث للمقاولات','مؤسسة جبال السروات','شركة الطرق المتحدة','مؤسسة الردف'],
    backfill:['رمل','بحص','تربة طبيعية','ردم مختار'],
    plateDia:['300 مم','450 مم','600 مم','760 مم'],
    titles:['فني مختبر','فني موقع','مشرف مختبر','مسؤول استلام وتسجيل العينات','مدير جودة','مدير فني','مدير عام']
  };
  Object.keys(refs).forEach(k => db['labs/jeddah/refs/' + k] = { items: refs[k] });
  projects.forEach(p => {
    db[L + 'projects/' + p._id].header = {
      owner: p.owner, consultant: p.consultant, contractor: p.contractor, site: p.site,
      material: 'Sub Base', testLocation: 'أسفل منسوب التأسيس',
      technician: 'أ. عبدالله العمري', preparer: 'م. سامي الحربي',
      longitude: '40.4183', latitude: '21.2703', temperature: '29', humidity: '45', elevation: '12'
    };
  });
  db['labs/jeddah/settings/main'] = { name:'معمل جدة الرئيسي', city:'جدة', codePrefix:'ST' };
  db['labs/riyadh/settings/main'] = { name:'فرع الرياض', city:'الرياض', codePrefix:'ST' };
  db['labs/riyadh/samples/r1'] = { code:'ST-C-26-101', material:'concrete', clientId:'', projectId:'', tests:['C39'], status:'received', createdAt:'2026-12-15', by:'م. فهد القحطاني' };
  LS.set('db', db);
  LS.set('seeded', true);
}


/* ===== مصدر بيانات العينات: نظام إدارة العينات (قراءة فقط) ===== */
const SRC_KEY = 'samples_system_v2';
/* لو قاعدة نظام العينات لسه ما اتفتحتش في المتصفح، نفتحها مرة في إطار مخفي
   عشان تبذر بياناتها الافتراضية، وبعدها نعيد رسم الشاشة. */
function ensureSourceDB(cb) {
  if (localStorage.getItem(SRC_KEY)) { if (cb) cb(); return; }
  const f = document.createElement('iframe');
  f.style.cssText = 'position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none';
  f.src = 'samples/index.html';
  let done = false;
  f.onload = () => setTimeout(() => {
    if (done) return; done = true;
    try { if (f.contentWindow && f.contentWindow.saveDB) f.contentWindow.saveDB(); } catch (e) {}
    try { f.remove(); } catch (e) {}
    if (cb) cb();
  }, 1500);
  document.body.appendChild(f);
  setTimeout(() => { if (!done) { done = true; try { f.remove(); } catch (e) {} if (cb) cb(); } }, 6000);
}

/* بيانات تجريبية لنظام العينات — تتحقن مرة واحدة بس لو القاعدة فاضية */
function seedSourceDemo() {
  if (localStorage.getItem('elk_src_demo_seeded')) return;
  let db = null;
  try { db = JSON.parse(localStorage.getItem(SRC_KEY) || 'null'); } catch (e) { db = null; }
  if (!db || !Array.isArray(db.labs) || !db.labs.length) return;
  if ((db.samples || []).length) { localStorage.setItem('elk_src_demo_seeded', '1'); return; }
  const lab = db.labs[0];
  lab.nameAr = (lab.nameAr && lab.nameAr !== 'مختبر بدون اسم') ? lab.nameAr : 'معمل جدة الرئيسي';
  lab.nameEn = 'Elkasaby Lab';
  lab.prefix = lab.prefix || 'ST';
  lab.clients = lab.clients || [];
  if (!lab.clients.length) {
    lab.clients.push({ id:'cl1', name:'شركة الواجهة العقارية', contact:'م. خالد العمري', phone:'0551234567' });
    lab.clients.push({ id:'cl2', name:'وزارة النقل', contact:'م. فهد القحطاني', phone:'0559876543' });
    lab.clients.push({ id:'cl3', name:'أمانة جدة', contact:'م. سارة الزهراني', phone:'0553344556' });
    lab.clients.push({ id:'cl4', name:'أمانة الطائف', contact:'م. تركي الشهري', phone:'0557788990' });
  }
  const today = new Date().toISOString().slice(0, 10);
  const mk = (mat, letter, seq, proj, client, tests, status) => ({
    id: 'sd' + seq, no: 'ST-' + letter + '-26-' + seq, code: 'ST-' + letter + '-26-' + seq, labId: lab.id, mat: mat, date: today,
    cast: today, time: '09:30', project: proj, client: client, tests: tests,
    site: 'جدة', sampler: 'أ. عبدالله العمري', desc: 'عينة تجريبية', qty: '3', remarks: '',
    custom: {}, spec: {}, photos: [], status: status
  });
  db.samples = [
    mk('C','C',337,'أبراج الواجهة — المرحلة 2','شركة الواجهة العقارية',['C39','C127'],'lab'),
    mk('S','S',341,'توسعة طريق الهدا — قطاع 3','وزارة النقل',['D6913','D4318'],'site'),
    mk('A','A',335,'طريق الملك فهد — طبقة سطحية','أمانة جدة',['D6927','C136'],'done'),
    mk('P','P',329,'طريق الردف — 1','أمانة الطائف',['DIN'],'done'),
    mk('C','C',338,'أبراج الواجهة — المرحلة 2','شركة الواجهة العقارية',['C39'],'site'),
    mk('S','S',342,'توسعة طريق الهدا — قطاع 3','وزارة النقل',['D1883','D1557'],'done')
  ];
  localStorage.setItem(SRC_KEY, JSON.stringify(db));
  localStorage.setItem('elk_src_demo_seeded', '1');
}

function readSamplesDB() {
  try {
    const raw = localStorage.getItem(SRC_KEY);
    if (!raw) return { samples: [], lab: null, clients: [] };
    const db = JSON.parse(raw);
    const lab = (db.labs || []).find(l => l.id === db.activeLabId) || (db.labs || [])[0] || null;
    return { samples: db.samples || [], lab: lab, clients: (lab && lab.clients) || [], db: db };
  } catch (e) { return { samples: [], lab: null, clients: [] }; }
}
const MAT2SEC = { C: 'concrete', S: 'soil', A: 'asphalt', P: 'plate' };
function sampleSection(sm) { return MAT2SEC[sm.mat] || 'concrete'; }
function sampleTestLabels(sm, lab) {
  const dict = {};
  const T = (lab && lab.tests) || {};
  ['C', 'S', 'A'].forEach(k => (T[k] || []).forEach(t => dict[t.id] = t.ar || t.en || t.id));
  return (sm.tests || []).map(t => dict[t] || t);
}
function sampleKey(sm) { return sm.code || ('#' + (sm.id || '')); }
function arPlural(n, one, two, few, many) {
  const k = Math.abs(n) % 100, k1 = k % 10;
  if (n === 1) return one;
  if (n === 2) return two;
  if (k1 >= 3 && k1 <= 10 && !(k >= 11 && k <= 99)) return few;
  return many;
}
function dmy(iso) { const v = (iso || '').slice(0, 10); const m = v.match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? (m[3] + '/' + m[2] + '/' + m[1]) : v; }
function sampleDate(sm) { return (sm.date || '').slice(0, 10); }
function sampleStatus(sm) {
  const st = sm.status || 'site';
  return st === 'site' ? 'received' : (st === 'lab' || st === 'testing' ? 'testing' : (st === 'done' ? 'done' : 'reported'));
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
      can('settings') ? { k:'settings', t:'الإعدادات والقوائم', i:'grid', h:'#/settings' } : null
    ].filter(Boolean) }
  ];
  const side = nav.map(g => '<div class="sb-group">' + g.g + '</div>' + g.items.map(it =>
    '<a class="sb-item ' + (active === it.k ? 'on' : '') + '" href="' + it.h + '"><span class="ic">' + svg(it.i, 16) + '</span><span>' + it.t + '</span></a>').join('')).join('') +
    '<div class="sb-foot">' + esc(roleLabel(u)) + '<br>بيانات مختبرك لوحده</div>';

  return '<div class="topbar"><div class="mbar"><button class="tbtn" id="navBtn">' + svg('menu', 18) + '</button></div>' +
    '<div class="brand"><div class="logo">' + LOGO + '</div><div><div class="ttl">' + CFG.labName + ' — النظام الموحد</div><div class="sub">Elkasaby Unified Lab System</div></div></div>' +
    '<div class="grow"></div><div class="tools">' +
    '<button class="tbtn" id="langBtn"><span class="lbl">English / عربي</span><span class="lbl-s">EN</span></button>' +
    '<div class="userchip"><span class="av">' + esc((u.name || 'م').trim().charAt(0)) + '</span><span>' + esc(u.name || '') + ' · ' + esc(roleLabel(u)) + '</span></div>' +
    '<button class="tbtn" id="outBtn">خروج</button></div></div>' +
    '<div class="layout"><div class="navveil" id="navVeil"></div><aside class="sidebar" id="side">' + side + '</aside><main class="main">' + body + '</main></div>';
}

function bindChrome() {
  const nb = $('#navBtn'), sb = $('#side'), nv = $('#navVeil');
  if (nb) nb.onclick = () => { sb.classList.toggle('open'); nv.classList.toggle('on'); };
  if (nv) nv.onclick = () => { sb.classList.remove('open'); nv.classList.remove('on'); };
  const ob = $('#outBtn'); if (ob) ob.onclick = () => Store.signOut();
  const lb = $('#langBtn');
  if (lb) {
    const cur = (window.ELK_LANG ? ELK_LANG.get() : 'ar');
    lb.innerHTML = '<span class="lbl">' + (cur === 'en' ? 'Arabic' : 'English / عربي') + '</span><span class="lbl-s">' + (cur === 'en' ? 'AR' : 'EN') + '</span>';
    lb.title = cur === 'en' ? 'Switch to Arabic' : 'Switch to English';
    lb.onclick = () => { if (window.ELK_LANG) ELK_LANG.toggle(); };
  }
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
  return { samples, clients, projects, reports, refs, settings: settings || { name: Store.lab } };
}

async function viewHome() {
  const { settings } = await loadAll();
  const src = readSamplesDB();
  const samples = src.samples;
  const today = todayISO();
  const todayN = samples.filter(s => sampleDate(s) === today).length;
  const monthN = samples.filter(s => sampleDate(s).slice(0, 7) === today.slice(0, 7)).length;
  const clientsN = src.clients.length;
  const projectsN = Array.from(new Set(samples.map(s => (s.project || '').trim()).filter(Boolean))).length;

  const cards = CFG.sections.map(sec => {
    const list = samples.filter(s => sampleSection(s) === sec.key);
    const last = list.slice().sort((a, b) => (sampleDate(b) || '').localeCompare(sampleDate(a) || ''))[0];
    return '<div class="sect"><div class="bar" style="background:' + sec.color + '"></div>' +
      '<div class="sb"><div class="ico" style="background:' + sec.color + '">' + svg('flask', 19) + '</div><div><div class="nm">' + sec.name + '</div><div class="sub">' + sec.en + ' · ' + sec.tabs + ' تبويب</div></div><div style="flex:1"></div>' +
      '<div style="text-align:left"><div class="tiny">آخر عينة</div><div class="code">' + (last ? esc(last.code || '—') : '—') + '</div></div></div>' +
      '<div class="body"><div class="chips">' + (sec.tabList || []).map(t => '<span class="chip mono">' + t + '</span>').join('') + '</div>' +
      '<div class="meta"><span>عينات: <b>' + list.length + '</b></span><span>تحت التنفيذ: <b>' + list.filter(s => ['site','lab','testing'].indexOf(s.status) >= 0).length + '</b></span></div>' +
      '<div class="go"><a class="btn pri" href="#/section/' + sec.key + '">دخول القسم</a><a class="btn" href="#/samples">سجل العينات</a></div></div></div>';
  }).join('');

  const recent = samples.slice().sort((a, b) => (sampleDate(b) || '').localeCompare(sampleDate(a) || '')).slice(0, 6);
  const rows = recent.map(s => {
    const sec = CFG.sections.find(x => x.key === sampleSection(s)) || {};
    return '<tr><td class="full" data-l="الكود"><span class="code">' + (s.code ? esc(s.code) : '<span class="mut" style="font-weight:600">بدون كود</span>') + '</span></td>' +
      '<td data-l="المادة"><span class="mat"><i style="background:' + sec.color + '"></i>' + esc(CFG.materials[sampleSection(s)]) + '</span></td>' +
      '<td data-l="العميل">' + esc(s.client || '—') + '</td><td class="mut" data-l="المشروع">' + esc(s.project || '—') + '</td>' +
      '<td class="tiny" data-l="الاختبارات">' + esc(sampleTestLabels(s, src.lab).join(' · ')) + '</td><td class="num" data-l="التاريخ">' + esc(dmy(sampleDate(s))) + '</td>' +
      '<td data-l="الحالة">' + badge(sampleStatus(s)) + '</td><td data-l="QR">' + (s.code ? '<div class="qr" data-qr="' + esc(s.code) + '"></div>' : '<span class="tiny">—</span>') + '</td>' +
      '<td style="white-space:nowrap"><a class="btn sm" href="#/section/' + sampleSection(s) + '?sample=' + encodeURIComponent(sampleKey(s)) + '">فتح في القسم</a> <a class="btn sm" href="#/report/' + encodeURIComponent(sampleKey(s)) + '">إدخال التقرير</a></td></tr>';
  }).join('');

  const body = '<div class="stats">' +
      stat('list', todayN, 'عينات اليوم') + stat('chart', monthN, 'عينات الشهر') +
      stat('users', clientsN, 'عملاء مسجلين') + stat('flask', projectsN, 'مشاريع جارية') +
    '</div>' + '<div class="sects">' + cards + '</div>' +
    '<div class="card"><div class="card-h">' + svg('list', 16) + '<span>أحدث العينات المسجلة</span><div class="grow"></div><a class="btn sm" href="#/samples">السجل الكامل</a></div>' +
    '<table class="tbl resp"><thead><tr><th>الكود</th><th>المادة</th><th>العميل</th><th>المشروع</th><th>الاختبارات</th><th>التاريخ</th><th>الحالة</th><th>QR</th><th>خيارات</th></tr></thead><tbody>' +
    (rows || '<tr><td colspan="9" class="empty">مفيش عينات مسجلة — سجّل من «سجل العينات»</td></tr>') + '</tbody></table></div>';

  $('#app').innerHTML = layout('home', body, { labName: settings.name });
  bindChrome(); paintQRs();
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

/* --------------------------------------- سجل العينات (نظام إدارة العينات) */
async function viewSamples(params) {
  const { settings } = await loadAll();
  const body = '<div class="hd"><div><h1>سجل العينات</h1><div class="desc">تسجيل الميدان والصور والاستلام والتسليم والأكواد و QR — ومن هنا تفتح العينة في قسمها</div></div></div>' +
    '<div class="frame-wrap">' +
    '<div class="sbar"><span class="tiny">افتح عينة في قسمها:</span>' +
      '<select class="in" id="pickS" style="max-width:230px"><option value="">— اختر عينة —</option></select>' +
      '<select class="in" id="pickM" style="max-width:150px">' + CFG.sections.map(x => '<option value="' + x.key + '">' + x.name.replace('قسم ', '') + '</option>').join('') + '</select>' +
      '<button class="btn sm pri" id="goSec">فتح في القسم</button>' +
      '<button class="btn sm" id="goRep">إدخال التقرير</button>' +
      '<div class="grow"></div><a class="btn sm" href="samples/index.html" target="_blank">فتح السجل في نافذة مستقلة</a></div>' +
    '<div class="tabrow" id="tabRow"></div>' +
    '<div class="frame"><iframe id="fr" src="samples/index.html" title="سجل العينات"></iframe></div></div>';
  $('#app').innerHTML = layout('samples', body, { labName: settings.name });
  bindChrome();
  const fr = $('#fr');
  fr.onload = () => {
    let doc; try { doc = fr.contentDocument; } catch (e) { return; }
    if (!doc || !doc.head) return;
    if (!doc.getElementById('elk-unified-style')) {
      const st = doc.createElement('style'); st.id = 'elk-unified-style';
      st.textContent = '.hdr{display:none !important}aside#side{display:none !important}.shell{display:block !important}main{padding:0 !important}' +
        '.burger,#burger,.mbar{display:none !important}';
      doc.head.appendChild(st);
    }
    const items = Array.from(doc.querySelectorAll('.nav-item'));
    const row = $('#tabRow');
    if (row) {
      row.innerHTML = CFG.recNav.filter(n => items[n.n]).map(n =>
        '<button class="tabchip' + (items[n.n].classList.contains('on') ? ' on' : '') + '" data-n="' + n.n + '">' + esc(n.t) + '</button>').join('');
      $$('.tabchip', row).forEach(b => b.onclick = () => {
        const it = items[+b.getAttribute('data-n')]; if (it) it.click();
        setTimeout(() => { $$('.tabchip', row).forEach(x => x.classList.remove('on')); b.classList.add('on'); refreshPick(); }, 250);
      });
    }
    refreshPick();
  };
  function refreshPick() {
    const sel = $('#pickS'); if (!sel) return;
    const src = readSamplesDB();
    const list = src.samples.slice().reverse().slice(0, 80);
    sel.innerHTML = '<option value="">— اختر عينة (' + src.samples.length + ') —</option>' +
      list.map(x => '<option value="' + esc(sampleKey(x)) + '" data-m="' + sampleSection(x) + '">' + esc((x.code || 'بدون كود') + ' · ' + (x.desc || x.project || '')) + '</option>').join('');
    sel.onchange = () => {
      const o = sel.options[sel.selectedIndex];
      if (o && o.getAttribute('data-m')) $('#pickM').value = o.getAttribute('data-m');
    };
  }
  const go = (toReport) => {
    const code = $('#pickS').value; if (!code) return;
    const mat = $('#pickM').value;
    location.hash = toReport ? '#/report/' + encodeURIComponent(code) + '?m=' + mat : '#/section/' + mat + '?sample=' + encodeURIComponent(code);
  };
  setTimeout(refreshPick, 1200);
  $('#goSec').onclick = () => go(false);
  $('#goRep').onclick = () => go(true);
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
  const { samples, clients, projects, settings } = await loadAll();
  const code = params.get('sample');
  const s = code ? samples.find(x => x.code === code) : null;
  const cl = s ? (clients.find(c => c._id === s.clientId) || {}) : {};
  const pr = s ? (projects.find(p => p._id === s.projectId) || {}) : {};
  const sbar = s ? '<div class="sbar"><span class="code">' + esc(s.code) + '</span><span class="mat"><i style="background:' + sec.color + '"></i>' + esc(CFG.materials[s.material]) + '</span>' +
      '<span class="tiny">' + esc(cl.name || '—') + ' · ' + esc(pr.name || '—') + ' · ' + esc((s.tests || []).join(' · ')) + '</span><div class="grow"></div>' +
      '<button class="btn sm" id="copyS">نسخ بيانات العينة</button><a class="btn sm" href="#/report/' + encodeURIComponent(code) + '">إدخال التقرير</a><a class="btn sm" href="#/samples">السجل</a></div>' : '';
  const isEn = !!(window.ELK_LANG && ELK_LANG.get() === 'en');
  const secN = samples.filter(x => sampleSection(x) === sec.key).length;
  const coverSec = '<div class="seccover" style="--c:' + sec.color + '">' +
    '<div class="sc-ico">' + svg('flask', 22) + '</div>' +
    '<div class="sc-main"><div class="sc-k">' + (isEn ? 'Section' : 'القسم') + '</div>' +
      '<div class="sc-t">' + esc(isEn ? sec.en + ' Section' : sec.name) + '</div>' +
      '<div class="sc-e">' + esc(isEn ? ('Tests \u00b7 ' + sec.tabs) : sec.en + ' Section') + '</div>' +
      '<div class="sc-s">' + (isEn ? 'Each tab is a full test with its own calculations and report' : sec.tabs + ' تبويب — كل تبويب اختبار كامل بحساباته وتقريره') + '</div></div>' +
    '<div class="sc-side"><div class="sc-n">' + secN + '</div><div class="sc-l">' + (isEn ? 'section samples' : 'عينات القسم') + '</div></div>' +
  '</div>';
  const body = coverSec +
    '<div class="sc-actions">' + (s ? '<span class="tiny">' + esc(isEn ? 'Opened on sample' : 'مفتوح على عينة') + '</span>' : '') + '<div class="grow"></div>' +
    '<a class="btn" href="#/samples?m=' + sec.key + '">' + (isEn ? 'Section samples log' : 'سجل عينات القسم') + '</a></div>' +
    '<div class="frame-wrap">' + sbar +
    '<div class="tabrow" id="tabRow"></div>' +
    '<div class="frame"><iframe id="fr" src="' + sec.entry + '" title="' + esc(sec.name) + '"></iframe></div></div>';
  $('#app').innerHTML = layout('section:' + sec.key, body, { labName: settings.name });
  bindChrome();
  if (s) $('#copyS').onclick = () => {
    navigator.clipboard.writeText([s.code, CFG.materials[s.material], cl.name, pr.name, (s.tests || []).join(' ')].filter(Boolean).join(' | '))
      .then(() => { $('#copyS').textContent = 'تم النسخ'; });
  };
  const fr = $('#fr');
  const runIntegrate = () => { try { integrate(sec, fr, code); } catch (e) {} };
  fr.onload = runIntegrate;
  /* لو الإطار خلص تحميل قبل ما نربط onload (كاش)، ندمجه فورًا */
  [200, 700, 1600, 3000].forEach(ms => setTimeout(() => {
    const row = $('#tabRow');
    if (row && !row.children.length) runIntegrate();
  }, ms));
}

/* تمرير بيانات العينة لحقول التبويب (بيسيب أي حقل مليان زي ما هو) */
function prefillSample(doc, code) {
  if (!code) return;
  const src = readSamplesDB();
  const sm = src.samples.find(x => (x.code || '') === code || ('#' + (x.id || '')) === code);
  if (!sm) return;
  const labelOf = (el) => { const p = el.closest('label') || el.parentElement; return (p && p.innerText || '').replace(/\s+/g, ' ').slice(0, 80); };
  const sig = (el) => ((el.placeholder || '') + ' ' + (el.id || '') + ' ' + (el.name || '') + ' ' + labelOf(el)).toLowerCase();
  const inputs = Array.from(doc.querySelectorAll('input[type=text],input:not([type]),textarea,select'));
  const map = [
    { k: ['المشروع', 'project'], v: sm.project },
    { k: ['العميل', 'client'], v: sm.client },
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
function sizeFrame() {
  const w = document.querySelector('.frame');
  const f = document.querySelector('#fr');
  if (!w || !f) return;
  if (window.innerWidth > 900) { w.style.height = ''; w.style.minHeight = ''; f.style.height = ''; return; }
  const top = Math.round(w.getBoundingClientRect().top + window.pageYOffset);
  const h = Math.max(440, Math.round(window.innerHeight - top - 10));
  w.style.height = h + 'px'; w.style.minHeight = '0';
  f.style.height = h + 'px'; f.style.width = '100%';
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
  setTimeout(function () { killLegacy(doc); }, 900);
  const tabs = [];
  const side = doc.querySelector('#sidebarNav');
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
  const cur = (fr.getAttribute('src') || '').split('/').pop();
  const row = $('#tabRow');
  if (row) {
    row.innerHTML = tabs.slice(0, 30).map((t, i) =>
      '<button class="tabchip' + ((t.kind === 'page' && t.href === cur) ? ' on' : '') + '" data-i="' + i + '">' + esc(cleanLabel(trChip(t.label, sec.key))) + '</button>').join('');
    $$('.tabchip', row).forEach(b => b.onclick = () => {
      const t = tabs[+b.getAttribute('data-i')];
      $$('.tabchip', row).forEach(x => x.classList.remove('on')); b.classList.add('on');
      if (t.kind === 'btn') { const el = doc.getElementById(t.id); if (el) el.click(); }
      else { fr.setAttribute('src', 'sections/' + sec.key + '/' + t.href); }
      if (window.ELK_LANG && ELK_LANG.get() === 'en') {
        [120, 400, 900, 1600, 2600].forEach(ms => setTimeout(function () {
          try {
            const d2 = fr.contentDocument;
            if (d2 && d2.body) { ELK_LANG.apply(d2.body, ELK_LANG.map[sec.key]); killLegacy(d2); sizeFrame(); }
          } catch (e) {}
        }, ms));
      }
    });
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
        const rw = document.querySelector('#tabRow');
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
  const { refs, clients, settings } = await loadAll();
  const cards = Object.keys(CFG.refLists).map(k => {
    const items = refs[k] || [];
    return '<div class="card"><div class="card-h">' + svg('grid', 15) + '<span>' + CFG.refLists[k] + '</span><div class="grow"></div><span class="tiny">' + items.length + '</span></div>' +
      '<div class="card-b"><div class="chips" style="margin-bottom:8px">' +
      (items.length ? items.map((it, i) => '<span class="chip" style="display:inline-flex;gap:6px;align-items:center">' + esc(it) +
        '<button class="delx" data-k="' + k + '" data-i="' + i + '" style="border:0;background:transparent;color:#9c3b33;cursor:pointer;font-weight:800;font-size:12px">×</button></span>').join('')
        : '<span class="tiny">مفيش عناصر — ضيف من تحت</span>') +
      '</div><div style="display:flex;gap:6px"><input class="in" id="in-' + k + '" placeholder="إضافة عنصر..."><button class="btn sm pri" data-add="' + k + '">إضافة</button></div></div></div>';
  }).join('');

  const lblSize = labelSize();
  const labelCard = '<div class="card" style="margin-top:12px"><div class="card-h">' + svg('grid', 15) + '<span>لابل العينة (طباعة حرارية)</span><div class="grow"></div><span class="tiny">افتراضي 58 مم</span></div>' +
    '<div class="card-b"><div class="tiny" style="margin-bottom:8px;line-height:1.7">لابل أعمى يُلزق على العينة: رقم العينة والباركود والاختبارات المطلوبة والوصف/العدد وتاريخ الاستلام فقط — بدون اسم العميل أو المشروع أو الموقع، والفني يعمل على العينة من غير ما يعرف مصدرها. يطبع من «سجل العينات» عند التسجيل أو الاستلام، ومن زر «طباعة اللابل» جنب كل عينة.</div>' +
    '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
    '<label class="tiny">مقاس اللابل</label>' +
    '<select class="in" id="lblSize" style="max-width:150px;direction:ltr"><option value="58"' + (lblSize !== '80' ? ' selected' : '') + '>58 mm</option><option value="80"' + (lblSize === '80' ? ' selected' : '') + '>80 mm</option></select>' +
    '<button class="btn sm pri" id="lblSave">حفظ المقاس</button>' +
    '<a class="btn sm" href="samples/index.html#/settings" target="_blank">لابل تجريبي من سجل العينات</a>' +
    '</div><div class="tiny" id="lblMsg" style="margin-top:6px"></div></div></div>';

  const body = '<div class="hd"><div><h1>الإعدادات والقوائم المرجعية</h1><div class="desc">القوائم اللي الحقول بتختار منها في كل التقارير — تضيف وتعدل براحتك</div></div></div>' +
    '<div class="sgrid">' + cards + '</div>' +
    '<div class="card" style="margin-top:12px"><div class="card-h">' + svg('users', 15) + '<span>العملاء</span><div class="grow"></div><a class="btn sm" href="#/clients">إدارة العملاء والمشاريع</a></div>' +
    '<div class="card-b tiny">العملاء والمشاريع بتتدار من صفحة «العملاء والمشاريع» عشان كل مشروع يبقى له بياناته واختباراته.</div></div>' +
    labelCard;

  $('#app').innerHTML = layout('settings', body, { labName: settings.name });
  bindChrome();
  $$('[data-add]').forEach(b => b.onclick = async () => {
    const k = b.getAttribute('data-add');
    const v = $('#in-' + k).value.trim(); if (!v) return;
    const items = (refs[k] || []).slice(); items.push(v);
    await Store.put('labs/' + Store.lab + '/refs/' + k, { items }); route();
  });
  const lblBtn = $('#lblSave');
  if (lblBtn) lblBtn.onclick = () => {
    const ok = setLabelSize($('#lblSize').value);
    $('#lblMsg').textContent = ok
      ? 'اتحفظ المقاس، واللابل هيطبع عليه من سجل العينات.'
      : 'سجل العينات لسه مفتوحش على الجهاز ده — افتح «سجل العينات» مرة وسجّل مختبرك، وبعدها المقاس يتحفظ.';
  };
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
async function viewPlateReport(s, pr, cl, refs, settings, saved, code, test) {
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
  const pHead = '<div class="print-only printhd"><div class="ph-row"><div class="ph-lab">' + esc(settings.name || CFG.labName) + '</div><div class="ph-meta">' + esc(todayISO()) + '</div></div><div class="ph-title">اختبار التحميل — ' + esc(test) + '</div><div class="ph-sub">' + esc(cl.name || '') + ' · ' + esc(pr.name || '') + ' · عينة ' + esc(code) + '</div></div>';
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
      header: collectHeader(), plate: { plateDia: $('[data-h="__dia"]') ? $('[data-h="__dia"]').value : '', bearingCapacity: $('#bc').value, backfill: $('[data-h="__bf"]') ? $('[data-h="__bf"]').value : '', stages: collectStages() },
      updatedAt: new Date().toISOString(), by: Store.user.name };
    await Store.put('labs/' + Store.lab + '/reports/' + repId, rec);
    if (toProject && s.projectId) await Store.put('labs/' + Store.lab + '/projects/' + s.projectId, { header: collectHeader() });
    $('#st').textContent = toProject ? 'تم الحفظ في التقرير وبيانات المشروع' : 'تم حفظ التقرير';
  };
  $('#saveRep').onclick = () => save(false);
  $('#saveProj').onclick = () => save(true);
}

async function viewReport(code, params) {
  const { samples, clients, projects, refs, reports, settings } = await loadAll();
  let s = samples.find(x => x.code === code);
  /* نظام إدارة العينات هو المصدر: لو العينة مش في مجموعة البوابة نقراها من سجله */
  let srcRec = {};
  if (!s) {
    const src = readSamplesDB();
    srcRec = (src.samples || []).find(x => (x.code || '') === code) || {};
    if (srcRec.code) s = { code: srcRec.code, material: MAT2SEC[srcRec.mat] || 'concrete', tests: srcRec.tests || [], projectId: '', clientId: '', createdAt: srcRec.date, _src: true };
  }
  if (!s) { $('#app').innerHTML = layout('samples', '<div class="card"><div class="card-b">العينة مش موجودة في سجل العينات</div></div>', { labName: settings.name }); bindChrome(); return; }
  let pr = projects.find(p => p._id === s.projectId) || {};
  if (!pr.name && srcRec.project) pr = Object.assign({}, pr, { name: srcRec.project });
  let cl = clients.find(c => c._id === s.clientId) || {};
  if (!cl.name && srcRec.client) cl = Object.assign({}, cl, { name: srcRec.client });
  if (!(s.tests || []).length && !params.get('test')) {
    const body0 = '<div class="hd"><div><h1>إدخال التقرير</h1><div class="desc">' + esc(cl.name || '') + ' · ' + esc(pr.name || '') + ' · ' + esc(s.code) + '</div></div><div class="grow"></div>' +
      '<a class="btn" href="#/samples">سجل العينات</a></div>' +
      '<div class="card"><div class="card-b" style="text-align:center;padding:26px"><div style="font-weight:800;font-size:16px;margin-bottom:6px">العينة دي ما فيهاش اختبارات مسجلة</div>' +
      '<div class="tiny" style="margin-bottom:14px">اختار الاختبارات من نظام إدارة العينات أولاً، وبعدين تقدر تدخل تقرير كل اختبار من هنا</div>' +
      '<a class="btn pri" href="#/samples">فتح سجل العينات</a></div></div>';
    $('#app').innerHTML = layout('samples', body0, { labName: settings.name }); bindChrome(); return;
  }
  const test = params.get('test') || (s.tests || [])[0] || '—';
  const repId = code + '__' + test;
  const saved = reports.find(r => r._id === repId) || null;
  const ph = Object.assign({}, pr.header || {}, { material: CFG.materials[s.material], orderNo: s.orderNo || '', testCode: test, testNumber: s.code });
  const hdr = Object.assign(ph, (saved && saved.header) || {});
  const inp = (saved && saved.input) || { rows: [] };
  if (s.material === 'plate') { return viewPlateReport(s, pr, cl, refs, settings, saved, code, test); }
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
  const printHead = '<div class="print-only printhd"><div class="ph-row"><div class="ph-lab">' + esc(settings.name || CFG.labName) + '</div><div class="ph-meta">' + esc(todayISO()) + '</div></div><div class="ph-title">' + esc((tspec && tspec.title) || test) + ' — ' + esc(test) + '</div><div class="ph-sub">' + esc(cl.name || '') + ' · ' + esc(pr.name || '') + ' · عينة ' + esc(s.code) + '</div></div>';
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
  const d = await Store.get('labs/' + Store.lab + '/users/main');
  return (d && d.byEmail) || {};
}
async function saveUser(email, rec) {
  email = String(email || '').toLowerCase().trim();
  const prev = (await loadUsers())[email] || {};
  const rec2 = { name: rec.name || '', role: rec.role, lab: Store.lab, active: rec.active !== false, pages: rec.pages || [],
                 uid: rec.uid || prev.uid || '' };
  if (!LIVE) { const all = LS.get('users', {}) || {}; all[email] = rec2; LS.set('users', all); return; }
  /* 1) مستند المستخدم اللي الدخول بيقراه  2) فهرس مختبره عشان صفحة المستخدمين */
  await Store.put('lab_users/' + email, rec2);
  const all = await loadUsers(); all[email] = rec2;
  await Store.put('labs/' + Store.lab + '/users/main', { byEmail: all });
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
      '<td class="tiny full" data-l="الصفحات المفتوحة">' + pages.map(p => '<span class="chip" style="margin:1px">' + esc(CFG.pages[p] || p) + '</span>').join('') + '</td>' +
      '<td data-l="الحالة">' + (u.active === false ? '<span class="badge b-red"><span class="dot"></span>موقوف</span>' : '<span class="badge b-green"><span class="dot"></span>مفعّل</span>') + '</td>' +
      '<td style="white-space:nowrap"><button class="btn sm" data-edit="' + esc(em) + '">تعديل</button> <button class="btn sm" data-toggle="' + esc(em) + '">' + (u.active === false ? 'تفعيل' : 'إيقاف') + '</button></td></tr>';
  }).join('');

  const body = '<div class="hd"><div><h1>المستخدمون والصلاحيات</h1><div class="desc">كل دور بيشوف صفحاته بس — والقائمة والروابط الاتنين مقفولين عليه</div></div><div class="grow"></div>' +
    '<button class="btn pri" id="addU">' + svg('plus', 15) + ' مستخدم جديد</button></div>' +
    '<div class="card"><div class="card-h">' + svg('lock', 15) + '<span>المستخدمون</span><div class="grow"></div><span class="tiny">' + Object.keys(users).length + ' مستخدم</span></div>' +
    '<table class="tbl resp"><thead><tr><th>المستخدم</th><th>الدور</th><th>الصفحات المفتوحة</th><th>الحالة</th><th>خيارات</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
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
  $$('[data-toggle]').forEach(b => b.onclick = async () => {
    const em = b.getAttribute('data-toggle'); const all = await loadUsers();
    await saveUser(em, Object.assign({}, all[em], { active: all[em].active === false })); route();
  });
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
    else if (parts[0] === 'samples') await viewSamples(params);
    else if (parts[0] === 'clients') await viewClients();
    else if (parts[0] === 'section') await viewSection(parts[1], params);
    else if (parts[0] === 'settings') await viewSettings();
    else if (parts[0] === 'report') await viewReport(decodeURIComponent(parts[1]), params);
    else await viewHome();
  } catch (e) {
    $('#app').innerHTML = layout('home', '<div class="card"><div class="card-b"><b>خطأ:</b> ' + esc(e.message) + '</div></div>');
    bindChrome();
  }
}

window.addEventListener('hashchange', route);
if (!LIVE) seedDemo();
/* الإقلاع: لو راجع من صفحة جوجل (redirect) نكمّل الدخول، وبعدين نفتح الشاشة */
(async function boot() {
  let authErr = null;
  if (AUTH && AUTH.configured) {
    try {
      const back = await AUTH.finishRedirect();
      if (back) { try { await Store.attachProfile(back.email, back.name); } catch (e) { authErr = e.message; try { AUTH.signOut(); } catch (x) {} } }
    } catch (e) {}
  }
  await Store.resume();
  if (authErr) sessionStorage.setItem('elk_login_err', authErr);
  route();
  ensureSourceDB(() => { seedSourceDemo(); route(); });
})();

/* إعادة رسم الصفحة الحالية عند تغيير اللغة */
window.ELK_ONLANG = function () { try { route(); } catch (e) {} };
