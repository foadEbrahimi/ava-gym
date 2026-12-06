'use client';

import { useRef, useState } from 'react';
import { Plus, Users } from 'lucide-react';
import { SCHEDULE_DAYS, toPersianDigits } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from '@/components/AvaImage';
import { CoachSidebar } from '@/components/CoachSidebar';

export default function CoachSchedulePage() {
  const { slots, athletes, approveSlot, addTimeSlot } = useGym();
  const [selectedDay, setSelectedDay] = useState<string>(SCHEDULE_DAYS[0]);
  const [title, setTitle] = useState('');
  const [timeRange, setTimeRange] = useState('21:30');
  const [capacity, setCapacity] = useState('4');
  const [location, setLocation] = useState('سالن اصلی (A)');
  const [addedNotice, setAddedNotice] = useState(false);

  const titleInputRef = useRef<HTMLInputElement>(null);

  const daySlots = slots.filter((s) => s.day === selectedDay);

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    addTimeSlot({
      day: selectedDay,
      title: title || 'سانس تمرینی جدید',
      timeRange,
      capacity: Number(capacity) || 4,
      location,
    });
    setTitle('');
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col lg:flex-row">
      <CoachSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant/40 px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex flex-col">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              نوبت‌دهی و زمان‌بندی باشگاه
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              مدیریت سانس‌های هفتگی، ظرفیت سالن‌ها و تایید نوبت ورزشکاران
            </span>
          </div>
          <button
            type="button"
            onClick={() => titleInputRef.current?.focus()}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shrink-0 whitespace-nowrap"
          >
            <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>تعریف سانس جدید</span>
          </button>
        </header>

        <main className="p-6 lg:p-8 flex-1 flex flex-col gap-6">
          {/* Day Selector Pills */}
          <section className="flex items-center gap-2 overflow-x-auto pb-1">
            {SCHEDULE_DAYS.map((day) => {
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`px-5 py-2.5 rounded-full font-label text-label-lg shrink-0 whitespace-nowrap transition-colors duration-state-change ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Time Slots & Bookings (8 cols) */}
            <section className="xl:col-span-8 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-5">
              <header className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  جدول سانس‌ها و نوبت‌های {selectedDay}
                </h2>
                <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">
                  {toPersianDigits(daySlots.length)} سانس فعال
                </span>
              </header>

              <div className="flex flex-col gap-3">
                {daySlots.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant py-8 text-center">
                    برای این روز هنوز سانسی ثبت نشده است. از فرم مقابل یک سانس جدید اضافه کنید.
                  </p>
                ) : (
                  daySlots.map((slot) => {
                    const athlete = athletes.find((a) => a.id === slot.athleteId);
                    const freeSpots = Math.max(0, slot.capacityTotal - slot.capacityBooked);
                    return (
                      <div
                        key={slot.id}
                        className="bg-light-surface-container-low rounded-lg p-4 flex flex-wrap items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          {slot.type === 'group' ? (
                            <span className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                              <Users className="w-5 h-5" aria-hidden="true" />
                            </span>
                          ) : athlete?.avatar ? (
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
                              {athlete?.initial ?? 'س'}
                            </span>
                          )}
                          <div className="flex flex-col">
                            <span className="font-title text-title-md text-light-on-surface">
                              {slot.athleteName
                                ? `${slot.title} • ${slot.athleteName}`
                                : slot.title}
                            </span>
                            <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                              {slot.type === 'group'
                                ? `${toPersianDigits(slot.capacityBooked)} از ${toPersianDigits(slot.capacityTotal)} نفر ثبت‌نام شده • ${slot.location}`
                                : slot.status === 'pending'
                                  ? `درخواست رزرو آنلاین • ${slot.location}`
                                  : `${slot.type === 'assessment' ? 'تست آنالیز بدن' : 'سانس خصوصی'} • ${slot.location}`}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-mono text-mono-md text-light-primary tabular-nums">
                            {slot.timeRange}
                          </span>
                          {slot.status === 'pending' ? (
                            <button
                              type="button"
                              onClick={() => approveSlot(slot.id)}
                              className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
                            >
                              تایید نوبت
                            </button>
                          ) : slot.status === 'confirmed' ? (
                            <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                              تایید شده
                            </span>
                          ) : (
                            <span className="px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-on-surface-variant font-label text-label-sm tabular-nums">
                              {toPersianDigits(freeSpots)} ظرفیت آزاد
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            {/* Create New Time Slot Form (4 cols) */}
            <aside className="xl:col-span-4 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
              <h2 className="font-title text-title-lg text-light-on-surface">
                افزودن سانس جدید به تقویم
              </h2>
              <form onSubmit={handleAddSlot} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    عنوان جلسه یا کلاس
                  </span>
                  <input
                    ref={titleInputRef}
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="مثلاً: تمرین تخصصی پا"
                    className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-light-on-surface">ساعت شروع</span>
                    <input
                      type="text"
                      dir="ltr"
                      value={timeRange}
                      onChange={(e) => setTimeRange(e.target.value)}
                      className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-light-on-surface">
                      ظرفیت (نفر)
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={capacity}
                      onChange={(e) => setCapacity(e.target.value)}
                      className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">محل برگزاری</span>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                  >
                    <option value="سالن اصلی (A)">سالن اصلی (A)</option>
                    <option value="سالن گروهی (B)">سالن گروهی (B)</option>
                    <option value="اتاق ارزیابی و سنجش">اتاق ارزیابی و سنجش</option>
                    <option value="سالن آرامش">سالن آرامش</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  ثبت در برنامه زمان‌بندی
                </button>
                {addedNotice && (
                  <p className="font-label text-label-sm text-success text-center">
                    سانس جدید با موفقیت به تقویم {selectedDay} اضافه شد ✓
                  </p>
                )}
              </form>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
