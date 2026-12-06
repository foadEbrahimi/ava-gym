'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  BadgeCheck,
  BellRing,
  Calendar,
  Camera,
  CheckCircle2,
  Menu,
  PlayCircle,
  X,
} from 'lucide-react';
import { AVA_IMAGES, EXERCISE_ANIMATIONS } from '@/lib/gym-data';
import { AvaImage } from '@/components/AvaImage';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const previewExercises = [
    {
      id: 'anim-squat',
      title: 'اسکوات با هالتر',
      subtitle: 'پایین‌تنه • چهارسر ران',
      image: AVA_IMAGES.animSquat,
      alt: 'انیمیشن حرکت اسکوات',
    },
    {
      id: 'anim-bench',
      title: 'پرس سینه هالتر',
      subtitle: 'بالاتنه • سینه و پشت‌بازو',
      image: AVA_IMAGES.animBench,
      alt: 'انیمیشن حرکت پرس سینه',
    },
    {
      id: 'anim-deadlift',
      title: 'ددلیفت کلاسیک',
      subtitle: 'فول‌بادی • زنجیره پشتی',
      image: AVA_IMAGES.animDeadlift,
      alt: 'انیمیشن حرکت ددلیفت',
    },
  ];

  const hasExercise = (id: string) => EXERCISE_ANIMATIONS.some((e) => e.id === id);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Top Site Navigation */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <AvaImage
              src={AVA_IMAGES.logo}
              alt="لوگوتایپ باشگاه آوا"
              className="h-11 w-11 rounded object-cover shrink-0"
            />
            <span className="font-headline text-headline-md text-light-on-surface whitespace-nowrap">
              باشگاه آوا
            </span>
          </Link>

          <nav aria-label="ناوبری صفحه اصلی" className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              امکانات
            </a>
            <a
              href="#animations"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              انیمیشن حرکات
            </a>
            <a
              href="#plans"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              تعرفه‌ها
            </a>
            <Link
              href="/coach"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              پنل مربی
            </Link>
          </nav>

          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-highest transition-colors duration-state-change whitespace-nowrap"
            >
              ورود هنرجو
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
            >
              ثبت‌نام
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
            className="md:hidden p-2.5 rounded-full bg-light-surface-container-low text-light-on-surface"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-light-outline-variant/40 bg-light-surface-container-lowest px-6 py-4 flex flex-col gap-3">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-light-on-surface-variant"
            >
              امکانات
            </a>
            <a
              href="#animations"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-light-on-surface-variant"
            >
              انیمیشن حرکات
            </a>
            <a
              href="#plans"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-light-on-surface-variant"
            >
              تعرفه‌ها
            </a>
            <Link
              href="/coach"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-light-on-surface-variant"
            >
              پنل مربی
            </Link>
            <div className="flex items-center gap-3 pt-2">
              <Link
                href="/login"
                className="flex-1 text-center px-5 py-2.5 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg"
              >
                ورود هنرجو
              </Link>
              <Link
                href="/register"
                className="flex-1 text-center px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                ثبت‌نام
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:col-span-6 flex flex-col gap-6"
            >
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>پلتفرم یکپارچه ورزشکاران و مربیان آوا</span>
                </span>
              </div>

              <h1 className="font-display text-display-lg text-light-on-surface text-balance leading-[1.25]">
                تمرین هدفمند با همراهی مستقیم مربی و زمان‌بندی دقیق
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                نوبت‌های تمرینی خود را آنلاین رزرو کنید، عکس پیشرفت و فرم اجرا را در چت برای مربی بفرستید، با یادآورهای هوشمند برنامه‌تان را به‌موقع تمدید کنید و از کتابخانه انیمیشن حرکات استفاده کنید.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  <span>شروع عضویت در باشگاه</span>
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-highest transition-colors duration-state-change"
                >
                  <span>ورود به حساب هنرجو</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-light-outline-variant/40">
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    ۴۲۰+
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    ورزشکار فعال
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-headline-md text-light-secondary tabular-nums">
                    ۱۸۰+
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    انیمیشن حرکت
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    ۲۴ ساعته
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    چت و بررسی فرم
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="lg:col-span-6 relative"
            >
              <div className="bg-light-surface-container-lowest rounded-xl p-3 shadow-sm">
                <AvaImage
                  src={AVA_IMAGES.heroGym}
                  alt="فضای مدرن تمرین باشگاه ورزشی آوا"
                  className="w-full h-[420px] object-cover rounded-lg"
                />
              </div>

              {/* Floating status preview card */}
              <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:right-6 bg-light-surface-container-lowest rounded-lg p-4 shadow-md flex items-center gap-4 max-w-sm">
                <AvaImage
                  src={AVA_IMAGES.coachAmir}
                  alt="امیرحسین رضایی سرمربی باشگاه"
                  fallbackType="avatar"
                  className="w-12 h-12 rounded-full object-cover shrink-0"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-title-md text-light-on-surface">
                    امیرحسین رضایی
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    سرمربی • پاسخگویی مستقیم در چت و اصلاح فرم
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="bg-light-surface-container-low py-14">
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                تمام ابزارهای تمرین در یک داشبورد ساده
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                از رزرو ساعت حضور در سالن تا پیگیری تمدید اشتراک و دریافت بازخورد تصویری از مربی.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              <article className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-3 h-full">
                <div className="w-11 h-11 rounded-full bg-light-primary/10 text-light-primary flex items-center justify-center">
                  <Calendar className="w-[22px] h-[22px]" aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  نوبت‌دهی و زمان‌بندی کلاس‌ها
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  مشاهده ظرفیت لحظه‌ای سانس‌های تمرینی، انتخاب روز و ساعت دلخواه و رزرو یا لغو نوبت با یک کلیک.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-3 h-full">
                <div className="w-11 h-11 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                  <Camera className="w-[22px] h-[22px]" aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  چت مستقیم و تبادل عکس پیشرفت
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  ارسال عکس فرم اجرای حرکات یا روند تغییر بدنی برای مربی و دریافت راهنمایی تخصصی در صفحه گفتگو.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-3 h-full">
                <div className="w-11 h-11 rounded-full bg-warning-container text-on-warning-container flex items-center justify-center">
                  <BellRing className="w-[22px] h-[22px]" aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  یادآور تمدید برنامه و اشتراک
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  اطلاع‌رسانی خودکار پیش از پایان مهلت اشتراک باشگاه یا برنامه تمرینی برای حفظ پیوستگی تمرین‌ها.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Animations Showcase */}
        <section id="animations" className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface font-label text-label-sm">
                اشتراک جداگانه آموزشی
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                کتابخانه انیمیشن سه‌بعدی حرکات ورزشی
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                با فعال‌سازی اشتراک ویژه انیمیشن، اجرای صحیح حرکات بدنسازی، فیتنس و اصلاحی را با نمایش عضلات درگیر و نکات تنفسی در هر زمان مرور کنید.
              </p>
              <div className="pt-2">
                <Link
                  href="/exercise-animations"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-highest transition-colors duration-state-change"
                >
                  <PlayCircle className="w-5 h-5" aria-hidden="true" />
                  <span>پیش‌نمایش کتابخانه حرکات</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              {previewExercises.map((item) => (
                <Link
                  key={item.id}
                  href={hasExercise(item.id) ? `/exercise-animations?focus=${item.id}` : '/exercise-animations'}
                  className="bg-light-surface-container-lowest rounded-lg p-3 shadow-sm flex flex-col gap-3 h-full hover:shadow-md transition-shadow duration-state-change"
                >
                  <AvaImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-36 object-cover rounded"
                  />
                  <div className="flex flex-col gap-1 px-1">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {item.title}
                    </h3>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {item.subtitle}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Plans & Payment Section */}
        <section id="plans" className="bg-light-surface-container-low py-14">
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                تعرفه‌های عضویت و اشتراک انیمیشن
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                پرداخت مستقیم و امن از طریق درگاه بانکی شاپرک پس از ثبت‌نام.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <article className="bg-light-surface-container-lowest rounded-lg p-8 shadow-sm flex flex-col justify-between gap-6 h-full">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      عضویت ماهانه باشگاه آوا
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0">
                      پرطرفدار
                    </span>
                  </div>
                  <p className="font-headline text-headline-lg text-light-primary tabular-nums">
                    ۱,۸۵۰,۰۰۰ تومان{' '}
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      / ماهانه
                    </span>
                  </p>
                  <ul className="flex flex-col gap-2.5 text-light-on-surface font-body text-body-md">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>رزرو آنلاین سانس‌های تمرینی و نوبت‌دهی</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>چت مستقیم و ارسال عکس پیشرفت برای مربی</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>دریافت برنامه تمرینی و یادآور تمدید هوشمند</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/register"
                  className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  ثبت‌نام و انتخاب عضویت
                </Link>
              </article>

              <article className="bg-light-surface-container-lowest rounded-lg p-8 shadow-sm flex flex-col justify-between gap-6 h-full">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      اشتراک جداگانه انیمیشن حرکات
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-sm shrink-0">
                      پکیج آموزشی
                    </span>
                  </div>
                  <p className="font-headline text-headline-lg text-light-secondary tabular-nums">
                    ۴۹۰,۰۰۰ تومان{' '}
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      / ماهانه
                    </span>
                  </p>
                  <ul className="flex flex-col gap-2.5 text-light-on-surface font-body text-body-md">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>دسترسی به بیش از ۱۸۰ انیمیشن سه‌بعدی حرکات</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>نمایش آناتومی عضلات هدف و خطاهای رایج</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>قابل فعال‌سازی مستقل یا همراه با عضویت باشگاه</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/subscription-payment"
                  className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-highest transition-colors duration-state-change"
                >
                  مشاهده و فعال‌سازی پکیج
                </Link>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant/40 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AvaImage
              src={AVA_IMAGES.logo}
              alt="لوگوتایپ باشگاه آوا"
              className="h-9 w-9 rounded object-cover shrink-0"
            />
            <span className="font-body text-body-md text-light-on-surface-variant">
              باشگاه ورزشی آوا • تهران، خیابان فرشته • همه‌روزه ۶ تا ۲۳
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="font-label text-label-lg text-light-primary hover:underline">
              ورود هنرجو
            </Link>
            <Link href="/register" className="font-label text-label-lg text-light-primary hover:underline">
              ثبت‌نام
            </Link>
            <Link
              href="/coach"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
            >
              ورود مربی
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
