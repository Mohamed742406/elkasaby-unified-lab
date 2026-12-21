# منظومة القصبي — النظام الموحد للمختبر

موقع ثابت (GitHub Pages أو Firebase Hosting) + Firebase Auth + Firestore. مفيش سيرفر مدفوع.

## الهيكل
- `public/index.html` — البوابة (دخول + مساحة عمل + السجلات + الأقسام).
- `public/app.js` — الطبقة المشتركة: الدخول، البيانات، السجلات، شاشات إدخال التقارير. **إعدادات Firebase في أول الملف (كائن `CFG`) — 3 قيم فقط.**
- `public/app.css` — التصميم (RTL، أرقام إنجليزية، موبايل + كمبيوتر).
- `public/sections/{soil,asphalt,concrete,plate}` — كود كل منصة زي ما هو، كل قسم في إطاره.
- `firestore.rules` — قواعد العزل بين المختبرات (تتحقق في السيرفر).
- `firebase.json` — إعداد النشر.

## التشغيل محليًا
```
cd public && python3 -m http.server 8787
# http://127.0.0.1:8787/index.html
```
الدخول بحساب جوجل بس (Firebase Auth) — مفيش إيميل ولا كلمة سر.
الملف `auth.js` هو اللي بيفتح نافذة جوجل ويجيب التوكن، و`CFG.firebase` في أول `app.js` فيه إعدادات المشروع.

## تشغيل Firebase
النظام مربوط بالفعل بمشروع `elkasaby-lab-reports` (نفس مشروع منصات التربة والخرسانة والأسفلت).
1. Authentication → Sign-in method: **Google** مفعّل، ودومين `mohamed742406.github.io` في Authorized domains.
2. `CFG.firebase` في أول `app.js` فيه `apiKey` و`projectId` و`authDomain` — خلاص مضبوطين.
3. Firestore → Rules: الصق الكتلة اللي في `firestore-rules-add.txt` **جوه** الـ block الموجود
   (من غير ما تمسح القواعد القديمة) وانشر.
4. أنشئ مستند `lab_users/{email}` لأول مستخدم من الكونسول:
   `{ lab: 'jeddah', role: 'gm', name: '...', active: true }` — القواعد ما تسمحش لحد يعيّن نفسه مدير.
   بعد كده أي حد تاني بيتضاف من داخل النظام: المستخدمون والصلاحيات → مستخدم جديد → الإيميل + الدور،
   وبيدخل بجوجل بنفس الإيميل وياخد دوره على طول.
5. عشان كل مختبر يبقى معزول: كل بياناته تحت `labs/{lab}/...` والقواعد بتتأكد من العضوية على كل قراءة وكتابة.

## النشر
- GitHub Pages: ارفع محتويات `public/` على ريبو واختار Pages → Branch: main / root (`.nojekyll` موجود).
- أو `firebase deploy --only hosting,firestore:rules`.

## النشر على GitHub Pages (بدون أي سيرفر مدفوع)
1) اعمل مستودع جديد وارفع محتويات مجلد `public` في فرع `main`.
2) من Settings → Pages اختار Branch: main / Folder: root.
3) في Firebase: Authentication → Sign-in method → Email/Password + Google، وضيف دومين الموقع في Authorized domains.
4) Firestore → Rules → الصق محتوى `firestore.rules` (العزل بين المختبرات وصلاحيات الصفحات بتتحقق في السيرفر).

## مكان إعدادات Firebase (مكان واحد)
- `public/app.js` في أول الملف: `CFG.firebase` (apiKey / authDomain / projectId).
- أقسام التربة والأسفلت فيها `fbconfig.js` خاص بكل قسم — نفس القيم.
- نظام العينات: `public/samples/assets/js/fbconfig.js`.

## ملاحظات المراجعة (ثلاث مراجعات)
- المراجعة الأولى: 36 عمود محسوب اتأكد بالحساب اليدوي، قوائم الاختيار تتحفظ، الإجماليات، الطباعة A4، عرض الموبايل.
- المراجعة الثانية: عينة بدون مشروع/عميل، عينة بدون اختبارات، عينة غير موجودة، كود اختبار غير معروف، قسمة على صفر، قيم كبيرة وصغيرة، 320 بكسل.
- المراجعة الثالثة: قراءة كل الصفحات: المسميات، الأعمدة، التحذيرات، تنسيق الأرقام، الطباعة، الأعمدة المخفية على الموبايل.
