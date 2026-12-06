'use client';

import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { CheckCircle2, Lock, PlayCircle, Wind, AlertTriangle, X } from 'lucide-react';
import { EXERCISE_ANIMATIONS, ExerciseAnimation } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AthleteHeader } from '@/components/AthleteHeader';
import { AvaImage } from '@/components/AvaImage';

const CATEGORIES = ['همه حرکات', 'پایین‌تنه', 'بالاتنه', 'حرکات اصلاحی'] as const;

function ExerciseAnimationsContent() {
  const { currentAthlete } = useGym();
  const searchParams = useSearchParams();
  const focusId = searchParams.get('focus');

  const [selectedCategory, setSelectedCategory] = useState<string>('همه حرکات');
  const [manualExercise, setManualExercise] = useState<ExerciseAnimation | null>(null);
  const [dismissedFocus, setDismissedFocus] = useState(false);

  const focusedExercise =
    !dismissedFocus && focusId
      ? EXERCISE_ANIMATIONS.find(
          (e) => e.id === focusId && (e.isFree || currentAthlete.animationActive)
        ) ?? null
      : null;

  const activeExercise = manualExercise ?? focusedExercise;

  const closeExerciseModal = () => {
    setManualExercise(null);
    setDismissedFocus(true);
  };

  const filtered =
    selectedCategory === 'همه حرکات'
      ? EXERCISE_ANIMATIONS
      : EXERCISE_ANIMATIONS.filter((a) => a.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <AthleteHeader />

      <main className="max-w-7xl w-full mx-auto px-6 py-8 flex-1 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              کتابخانه انیمیشن سه‌بعدی حرکات ورزشی
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              آموزش دقیق فرم اجرای حرکات همراه با آناتومی عضلات هدف، الگوی تنفس و خطاهای رایج.
            </p>
          </div>

          {currentAthlete.animationActive ? (
            <span className="px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm self-start whitespace-nowrap">
              اشتراک انیمیشن شما فعال است ✓
            </span>
          ) : (
            <Link
              href="/subscription-payment?plan=animation"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors self-start whitespace-nowrap"
            >
              <span>فعال‌سازی پکیج کامل (۴۹۰,۰۰۰ تومان)</span>
            </Link>
          )}
        </div>

        {/* Category Filter Tabs */}
        <section className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-label text-label-lg shrink-0 whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                }`}
              >
                {cat === 'همه حرکات' ? 'همه حرکات (۱۸۰)' : cat}
              </button>
            );
          })}
        </section>

        {/* Animations Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((anim) => {
            const unlocked = anim.isFree || currentAthlete.animationActive;
            return (
              <article
                key={anim.id}
                className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <div className="relative overflow-hidden rounded">
                    <AvaImage
                      src={anim.image}
                      alt={anim.title}
                      className={`w-full h-48 object-cover transition-transform duration-300 ${
                        unlocked ? 'hover:scale-105' : 'opacity-70 grayscale-[30%]'
                      }`}
                    />
                    {!unlocked && (
                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm shadow-sm">
                          <Lock className="w-4 h-4 text-warning" aria-hidden="true" />
                          <span>نیازمند اشتراک انیمیشن</span>
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-title text-title-md text-light-on-surface">{anim.title}</h2>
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
                    {anim.targetMuscles} • {anim.category}
                  </p>
                </div>

                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => setManualExercise(anim)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
                  >
                    <PlayCircle className="w-5 h-5" aria-hidden="true" />
                    <span>مشاهده انیمیشن و نکات اجرا</span>
                  </button>
                ) : (
                  <Link
                    href="/subscription-payment?plan=animation"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-highest transition-colors"
                  >
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    <span>فعال‌سازی اشتراک انیمیشن</span>
                  </Link>
                )}
              </article>
            );
          })}
        </section>
      </main>

      {/* Interactive Motion Guide Modal */}
      {activeExercise && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-exercise-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.18 }}
            className="bg-light-surface-container-lowest rounded-xl max-w-2xl w-full p-6 shadow-xl flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2
                  id="modal-exercise-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {activeExercise.title}
                </h2>
                <span className="font-label text-label-sm text-light-secondary">
                  {activeExercise.category} • {activeExercise.targetMuscles}
                </span>
              </div>
              <button
                type="button"
                onClick={closeExerciseModal}
                aria-label="بستن پنجره"
                className="p-2 rounded-full bg-light-surface-container-low hover:bg-light-surface-container-high"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-lg overflow-hidden bg-light-surface-container-low">
              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
              >
                <AvaImage
                  src={activeExercise.image}
                  alt={activeExercise.title}
                  className="w-full h-64 object-cover"
                />
              </motion.div>
              <div className="px-4 py-2.5 bg-light-surface-container text-light-on-surface font-label text-label-sm flex items-center justify-between">
                <span>پخش حلقه آموزشی فرم صحیح حرکت</span>
                <span className="text-light-primary">زاویه روبرو و پهلو</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-light-on-surface">
                مراحل اجرای استاندارد
              </h3>
              <ul className="flex flex-col gap-2">
                {activeExercise.cues.map((cue) => (
                  <li key={cue} className="flex items-start gap-2 font-body text-body-md text-light-on-surface">
                    <CheckCircle2 className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{cue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg bg-light-surface-container-low p-4 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 font-title text-title-md text-light-primary">
                  <Wind className="w-4 h-4" aria-hidden="true" />
                  <span>الگوی تنفس</span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {activeExercise.breathing}
                </p>
              </div>

              <div className="rounded-lg bg-warning-container/60 p-4 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 font-title text-title-md text-on-warning-container">
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  <span>خطاهای رایج</span>
                </div>
                <ul className="flex flex-col gap-1 font-body text-body-md text-on-warning-container">
                  {activeExercise.mistakes.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default function ExerciseAnimationsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-light-surface" />}>
      <ExerciseAnimationsContent />
    </Suspense>
  );
}
