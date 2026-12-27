# SaraVisual | سارا ویژوال

وب‌سایت پورتفولیوی شخصی برای معرفی خدمات تولید محتوا و نمایش نمونه‌کارها.

## تکنولوژی‌ها
- React
- Vite
- React Router
- CSS (بدون کتابخانه UI اضافه)

## پیش‌نیاز
قبل از اجرا باید **Node.js** روی سیستم نصب باشد.

1. به سایت [https://nodejs.org](https://nodejs.org) بروید.
2. نسخه **LTS** را دانلود و نصب کنید.
3. بعد از نصب، یک ترمینال جدید باز کنید و بررسی کنید:

```bash
node -v
npm -v
```

اگر هر دو نسخه را نشان دادند، یعنی نصب درست انجام شده است.

## اجرای پروژه (مرحله‌به‌مرحله)

### ۱) نصب پکیج‌ها
در پوشه پروژه این دستور را بزنید:

```bash
npm install
```

### ۲) اجرای حالت توسعه
```bash
npm run dev
```

بعد از اجرا، یک آدرس مثل `http://localhost:5173` نمایش داده می‌شود. آن را در مرورگر باز کنید.

### ۳) ساخت نسخه نهایی (برای تحویل/انتشار)
```bash
npm run build
```

### ۴) پیش‌نمایش نسخه نهایی
```bash
npm run preview
```

## ساختار صفحات
- `/` خانه
- `/about` درباره من
- `/services` خدمات
- `/portfolio` نمونه‌کارها
- `/portfolio/:id` جزئیات نمونه‌کار (شامل بخش نتایج رشد و عملکرد)
- `/contact` تماس با من

## انتشار در GitHub
1. در GitHub یک repository جدید بسازید.
2. در پوشه پروژه:

```bash
git init
git add .
git commit -m "Initial commit: SaraVisual portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO-NAME.git
git push -u origin main
```

(به جای `USERNAME` و `REPO-NAME` اطلاعات خودتان را بگذارید.)

## انتشار در Vercel
1. وارد [https://vercel.com](https://vercel.com) شوید و با GitHub وارد شوید.
2. روی **Add New Project** کلیک کنید.
3. Repository پروژه را انتخاب کنید.
4. تنظیمات به‌صورت خودکار شناسایی می‌شود:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. روی **Deploy** کلیک کنید.

> فایل `vercel.json` داخل پروژه قرار دارد تا مسیرهای React Router (مثل `/portfolio/cafe-luna`) در رفرش هم درست کار کنند.

## نکته درباره فرم تماس
فرم تماس دارای اعتبارسنجی (نام، شماره تماس، پیام) است و پس از ارسال، برنامه ایمیل شما را با پیام آماده‌شده باز می‌کند (بدون نیاز به بک‌اند).

## یادداشت محتوا
تصاویر نمونه‌کارها از Unsplash (تصاویر آزاد) استفاده شده‌اند و پروژه‌ها به‌صورت نمونه (دمو) برای نمایش ساختار پورتفولیو تهیه شده‌اند.
