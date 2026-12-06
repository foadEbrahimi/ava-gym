'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  BellRing,
  Calendar,
  Camera,
  CheckCircle2,
  Dumbbell,
  PlayCircle,
  Send,
} from 'lucide-react';
import { AVA_IMAGES, SCHEDULE_DAYS, toPersianDigits } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AthleteHeader } from '@/components/AthleteHeader';
import { AvaImage } from '@/components/AvaImage';

export default function AthleteDashboardPage() {
  const {
    currentAthlete,
    slots,
    messages,
    bookSlot,
    cancelSlotBooking,
    sendMessage,
  } = useGym();

  const [selectedDay, setSelectedDay] = useState<string>(SCHEDULE_DAYS[0]);
  const [chatText, setChatText] = useState('');

  const daySlots = slots.filter((s) => s.day === selectedDay);
  const athleteMessages = messages.filter((m) => m.athleteId === currentAthlete.id);
  const myBookingsCount = slots.filter((s) => s.athleteId === currentAthlete.id).length;

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatText.trim();
    if (!trimmed) return;
    sendMessage({
      athleteId: currentAthlete.id,
      sender: 'athlete',
      text: trimmed,
    });
    setChatText('');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      sendMessage({
        athleteId: currentAthlete.id,
        sender: 'athlete',
        text: 'سلام مربی، عکس جدید فرم اجرا و پیشرفت تمرین امروز را ارسال کردم.',
        imageUrl: result,
        imageAlt: file.name,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <AthleteHeader />

      <main className="max-w-7xl w-full mx-auto px-6 py-8 flex-1 flex flex-col gap-6">
        {/* Welcome & Renewal Alert */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {currentAthlete.avatar ? (
              <AvaImage
                src={currentAthlete.avatar}
                alt={currentAthlete.name}
                fallbackType="avatar"
                className="w-14 h-14 rounded-full object-cover shrink-0"
              />
            ) : (
              <span className="w-14 h-14 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-headline-md shrink-0">
                {currentAthlete.initial}
              </span>
            )}
            <div className="flex flex-col gap-0.5">
              <h1 className="font-headline text-headline-md text-light-on-surface">
                سلام {currentAthlete.name} عزیز
              </h1>
              <span className="font-body text-body-md text-light-on-surface-variant">
                {currentAthlete.programName} • {currentAthlete.weekProgress} • هدف: {currentAthlete.goal}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/exercise-animations"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-highest transition-colors"
            >
              <PlayCircle className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              <span>کتابخانه انیمیشن حرکات</span>
            </Link>
            <Link
              href="/subscription-payment"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              <span>تمدید اشتراک / پرداخت</span>
            </Link>
          </div>
        </div>

        {/* Smart Renewal Reminder Banner */}
        {(currentAthlete.gymDaysLeft <= 3 ||
          currentAthlete.reminderSent ||
          currentAthlete.paymentLinkSent) && (
          <div className="rounded-lg bg-warning-container text-on-warning-container p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BellRing className="w-5 h-5 shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-title text-title-md">
                  یادآور تمدید اشتراک و برنامه تمرینی
                </span>
                <span className="font-body text-body-md tabular-nums">
                  تنها {toPersianDigits(currentAthlete.gymDaysLeft)} روز تا پایان اشتراک فعلی شما باقی مانده است (تاریخ یادآور: {currentAthlete.nextReminderDate}).
                </span>
              </div>
            </div>
            <Link
              href="/subscription-payment"
              className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              تمدید آنلاین شاپرک
            </Link>
          </div>
        )}

        {/* Summary KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              وضعیت عضویت باشگاه
            </span>
            <span className="font-headline text-headline-md text-light-primary tabular-nums">
              {toPersianDigits(currentAthlete.gymDaysLeft)} روز مانده
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {currentAthlete.gymDaysLeft <= 3 ? 'نیازمند تمدید' : 'عضویت فعال'}
            </span>
          </div>

          <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              اشتراک انیمیشن حرکات
            </span>
            <span className="font-headline text-headline-md text-light-secondary">
              {currentAthlete.animationActive ? 'فعال' : 'غیرفعال'}
            </span>
            <Link
              href="/subscription-payment?plan=animation"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              {currentAthlete.animationActive ? 'مشاهده پکیج ۱۸۰ حرکت' : 'فعال‌سازی با ۴۹۰,۰۰۰ تومان'}
            </Link>
          </div>

          <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              حرکات برنامه من
            </span>
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {toPersianDigits(currentAthlete.workouts.length)} حرکت
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              تنظیم‌شده توسط مربی
            </span>
          </div>

          <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              نوبت‌های رزروشده
            </span>
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {toPersianDigits(myBookingsCount)} سانس
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              هفته جاری
            </span>
          </div>
        </section>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left/Right Main Column: Booking + My Workout Program (7 cols) */}
          <div className="xl:col-span-7 flex flex-col gap-6">
            {/* Slot Booking Section */}
            <section className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-5">
              <header className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-light-primary" aria-hidden="true" />
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    رزرو آنلاین سانس‌های تمرینی
                  </h2>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  انتخاب روز و ثبت یا لغو نوبت
                </span>
              </header>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {SCHEDULE_DAYS.map((day) => {
                  const active = selectedDay === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={`px-4 py-2 rounded-full font-label text-label-sm shrink-0 whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3">
                {daySlots.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant py-6 text-center">
                    برای این روز هنوز سانس فعالی تعریف نشده است.
                  </p>
                ) : (
                  daySlots.map((slot) => {
                    const isMine = slot.athleteId === currentAthlete.id;
                    const freeSpots = Math.max(0, slot.capacityTotal - slot.capacityBooked);
                    const canBook =
                      !isMine &&
                      ((slot.type === 'group' && freeSpots > 0) ||
                        (slot.type !== 'group' && slot.status === 'open'));

                    return (
                      <div
                        key={slot.id}
                        className="bg-light-surface-container-low rounded-lg p-4 flex flex-wrap items-center justify-between gap-4"
                      >
                        <div className="flex flex-col gap-1">
                          <span className="font-title text-title-md text-light-on-surface">
                            {slot.title}
                          </span>
                          <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                            {slot.location} •{' '}
                            {slot.type === 'group'
                              ? `${toPersianDigits(freeSpots)} ظرفیت آزاد از ${toPersianDigits(slot.capacityTotal)} نفر`
                              : isMine
                                ? slot.status === 'confirmed'
                                  ? 'تاییدشده توسط مربی'
                                  : 'در انتظار تایید مربی'
                                : slot.athleteName
                                  ? `رزروشده توسط ${slot.athleteName}`
                                  : 'سانس خصوصی آزاد'}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-mono text-mono-md text-light-primary tabular-nums">
                            {slot.timeRange}
                          </span>
                          {isMine ? (
                            <button
                              type="button"
                              onClick={() => cancelSlotBooking(slot.id, currentAthlete.id)}
                              className="px-4 py-1.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm hover:opacity-90 transition-opacity"
                            >
                              لغو نوبت
                            </button>
                          ) : canBook ? (
                            <button
                              type="button"
                              onClick={() => bookSlot(slot.id, currentAthlete.id)}
                              className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
                            >
                              رزرو نوبت
                            </button>
                          ) : (
                            <span className="px-3 py-1 rounded-full bg-light-surface-container-high text-light-on-surface-variant font-label text-label-sm">
                              تکمیل
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            {/* Assigned Workout Program */}
            <section className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
              <header className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    برنامه تمرینی اختصاصی من
                  </h2>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  یادآور برنامه بعدی: {currentAthlete.nextReminderDate}
                </span>
              </header>

              <div className="flex flex-col gap-3">
                {currentAthlete.workouts.map((item) => (
                  <div
                    key={item.id}
                    className="bg-light-surface-container-low rounded-lg p-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                      <div className="flex flex-col">
                        <span className="font-title text-title-md text-light-on-surface">
                          {item.exerciseTitle}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {item.notes ?? 'اجرای کنترل‌شده طبق الگوی استاندارد'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-md tabular-nums">
                        {toPersianDigits(item.sets)} × {toPersianDigits(item.reps)}
                      </span>
                      <Link
                        href={
                          item.animationId
                            ? `/exercise-animations?focus=${item.animationId}`
                            : '/exercise-animations'
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:opacity-90"
                      >
                        <PlayCircle className="w-4 h-4" aria-hidden="true" />
                        <span>انیمیشن</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Direct Coach Chat & Photo Exchange (5 cols) */}
          <section className="xl:col-span-5 bg-light-surface-container-lowest rounded-lg shadow-sm flex flex-col justify-between overflow-hidden min-h-[560px]">
            <header className="px-5 py-4 border-b border-light-outline-variant/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <AvaImage
                  src={AVA_IMAGES.coachAmir}
                  alt="امیرحسین رضایی"
                  fallbackType="avatar"
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <div className="flex flex-col">
                  <h2 className="font-title text-title-md text-light-on-surface">
                    امیرحسین رضایی
                  </h2>
                  <span className="font-label text-label-sm text-light-secondary">
                    سرمربی • بررسی فرم و پاسخ مستقیم
                  </span>
                </div>
              </div>
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm cursor-pointer hover:opacity-90 whitespace-nowrap">
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>ارسال عکس</span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </header>

            <div className="p-5 flex flex-col gap-3.5 bg-light-surface-container-low/50 flex-1 overflow-y-auto max-h-[430px]">
              {athleteMessages.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant text-center my-auto">
                  سوال تمرینی یا عکس فرم اجرای حرکات خود را برای مربی ارسال کنید.
                </p>
              ) : (
                athleteMessages.map((msg) =>
                  msg.sender === 'athlete' ? (
                    <div key={msg.id} className="flex flex-col gap-1 max-w-sm self-end">
                      <div className="bg-light-primary text-light-on-primary rounded-lg p-3.5 flex flex-col gap-2">
                        <p className="font-body text-body-md">{msg.text}</p>
                        {msg.imageUrl && (
                          <AvaImage
                            src={msg.imageUrl}
                            alt={msg.imageAlt ?? 'عکس پیشرفت'}
                            className="w-full h-36 object-cover rounded"
                          />
                        )}
                        <span className="font-label text-label-sm opacity-90 tabular-nums">
                          {msg.timestamp} • شما
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="flex flex-col gap-1 max-w-sm self-start">
                      <div className="bg-light-surface-container-lowest rounded-lg p-3.5 shadow-sm flex flex-col gap-2">
                        <p className="font-body text-body-md text-light-on-surface">{msg.text}</p>
                        {msg.imageUrl && (
                          <AvaImage
                            src={msg.imageUrl}
                            alt={msg.imageAlt ?? 'الگوی ارسالی مربی'}
                            className="w-full h-36 object-cover rounded"
                          />
                        )}
                        <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                          {msg.timestamp} • سرمربی
                        </span>
                      </div>
                    </div>
                  )
                )
              )}
            </div>

            <form
              onSubmit={handleChatSubmit}
              className="p-4 border-t border-light-outline-variant/40 flex items-center gap-2.5 bg-light-surface-container-lowest"
            >
              <input
                type="text"
                value={chatText}
                onChange={(e) => setChatText(e.target.value)}
                placeholder="پیام خود را برای مربی بنویسید..."
                className="flex-1 rounded-full px-4 py-2.5 bg-light-surface-container-low border-0 text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
              <button
                type="submit"
                aria-label="ارسال پیام"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
