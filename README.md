# منظومة القصبي — النظام الموحد للمختبر

موقع ثابت (GitHub Pages أو Firebase Hosting) + Firebase Auth + Firestore. مفيش سيرفر مدفوع.

## الهيكل
- `index.html` — البوابة (دخول + مساحة عمل + السجلات + الأقسام).
- `app.js` — الطبقة المشتركة: الدخول، البيانات، السجلات، شاشات إدخال التقارير. **إعدادات Firebase في أول الملف (كائن `CFG`) — 3 قيم فقط.**
- `app.css` — التصميم (RTL، أرقام إنجليزية، موبايل + كمبيوتر).
- `sections/{soil,asphalt,concrete,plate}` — كود كل منصة زي ما هو، كل قسم في إطاره.
- `firestore.rules` — قواعد العزل بين المختبرات (تتحقق في السيرفر).
- `firebase.json` — إعداد النشر.

## التشغيل محليًا
```
python3 -m http.server 8787
# http://127.0.0.1:8787/index.html
```
في الوضع التجريبي (من غير Firebase): `mohamed@elkasaby.com` / `demo1234`.

## تشغيل Firebase
1. اعمل مشروع Firebase جديد (Spark مجاني) وفعّل Authentication → Email/Password.
2. حط `apiKey` و `projectId` و `authDomain` في كائن `CFG.firebase` أول `app.js` — **ده المكان الوحيد** لإعدادات Firebase.
3. Firestore → Rules: الصق محتوى `firestore.rules` وانشر.
4. أنشئ مستند `lab_users/{email}` لكل مستخدم: `{ lab: 'jeddah', role: 'admin', name: '...' }`.
   أول مستخدم لازم يتعمل من الكونسول (القواعد ما تسمحش لحد يعيّن نفسه).
5. عشان كل مختبر يبقى معزول: كل بياناته تحت `labs/{lab}/...` والقواعد بتتأكد من العضوية على كل قراءة وكتابة.

## النشر
- GitHub Pages: الريبو ده جاهز للنشر زي ما هو — Pages → Branch: main / (root)، و`.nojekyll` موجود.
- أو `firebase deploy --only hosting,firestore:rules`.

## النشر على GitHub Pages (بدون أي سيرفر مدفوع)
1) اعمل مستودع جديد وارفع محتويات مجلد `public` في فرع `main`.
2) من Settings → Pages اختار Branch: main / Folder: root.
3) في Firebase: Authentication → Sign-in method → Email/Password + Google، وضيف دومين الموقع في Authorized domains.
4) Firestore → Rules → الصق محتوى `firestore.rules` (العزل بين المختبرات وصلاحيات الصفحات بتتحقق في السيرفر).

## مكان إعدادات Firebase (مكان واحد)
- `app.js` في أول الملف: `CFG.firebase` (apiKey / authDomain / projectId) — المكان الوحيد اللي بتتحط فيه.
- أقسام التربة والأسفلت فيها `fbconfig.js` خاص بكل قسم — نفس القيم.
- نظام العينات: `samples/assets/js/fbconfig.js`.

## ملاحظات المراجعة (ثلاث مراجعات)
- المراجعة الأولى: 36 عمود محسوب اتأكد بالحساب اليدوي، قوائم الاختيار تتحفظ، الإجماليات، الطباعة A4، عرض الموبايل.
- المراجعة الثانية: عينة بدون مشروع/عميل، عينة بدون اختبارات، عينة غير موجودة، كود اختبار غير معروف، قسمة على صفر، قيم كبيرة وصغيرة، 320 بكسل.
- المراجعة الثالثة: قراءة كل الصفحات: المسميات، الأعمدة، التحذيرات، تنسيق الأرقام، الطباعة، الأعمدة المخفية على الموبايل.
