<div align="center">

# دفتر المرسم · Studio Ledger

**أرشيف أعمالك، وكتالوج جاهز للطبع، يعمل داخل المتصفح.**

A painter's archive and a print-ready catalogue that runs entirely in the browser.

</div>

---

## بالعربية

### ما هو؟

دفتر المرسم أداة صغيرة للرسّامين: تسجّل فيها كل عمل بصورة وببياناته (العنوان بالعربية والإنجليزية، السنة، الخامة، المقاس، السعر، الحالة)، ثم تُخرج منها كتالوجاً نظيفاً يمكن طبعُه أو حفظه PDF وتسليمه لمعرض أو لإ application منحة.

لا خادم، ولا قاعدة بيانات خارجية، ولا حساب. الصور والبيانات تُحفظ داخل متصفحك على جهازك (IndexedDB)، وتُضغط الصور قبل الحفظ بحيث يبقى الطول الأطول حوالي 1600 بكسل — كافٍ للطبع، وخفيف على الهاتف.

### المميزات

- **إضافة عمل**: صورة، عنوان عربي وعنوان إنجليزي، سنة، خامة، مقاس، سعر وعملة، حالة (في المرسم / عُرض / بيع / إهداء)، وملاحظة حرة.
- **شبكة أعمال** تتصفّحها بالعين أولاً، مع تصفية بالحالة وبحث بالعنوان (يبحث في العربية والإنجليزية، ويتجاهل اختلاف الهمزات والتاء المربوطة).
- **تعديل وحذف** من نفس البطاقة.
- **كتالوج للطبع**: صفحة لكل عمل أو شبكة (٤ في الصفحة)، مع غلاف وترقيم صفحات، وصورة العمل وكابشن ثنائي اللغة وسعر. يعتمد على طبع المتصفح نفسه (Ctrl/Cmd + P أو زر «طبع الكتالوج»)، ومن نافذة الطبع يمكن اختيار «حفظ كـ PDF».
- **واجهة عربية من اليمين إلى اليسار**، وزر واحد للتبديل إلى الإنجليزية.
- **يعمل على الهاتف**: التصميم عمودي، والصور تُضاف من الكاميرا أو من المعرض مباشرة.
- **نسخة احتياطية واستعادة** من الإعدادات (ملف JSON يحمل الصور معه)، لأن بيانات المتصفح ليست أبدية.

### التشغيل

افتح الرابط: **https://mohammed171.github.io/studio-ledger/**

أو محلياً: نزّل المستودع وافتح `index.html` في المتصفح. لا خطوة بناء، ولا `npm install`، ولا اعتماديات.

### الكتالوج

1. صفِّ الأعمال كما تريد أن تظهر (الحالة، أو بحث بعنوان).
2. اختر «صفحة لكل عمل» أو «شبكة» من الشريط السفلي.
3. اضغط «طبع الكتالوج»، ثم من نافذة الطبع اختر الطابعة أو «حفظ كـ PDF» بمقاس A4.

الغلاف يستخدم اسم الفنان وبيانات التواصل من الإعدادات — اكتبهما مرة واحدة.

### الخصوصية والحدود

- كل شيء يبقى على جهازك. لا يُرسل أي شيء إلى أي مكان.
- لا مزامنة بين الأجهزة: أعمالك في هذا المتصفح على هذا الجهاز.
- مسح بيانات الموقع من المتصفح يمسح الأعمال. خُذ نسخة احتياطية من الإعدادات بين حين وآخر.
- الصور تُضغط إلى JPEG بطول أطول 1600 بكسل، وهذا كافٍ لصفحة A4.

### بنية الملفات

```
index.html          الواجهة
assets/app.css      التنسيق، بما فيه تنسيق الطبع
assets/app.js       كل المنطق: التخزين، الضغط، العرض، الكتالوج
assets/icon.svg     الأيقونة
screenshots/        صور من التطبيق
```

### الترخيص

MIT — انظر [LICENSE](LICENSE).

---

## In English

### What it is

Studio Ledger is a small tool for painters. Record each work with a photo and its details (title in Arabic and English, year, medium, dimensions, price, status), then print a clean catalogue you can hand to a gallery or attach to a grant application.

No server, no external database, no account. Photos and records live in your own browser (IndexedDB), and photos are compressed on the device before storage — long edge around 1600 px, enough to print, light enough for a phone.

### Features

- **Add a work**: photo, Arabic and English titles, year, medium, dimensions, price and currency, status (in the studio / exhibited / sold / gifted), and a free note.
- **Grid of works**, filtered by status and searchable by title in Arabic or English (diacritics, alef forms and taa marbuta are normalised).
- **Edit and delete** from the same card.
- **Catalogue for print**: one work per page or a tidy grid of four, with a cover, page numbers, the image, a bilingual caption and the price. It uses the browser's own print dialog, so "Save as PDF" is one click away.
- **Arabic, right-to-left by default**, with a single button to switch to English.
- **Works on a phone**: single-column layout, photos straight from the camera or the library.
- **Backup and restore** from settings (a JSON file that carries the images), because browser storage is not forever.

### Run it

Open **https://mohammed171.github.io/studio-ledger/**

Or locally: clone the repo and open `index.html`. No build step, no `npm install`, no dependencies.

### The catalogue

1. Filter the works the way you want them to appear (status, or a title search).
2. Choose "One per page" or "Grid" in the bottom bar.
3. Press "Print catalogue", then pick a printer or "Save as PDF" at A4.

The cover takes the artist name and contact line from settings — fill them once.

### Privacy and limits

- Everything stays on your device. Nothing is sent anywhere.
- No sync between devices: your works live in this browser on this device.
- Clearing site data in the browser clears the works. Take a backup now and then.
- Photos are compressed to JPEG at a 1600 px long edge, which is plenty for an A4 page.

### File structure

```
index.html          the interface
assets/app.css      styling, including print styles
assets/app.js       all logic: storage, compression, views, catalogue
assets/icon.svg     the icon
screenshots/        screenshots of the app
```

### Licence

MIT — see [LICENSE](LICENSE).
