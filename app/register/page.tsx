'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Smartphone } from 'lucide-react';
import { AVA_IMAGES } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from '@/components/AvaImage';

const TRAINING_GOALS = [
  { id: 'fatloss', label: 'کاهش وزن و چربی‌سوزی' },
  { id: 'strength', label: 'افزایش حجم و قدرت' },
  { id: 'corrective', label: 'تناسب اندام و اصلاحی' },
] as const;

export default function RegisterPage() {
  const router = useRouter();
  const { registerAthlete } = useGym();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedGoal, setSelectedGoal] = useState<string>(TRAINING_GOALS[0].label);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerAthlete({ name, phone, goal: selectedGoal });
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 bg-light-surface text-light-on-surface">
      {/* Minimal Auth Header */}
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <AvaImage
            src={AVA_IMAGES.logo}
            alt="لوگوتایپ باشگاه آوا"
            className="h-11 w-11 rounded object-cover shrink-0"
          />
          <span className="font-headline text-headline-md text-light-on-surface">باشگاه آوا</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high font-label text-label-lg transition-colors duration-state-change"
        >
          <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          <span>بازگشت به صفحه اصلی</span>
        </Link>
      </header>

      {/* Centered Register Card */}
      <main className="flex-1 flex items-center justify-center py-8">
        <article className="w-full max-w-lg bg-light-surface-container-lowest rounded-lg p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col gap-2 text-center">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              ثبت‌نام هنرجوی جدید
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              پروفایل ورزشی خود را بسازید و اولین نوبت تمرینی را با مربی هماهنگ کنید.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">
                  نام و نام خانوادگی
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: سارا محمدی"
                  className="w-full rounded px-4 py-3 bg-light-surface-container-low border-0 text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-state-change"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">شماره موبایل</span>
                <div className="relative flex items-center">
                  <Smartphone
                    className="w-5 h-5 absolute right-3.5 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09123456789"
                    className="w-full rounded pr-11 pl-4 py-3 bg-light-surface-container-low border-0 text-right text-light-on-surface placeholder:text-light-on-surface-variant font-mono text-mono-md tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-state-change"
                  />
                </div>
              </label>
            </div>

            {/* Training Goal Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-light-on-surface">هدف تمرینی اصلی</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-label="هدف تمرینی اصلی">
                {TRAINING_GOALS.map((goal) => {
                  const active = selectedGoal === goal.label;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedGoal(goal.label)}
                      className={`px-3 py-2.5 rounded-full font-label text-label-sm transition-colors duration-state-change ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high'
                      }`}
                    >
                      {goal.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-light-on-surface">انتخاب رمز عبور</span>
              <div className="relative flex items-center">
                <Lock
                  className="w-5 h-5 absolute right-3.5 text-light-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="حداقل ۸ کاراکتر"
                  className="w-full rounded pr-11 pl-11 py-3 bg-light-surface-container-low border-0 text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-state-change"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="نمایش یا مخفی کردن رمز عبور"
                  className="absolute left-3 text-light-on-surface-variant hover:text-light-on-surface p-1 rounded-full"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="rounded text-light-primary focus:ring-light-primary bg-light-surface-container-low border-light-outline-variant"
              />
              <span className="font-body text-body-md text-light-on-surface-variant">
                قوانین و مقررات باشگاه ورزشی آوا را مطالعه کرده و می‌پذیرم.
              </span>
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
            >
              ایجاد حساب کاربری و ورود
            </button>
          </form>

          <footer className="pt-4 border-t border-light-outline-variant/40 text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              قبلاً ثبت‌نام کرده‌اید؟
              <Link
                href="/login"
                className="font-label text-label-lg text-light-primary hover:underline mr-1"
              >
                ورود به حساب کاربری
              </Link>
            </p>
          </footer>
        </article>
      </main>

      <footer className="text-center py-2">
        <p className="font-label text-label-sm text-light-on-surface-variant">
          باشگاه ورزشی آوا • تمامی حقوق محفوظ است
        </p>
      </footer>
    </div>
  );
}
