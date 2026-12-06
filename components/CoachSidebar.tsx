'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  ArrowLeftRight,
  BellRing,
  Calendar,
  CreditCard,
  LayoutDashboard,
  Menu,
  MessageSquare,
  PlayCircle,
  Users,
  X,
} from 'lucide-react';
import { AVA_IMAGES, toPersianDigits } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from './AvaImage';

export function CoachSidebar() {
  const pathname = usePathname();
  const { slots, messages, athletes } = useGym();
  const [mobileOpen, setMobileOpen] = useState(false);

  const todayCount = slots.filter((s) => s.day === 'شنبه ۱۵ آذر').length + 7; // matches 11 initially and grows with added slots
  const messagesCount = messages.length + 1;
  const expiringCount = athletes.filter((a) => a.gymDaysLeft <= 3).length + 2;
  const totalAthletes = athletes.length + 38;

  const navLinkClass = (href: string) => {
    const active = pathname === href;
    return `w-full flex items-center justify-between px-3.5 py-2.5 rounded-full font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
      active
        ? 'bg-light-primary text-light-on-primary'
        : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
    }`;
  };

  const badgeClass = (href: string, defaultClass: string) => {
    const active = pathname === href;
    return active
      ? 'px-2 py-0.5 rounded-full bg-light-on-primary text-light-primary font-label text-label-sm tabular-nums'
      : `px-2 py-0.5 rounded-full font-label text-label-sm tabular-nums ${defaultClass}`;
  };

  return (
    <aside className="w-full lg:w-[280px] lg:min-h-screen bg-light-surface-container-lowest border-b lg:border-b-0 lg:border-l border-light-outline-variant/40 flex flex-col justify-between shrink-0">
      <div className="p-5 flex flex-col gap-6">
        {/* Brand Header */}
        <div className="flex items-center justify-between">
          <Link href="/coach" className="flex items-center gap-3">
            <AvaImage
              src={AVA_IMAGES.logo}
              alt="لوگوتایپ باشگاه آوا"
              className="h-11 w-11 rounded object-cover shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-light-on-surface">باشگاه آوا</span>
              <span className="font-label text-label-sm text-light-on-surface-variant">پنل مدیریت مربی</span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            className="lg:hidden p-2 rounded-full bg-light-surface-container-low text-light-on-surface"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Categorized Sidebar Navigation */}
        <nav
          className={`${mobileOpen ? 'flex' : 'hidden'} lg:flex flex-col gap-5`}
          aria-label="منوی دسته‌بندی پنل مربی"
        >
          {/* Category 1: Daily Operations */}
          <div className="flex flex-col gap-1.5">
            <span className="px-3 font-label text-label-sm text-light-on-surface-variant">مدیریت روزانه</span>
            <Link href="/coach" onClick={() => setMobileOpen(false)} className={navLinkClass('/coach')}>
              <span className="flex items-center gap-2.5">
                <LayoutDashboard className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>نمای کلی و داشبورد</span>
              </span>
            </Link>
            <Link
              href="/coach/schedule"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass('/coach/schedule')}
            >
              <span className="flex items-center gap-2.5">
                <Calendar className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>نوبت‌دهی و زمان‌بندی</span>
              </span>
              <span className={badgeClass('/coach/schedule', 'bg-light-surface-container-high text-light-on-surface')}>
                {toPersianDigits(todayCount)}
              </span>
            </Link>
            <Link
              href="/coach/messages"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass('/coach/messages')}
            >
              <span className="flex items-center gap-2.5">
                <MessageSquare className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>چت و تبادل عکس</span>
              </span>
              <span
                className={badgeClass(
                  '/coach/messages',
                  'bg-light-secondary-container text-light-on-secondary-container'
                )}
              >
                {toPersianDigits(messagesCount)}
              </span>
            </Link>
          </div>

          {/* Category 2: Programs & Content */}
          <div className="flex flex-col gap-1.5">
            <span className="px-3 font-label text-label-sm text-light-on-surface-variant">برنامه و محتوا</span>
            <Link
              href="/coach/animations"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass('/coach/animations')}
            >
              <span className="flex items-center gap-2.5">
                <PlayCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>انیمیشن حرکات</span>
              </span>
            </Link>
            <Link
              href="/coach/athletes"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass('/coach/athletes')}
            >
              <span className="flex items-center gap-2.5">
                <Users className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>ورزشکاران و برنامه‌ها</span>
              </span>
              <span className={badgeClass('/coach/athletes', 'bg-light-surface-container-high text-light-on-surface')}>
                {toPersianDigits(totalAthletes)}
              </span>
            </Link>
          </div>

          {/* Category 3: Finance & Subscriptions */}
          <div className="flex flex-col gap-1.5">
            <span className="px-3 font-label text-label-sm text-light-on-surface-variant">مالی و اشتراک‌ها</span>
            <Link
              href="/coach/reminders"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass('/coach/reminders')}
            >
              <span className="flex items-center gap-2.5">
                <BellRing className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>یادآور تمدید اشتراک</span>
              </span>
              <span className={badgeClass('/coach/reminders', 'bg-warning-container text-on-warning-container')}>
                {toPersianDigits(expiringCount)}
              </span>
            </Link>
            <Link
              href="/coach/payments"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass('/coach/payments')}
            >
              <span className="flex items-center gap-2.5">
                <CreditCard className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>درگاه پرداخت و مالی</span>
              </span>
            </Link>
          </div>
        </nav>
      </div>

      {/* Sidebar Footer: Coach Profile & Role Switch */}
      <div className={`${mobileOpen ? 'flex' : 'hidden'} lg:flex p-5 border-t border-light-outline-variant/40 flex-col gap-3`}>
        <div className="flex items-center gap-3">
          <AvaImage
            src={AVA_IMAGES.coachAmir}
            alt="امیرحسین رضایی"
            fallbackType="avatar"
            className="w-10 h-10 rounded-full object-cover shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-label text-label-lg text-light-on-surface">امیرحسین رضایی</span>
            <span className="font-label text-label-sm text-light-secondary">سرمربی و مدیر باشگاه</span>
          </div>
        </div>
        <Link
          href="/dashboard"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface font-label text-label-sm transition-colors duration-state-change"
        >
          <ArrowLeftRight className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />
          <span>ورود به پنل ورزشکار</span>
        </Link>
        <Link
          href="/"
          className="text-center font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
        >
          بازگشت به صفحه اصلی باشگاه
        </Link>
      </div>
    </aside>
  );
}
