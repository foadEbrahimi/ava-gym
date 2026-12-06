'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, MessageSquareText, Smartphone } from 'lucide-react';
import { AVA_IMAGES } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from '@/components/AvaImage';

export default function LoginPage() {
  const router = useRouter();
  const { loginAthlete } = useGym();

  const [phone, setPhone] = useState('09123456789');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [otpMode, setOtpMode] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAthlete(phone);
    router.push('/dashboard');
  };

  const handleOtpStart = () => {
    setOtpMode(true);
    setStatusMessage(`کد تایید ۴ رقمی پیامکی به شماره ${phone || '09123456789'} ارسال شد (کد آزمایشی: ۱۲۳۴).`);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.trim().length < 4) {
      setStatusMessage('لطفاً کد ۴ رقمی پیامک‌شده را وارد کنید.');
      return;
    }
    loginAthlete(phone);
    router.push('/dashboard');
  };

  const handleForgotPassword = () => {
    setStatusMessage(`لینک بازیابی رمز عبور به شماره موبایل ${phone || 'ثبت‌شده'} پیامک شد.`);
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

      {/* Centered Login Card */}
      <main className="flex-1 flex items-center justify-center py-10">
        <article className="w-full max-w-md bg-light-surface-container-lowest rounded-lg p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col gap-2 text-center">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              ورود به حساب هنرجو
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              برای رزرو نوبت، چت با مربی و مشاهده برنامه تمرینی وارد شوید.
            </p>
          </div>

          {statusMessage && (
            <div className="rounded-md bg-light-secondary-container/70 text-light-on-secondary-container px-4 py-3 font-body text-body-md">
              {statusMessage}
            </div>
          )}

          {!otpMode ? (
            <form onSubmit={handlePasswordLogin} className="flex flex-col gap-5">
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

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">رمز عبور</span>
                <div className="relative flex items-center">
                  <Lock
                    className="w-5 h-5 absolute right-3.5 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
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

              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-light-primary focus:ring-light-primary bg-light-surface-container-low border-light-outline-variant"
                  />
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مرا به خاطر بسپار
                  </span>
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="font-label text-label-lg text-light-primary hover:underline"
                >
                  فراموشی رمز عبور؟
                </button>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                ورود به پنل هنرجو
              </button>

              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-light-outline-variant/50" />
                <span className="bg-light-surface-container-lowest px-3 font-label text-label-sm text-light-on-surface-variant">
                  یا
                </span>
                <div className="w-full border-t border-light-outline-variant/50" />
              </div>

              <button
                type="button"
                onClick={handleOtpStart}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-highest transition-colors duration-state-change"
              >
                <MessageSquareText className="w-5 h-5" aria-hidden="true" />
                <span>ورود با رمز یک‌بار مصرف پیامکی</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="flex flex-col gap-5">
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">
                  کد پیامکی ۴ رقمی
                </span>
                <input
                  type="text"
                  dir="ltr"
                  maxLength={6}
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="1234"
                  className="w-full rounded px-4 py-3 bg-light-surface-container-low border-0 text-center tracking-[0.4em] text-light-on-surface font-mono text-title-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </label>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                تایید و ورود به پنل
              </button>
              <button
                type="button"
                onClick={() => {
                  setOtpMode(false);
                  setStatusMessage(null);
                }}
                className="w-full py-2.5 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg"
              >
                بازگشت به ورود با رمز عبور
              </button>
            </form>
          )}

          <footer className="pt-4 border-t border-light-outline-variant/40 flex flex-col items-center gap-2 text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              هنوز عضو باشگاه نشده‌اید؟
              <Link
                href="/register"
                className="font-label text-label-lg text-light-primary hover:underline mr-1"
              >
                ثبت‌نام هنرجو
              </Link>
            </p>
            <Link
              href="/coach"
              className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary"
            >
              ورود به پنل مدیریت مربی
            </Link>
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
