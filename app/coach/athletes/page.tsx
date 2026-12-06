'use client';

import { useState } from 'react';
import { toPersianDigits } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from '@/components/AvaImage';
import { CoachSidebar } from '@/components/CoachSidebar';

export default function CoachAthletesPage() {
  const { athletes, saveAthleteProgram } = useGym();
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>(athletes[0]?.id ?? 'sarah');
  const [exerciseTitle, setExerciseTitle] = useState('اسکوات کامل با هالتر');
  const [sets, setSets] = useState('4');
  const [reps, setReps] = useState('10');
  const [nextReminderDate, setNextReminderDate] = useState('۱۴۰۴/۰۹/۲۱');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSelectAthlete = (athleteId: string) => {
    setSelectedAthleteId(athleteId);
    const found = athletes.find((a) => a.id === athleteId);
    if (found) {
      setNextReminderDate(found.nextReminderDate);
      if (found.workouts[0]) {
        setExerciseTitle(found.workouts[0].exerciseTitle);
        setSets(String(found.workouts[0].sets));
        setReps(String(found.workouts[0].reps));
      }
    }
    setSavedSuccess(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveAthleteProgram({
      athleteId: selectedAthleteId,
      exerciseTitle: exerciseTitle.trim() || 'اسکوات کامل با هالتر',
      sets: Number(sets) || 4,
      reps: Number(reps) || 10,
      nextReminderDate: nextReminderDate.trim() || '۱۴۰۴/۰۹/۲۱',
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col lg:flex-row">
      <CoachSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant/40 px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex flex-col">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              ورزشکاران و تنظیم برنامه‌های تمرینی
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              مدیریت پرونده اعضا، وضعیت اشتراک و ثبت برنامه تمرینی اختصاصی
            </span>
          </div>
        </header>

        <main className="p-6 lg:p-8 flex-1 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Athletes Roster (7 cols) */}
          <section className="xl:col-span-7 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
            <h2 className="font-title text-title-lg text-light-on-surface">لیست اعضای باشگاه</h2>
            <div className="flex flex-col gap-3">
              {athletes.map((athlete) => {
                const active = athlete.id === selectedAthleteId;
                return (
                  <button
                    key={athlete.id}
                    type="button"
                    onClick={() => handleSelectAthlete(athlete.id)}
                    className={`w-full text-right rounded-lg p-4 flex flex-wrap items-center justify-between gap-4 transition-colors ${
                      active
                        ? 'bg-light-surface-container-high ring-2 ring-light-primary/30'
                        : 'bg-light-surface-container-low hover:bg-light-surface-container'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {athlete.avatar ? (
                        <AvaImage
                          src={athlete.avatar}
                          alt={athlete.name}
                          fallbackType="avatar"
                          className="w-11 h-11 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <span
                          className={`w-11 h-11 rounded-full flex items-center justify-center font-title text-title-md shrink-0 ${
                            athlete.id === 'ali'
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container-high text-light-on-surface'
                          }`}
                        >
                          {athlete.initial}
                        </span>
                      )}
                      <div>
                        <span className="font-title text-title-md text-light-on-surface block">
                          {athlete.name}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {athlete.programName} • {athlete.weekProgress} ({toPersianDigits(athlete.workouts.length)} حرکت)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {athlete.gymDaysLeft <= 3 ? (
                        <span className="px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm tabular-nums">
                          باشگاه: {toPersianDigits(athlete.gymDaysLeft)} روز مانده
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                          باشگاه: فعال
                        </span>
                      )}

                      {athlete.animationActive ? (
                        <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                          انیمیشن: فعال
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-light-surface-container-high text-light-on-surface-variant font-label text-label-sm">
                          انیمیشن: غیرفعال
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Program Editor Form (5 cols) */}
          <aside className="xl:col-span-5 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
            <h2 className="font-title text-title-lg text-light-on-surface">
              تنظیم و ارسال برنامه تمرینی
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">انتخاب ورزشکار</span>
                <select
                  value={selectedAthleteId}
                  onChange={(e) => handleSelectAthlete(e.target.value)}
                  className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                >
                  {athletes.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">عنوان حرکت اصلی</span>
                <input
                  type="text"
                  required
                  value={exerciseTitle}
                  onChange={(e) => setExerciseTitle(e.target.value)}
                  className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">تعداد ست</span>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={sets}
                    onChange={(e) => setSets(e.target.value)}
                    className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">تکرار در هر ست</span>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={reps}
                    onChange={(e) => setReps(e.target.value)}
                    className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  تاریخ یادآور تمدید برنامه بعدی
                </span>
                <input
                  type="text"
                  value={nextReminderDate}
                  onChange={(e) => setNextReminderDate(e.target.value)}
                  className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>

              <button
                type="submit"
                className={`w-full py-3 rounded-full font-label text-label-lg transition-colors ${
                  savedSuccess
                    ? 'bg-success text-on-success'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                }`}
              >
                {savedSuccess ? 'برنامه با موفقیت ارسال شد ✓' : 'ذخیره و ارسال به پنل ورزشکار'}
              </button>
            </form>
          </aside>
        </main>
      </div>
    </div>
  );
}
