'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  CalendarDays,
  CalendarClock,
  Images,
  Plus,
  Search,
  Users,
} from 'lucide-react';
import { AVA_IMAGES, toPersianDigits } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from '@/components/AvaImage';
import { CoachSidebar } from '@/components/CoachSidebar';

export default function CoachOverviewPage() {
  const { athletes, slots, messages, approveSlot, sendReminder } = useGym();
  const [searchQuery, setSearchQuery] = useState('');

  const todaySlots = useMemo(() => {
    const base = slots.filter((s) => s.day === 'شنبه ۱۵ آذر');
    if (!searchQuery.trim()) return base;
    const q = searchQuery.trim();
    return base.filter(
      (s) =>
        s.title.includes(q) ||
        (s.athleteName && s.athleteName.includes(q)) ||
        s.location.includes(q)
    );
  }, [slots, searchQuery]);

  const sarah = athletes.find((a) => a.id === 'sarah') ?? athletes[0];
  const latestPhotoMsg = [...messages].reverse().find((m) => m.imageUrl && m.sender === 'athlete');

  const activeAthletesCount = athletes.length + 38;
  const animSubsCount = athletes.filter((a) => a.animationActive).length + 16;
  const todayTotalCount = slots.filter((s) => s.day === 'شنبه ۱۵ آذر').length + 7;
  const pendingSlotsCount = slots.filter((s) => s.status === 'pending').length + 1;
  const newPhotosCount = messages.filter((m) => m.imageUrl && m.sender === 'athlete').length + 4;
  const expiringCount = athletes.filter((a) => a.gymDaysLeft <= 3).length + 2;

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col lg:flex-row">
      <CoachSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Workspace Bar */}
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant/40 px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex flex-col">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              نمای کلی و داشبورد مدیریت
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              شنبه ۱۵ آذر ۱۴۰۴ • وضعیت باشگاه: فعال
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden md:flex items-center w-64">
              <Search
                className="w-[18px] h-[18px] absolute right-3.5 text-light-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی ورزشکار یا نوبت..."
                className="w-full rounded-full pr-10 pl-4 py-2 bg-light-surface-container-low border-0 text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
            </div>
            <Link
              href="/coach/schedule"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shrink-0 whitespace-nowrap"
            >
              <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>ثبت نوبت جدید</span>
            </Link>
          </div>
        </header>

        <main className="p-6 lg:p-8 flex-1 flex flex-col gap-6">
          {/* 4 KPI Cards */}
          <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  ورزشکاران فعال
                </span>
                <Users className="w-5 h-5 text-light-primary" aria-hidden="true" />
              </div>
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {toPersianDigits(activeAthletesCount)} نفر
              </span>
              <span className="font-label text-label-sm text-light-secondary tabular-nums">
                {toPersianDigits(animSubsCount)} نفر دارای اشتراک انیمیشن
              </span>
            </div>

            <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  نوبت‌های امروز
                </span>
                <CalendarDays className="w-5 h-5 text-light-primary" aria-hidden="true" />
              </div>
              <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                {toPersianDigits(todayTotalCount)} جلسه
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                {toPersianDigits(todayTotalCount - pendingSlotsCount)} تایید شده •{' '}
                {toPersianDigits(pendingSlotsCount)} در انتظار
              </span>
            </div>

            <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  عکس‌های جدید
                </span>
                <Images className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              </div>
              <span className="font-headline text-headline-lg text-light-secondary tabular-nums">
                {toPersianDigits(newPhotosCount)} عکس
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                در انتظار بازخورد مربی
              </span>
            </div>

            <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  یادآوری‌های تمدید
                </span>
                <CalendarClock className="w-5 h-5 text-warning" aria-hidden="true" />
              </div>
              <span className="font-headline text-headline-lg text-warning tabular-nums">
                {toPersianDigits(expiringCount)} اشتراک
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                نیازمند ارسال لینک پرداخت
              </span>
            </div>
          </section>

          {/* Asymmetric Grid: Today's Schedule + Photo Review & Reminders */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <section className="xl:col-span-7 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
              <header className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  نوبت‌های رزروشده امروز
                </h2>
                <Link
                  href="/coach/schedule"
                  className="font-label text-label-lg text-light-primary hover:underline"
                >
                  مدیریت کامل زمان‌بندی
                </Link>
              </header>

              <div className="flex flex-col gap-3">
                {todaySlots.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant py-6 text-center">
                    نوبتی با این عبارت یافت نشد.
                  </p>
                ) : (
                  todaySlots.map((slot) => {
                    const athlete = athletes.find((a) => a.id === slot.athleteId);
                    return (
                      <div
                        key={slot.id}
                        className="bg-light-surface-container-low rounded-lg p-4 flex flex-wrap items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          {athlete?.avatar ? (
                            <AvaImage
                              src={athlete.avatar}
                              alt={athlete.name}
                              fallbackType="avatar"
                              className="w-10 h-10 rounded-full object-cover shrink-0"
                            />
                          ) : (
                            <span
                              className={`w-10 h-10 rounded-full flex items-center justify-center font-title text-title-md shrink-0 ${
                                slot.athleteId === 'ali'
                                  ? 'bg-light-primary text-light-on-primary'
                                  : 'bg-light-surface-container-high text-light-on-surface'
                              }`}
                            >
                              {athlete?.initial ?? 'گ'}
                            </span>
                          )}
                          <div className="flex flex-col">
                            <span className="font-title text-title-md text-light-on-surface">
                              {slot.athleteName ?? slot.title}
                            </span>
                            <span className="font-body text-body-md text-light-on-surface-variant">
                              {slot.athleteName ? `${slot.title} • ${slot.location}` : `${slot.location} • ${toPersianDigits(slot.capacityBooked)} از ${toPersianDigits(slot.capacityTotal)} نفر`}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-mono-md text-light-primary tabular-nums">
                            {slot.timeRange.split(' - ')[0]}
                          </span>
                          {slot.status === 'pending' ? (
                            <button
                              type="button"
                              onClick={() => approveSlot(slot.id)}
                              className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
                            >
                              تایید نوبت
                            </button>
                          ) : slot.status === 'confirmed' ? (
                            <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                              تایید شده
                            </span>
                          ) : (
                            <span className="px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-on-surface-variant font-label text-label-sm tabular-nums">
                              {toPersianDigits(slot.capacityTotal - slot.capacityBooked)} ظرفیت آزاد
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            <div className="xl:col-span-5 flex flex-col gap-6">
              {/* Photo Check-in Preview */}
              <section className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
                <header className="flex items-center justify-between">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    آخرین عکس ارسالی ورزشکار
                  </h2>
                  <Link
                    href="/coach/messages"
                    className="font-label text-label-sm text-light-primary hover:underline"
                  >
                    باز کردن چت
                  </Link>
                </header>
                <div className="bg-light-surface-container-low rounded-lg p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-title-md text-light-on-surface">
                      سارا محمدی • نمای تمرین
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      {latestPhotoMsg?.timestamp ?? '۱۶:۴۰'}
                    </span>
                  </div>
                  <AvaImage
                    src={latestPhotoMsg?.imageUrl ?? AVA_IMAGES.progressPhoto1}
                    alt="عکس ارسالی ورزشکار"
                    className="w-full h-36 object-cover rounded"
                  />
                  <Link
                    href="/coach/messages"
                    className="w-full text-center py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
                  >
                    ارسال بازخورد در چت
                  </Link>
                </div>
              </section>

              {/* Renewal Reminders Quick Box */}
              <section className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
                <header className="flex items-center justify-between">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    یادآوری تمدید اشتراک
                  </h2>
                  <Link
                    href="/coach/reminders"
                    className="font-label text-label-sm text-light-primary hover:underline"
                  >
                    مشاهده همه
                  </Link>
                </header>
                <div className="bg-light-surface-container-low rounded-lg p-3.5 flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-label text-label-lg text-light-on-surface">
                      {sarah.name}
                    </span>
                    <span className="font-label text-label-sm text-warning tabular-nums">
                      {toPersianDigits(sarah.gymDaysLeft)} روز تا پایان اشتراک
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => sendReminder(sarah.id, 'sms')}
                    className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors ${
                      sarah.reminderSent
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'bg-warning-container text-on-warning-container hover:opacity-90'
                    }`}
                  >
                    {sarah.reminderSent ? 'یادآور ارسال شد ✓' : 'ارسال یادآور'}
                  </button>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
