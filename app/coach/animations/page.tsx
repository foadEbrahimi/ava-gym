'use client';

import { useState } from 'react';
import { EXERCISE_ANIMATIONS, toPersianDigits } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from '@/components/AvaImage';
import { CoachSidebar } from '@/components/CoachSidebar';

const CATEGORIES = ['همه حرکات', 'پایین‌تنه', 'بالاتنه', 'حرکات اصلاحی'] as const;

export default function CoachAnimationsPage() {
  const { athletes, assignAnimationToAthlete, sendMessage } = useGym();
  const [selectedCategory, setSelectedCategory] = useState<string>('همه حرکات');
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>(athletes[0]?.id ?? 'sarah');
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({});

  const selectedAthlete = athletes.find((a) => a.id === selectedAthleteId) ?? athletes[0];
  const animSubsCount = athletes.filter((a) => a.animationActive).length + 16;

  const filteredAnimations =
    selectedCategory === 'همه حرکات'
      ? EXERCISE_ANIMATIONS
      : EXERCISE_ANIMATIONS.filter((a) => a.category === selectedCategory);

  const handleAction = (animId: string, title: string, isLockedForAthlete: boolean) => {
    if (isLockedForAthlete) {
      sendMessage({
        athleteId: selectedAthlete.id,
        sender: 'coach',
        text: `پیشنهاد فعال‌سازی پکیج انیمیشن حرکت «${title}» برای دسترسی کامل به زوایای ۳۶۰ درجه و نکات تنفسی ارسال شد.`,
      });
    } else {
      assignAnimationToAthlete(selectedAthlete.id, title, animId);
    }
    setCompletedIds((prev) => ({ ...prev, [`${selectedAthlete.id}-${animId}`]: true }));
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col lg:flex-row">
      <CoachSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant/40 px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex flex-col">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              کتابخانه انیمیشن حرکات و اشتراک جداگانه
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              تخصیص انیمیشن‌های آموزشی به برنامه ورزشکاران و بررسی وضعیت اشتراک انیمیشن
            </span>
          </div>
          <span className="px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums whitespace-nowrap">
            {toPersianDigits(animSubsCount)} عضو دارای اشتراک انیمیشن
          </span>
        </header>

        <main className="p-6 lg:p-8 flex-1 flex flex-col gap-6">
          {/* Filter Bar */}
          <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                const label = cat === 'همه حرکات' ? 'همه حرکات (۱۸۰)' : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full font-label text-label-lg shrink-0 whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
                تخصیص برای:
              </span>
              <select
                value={selectedAthlete.id}
                onChange={(e) => setSelectedAthleteId(e.target.value)}
                className="rounded-full px-4 py-2 bg-light-surface-container-lowest border-0 shadow-sm font-label text-label-lg text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
              >
                {athletes.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} (اشتراک انیمیشن: {a.animationActive ? 'فعال' : 'غیرفعال'})
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Animations Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredAnimations.map((anim) => {
              const key = `${selectedAthlete.id}-${anim.id}`;
              const isDone = completedIds[key];
              const isProposal = !anim.isFree && !selectedAthlete.animationActive;
              return (
                <article
                  key={anim.id}
                  className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <AvaImage
                      src={anim.image}
                      alt={anim.title}
                      className="w-full h-44 object-cover rounded"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-title text-title-md text-light-on-surface">
                        {anim.title}
                      </h2>
                      {anim.isFree ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0">
                          رایگان
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm shrink-0">
                          پکیج انیمیشن
                        </span>
                      )}
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {anim.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAction(anim.id, anim.title, isProposal)}
                    className={`w-full py-2.5 rounded-full font-label text-label-lg transition-colors ${
                      isDone
                        ? 'bg-success text-on-success'
                        : isProposal
                          ? 'bg-light-secondary text-light-on-secondary hover:opacity-90'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                    }`}
                  >
                    {isDone
                      ? 'انجام شد ✓'
                      : isProposal
                        ? 'ارسال پیشنهاد خرید اشتراک'
                        : 'افزودن به برنامه ورزشکار'}
                  </button>
                </article>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
}
