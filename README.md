# my-trips — مشروع الرحلات (React + Vite)

مشروع ويب لعرض **الرحلات والوجهات** مع صفحات التفاصيل والحجز، مبني على **React + Vite** مع **React Router** و **Tailwind CSS** و **Swiper**.

---

## المحتوى العام للمشروع
- **Home** صفحة رئيسية تجمع أقسام مثل:
  - Hero
  - Featured Trips (عرض رحلات عبر Swiper)
  - Destination/TripCategories
  - ImageGallery + Stats
  - SpecialOffers
  - TravelTips
  - FAQ
  - Newsletter
  - WhyChooseUs
  - Testimonials
  - CTA
  - Footer + فتح **BookingFormModal** للحجز.
- **TripDetails** صفحة تفاصيل رحلة حسب المعرف `:id`.
- **DestinationDetails** صفحة تفاصيل وجهة حسب المعرف `:id`.
- **Booking** صفحة الحجز حسب المعرف `:id`.
- **About** صفحة من نحن.

> البيانات تُقرأ من ملفات: `src/data/trips.js` و `src/data/destinations.js`.

---

## التقنيات المستخدمة
- **React 19**
- **Vite** (إعدادات التطوير والبناء)
- **React Router v7** (التوجيه/المسارات)
- **Tailwind CSS** (تنسيق سريع)
- **Swiper** (سلايدر/كاروسيل)
- **Framer Motion** (حركات/أنيميشن)
- **react-icons** (أيقونات)
- **styled-components** (إن وُجد داخل المكونات)

---

## المتطلبات (Prerequisites)
- تثبيت **Node.js** (يفضل أحدث إصدار LTS)
- مدير حزم: npm (المشروع يستخدم npm)

---

## بدء التشغيل محليًا
داخل مجلد المشروع:

```bash
cd my-TRIPS
npm install
npm run dev
```

بعد التشغيل سيتم فتح الموقع على رابط محلي (عادةً مثل: `http://localhost:5173`).

---

## البناء والمعاينة
### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

---

## أوامر مفيدة
### Lint

```bash
npm run lint
```

---

## المسارات (Routes)
المسارات المعرفة في `src/App.jsx`:
- `/` : Home
- `/about` : About
- `/trip/:id` : TripDetails (تفاصيل رحلة)
- `/destinations/:id` : DestinationDetails (تفاصيل وجهة)
- `/booking/:id` : Booking (صفحة/مسار الحجز)

---

## هيكل المشروع (مختصر)
- `src/main.jsx` : نقطة الدخول وتشغيل التطبيق.
- `src/App.jsx` : Router + تعريف المسارات.
- `src/pages/` : صفحات التطبيق
  - `Home.jsx`
  - `About.jsx`
  - `TripDetails.jsx`
  - `DestinationDetails.jsx`
  - `Booking.jsx`
- `src/components/` : مكونات الواجهة (Hero, Navbar, Modals, Sections…)
- `src/data/` : بيانات الرحلات والوجهات
  - `trips.js`
  - `destinations.js`
- `src/index.css` و `src/App.css` : الأنماط.

---

## ملاحظات تشغيل/حل مشاكل شائعة
- إذا ظهر خطأ بخصوص منفذ مستخدم:
  - أغلق أي عملية تشغل نفس المنفذ ثم أعد تشغيل:
    ```bash
    npm run dev
    ```
- إذا واجهت مشاكل بعد تغيير التبعيات:
  - جرّب:
    ```bash
    npm install
    npm run dev
    ```

---

## رابط الديمو (Demo)
> ضع هنا رابط الديمو على حسب الاستضافة/النشر الذي تستخدمه.

- Demo: (https://trips-two-hazel.vercel.app/)

---

## TODO
توجد مهام متابعة داخل:
- `TODO.md`


