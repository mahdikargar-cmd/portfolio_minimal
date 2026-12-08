# پورتفولیو مهدی کارگر

پورتفولیوی مدرن و مینیمال ساخته‌شده با **Next.js 15** + **Tailwind CSS v4** + **Framer Motion**.

## ویژگی‌ها

- طراحی تاریک مدرن با افکت‌های شیشه‌ای (Glassmorphism)
- پشتیبانی کامل از راست‌چین (RTL) و فونت وزیرمتن
- انیمیشن‌های روان با Framer Motion
- ناوبری پایین صفحه با انیمیشن
- ریسپانسیو کامل
- آماده برای دیپلوی روی Vercel

## اجرا محلی

```bash
npm install
npm run dev
```

باز کردن [http://localhost:3000](http://localhost:3000)

## بیلد

```bash
npm run build
npm start
```

## دیپلوی روی Vercel

۱. پروژه رو روی GitHub پوش کن
۲. وارد [vercel.com](https://vercel.com) شو و ریپازیتوری رو Import کن
۳. تنظیمات پیش‌فرض کافیه — دکمه Deploy رو بزن

یا با Vercel CLI:

```bash
npx vercel
```

## ساختار

```
src/
  app/
    layout.jsx      # لایوت اصلی + فونت
    page.jsx        # صفحه اصلی + ناوبری
    globals.css     # استایل‌های سراسری
  components/
    Home.jsx        # بخش خانه
    About.jsx       # درباره من + پروژه‌ها
    Skills.jsx      # مهارت‌ها
public/
  files/Mycv.pdf    # رزومه
  img/              # تصاویر پروژه‌ها
```
