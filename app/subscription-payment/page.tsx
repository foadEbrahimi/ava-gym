'use client';

import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react';
import { formatPersianPrice, PaymentTransaction } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AthleteHeader } from '@/components/AthleteHeader';

const PLANS = [
  {
    id: 'gym' as const,
    title: 'عضویت ماهانه باشگاه آوا',
    badge: 'پرطرفدار',
    price: 1850000,
    features: [
      'رزرو آنلاین سانس‌های تمرینی و نوبت‌دهی',
      'چت مستقیم و ارسال عکس پیشرفت برای مربی',
      'دریافت برنامه تمرینی و یادآور تمدید هوشمند',
    ],
  },
  {
    id: 'animation' as const,
    title: 'اشتراک جداگانه انیمیشن حرکات',
    badge: 'پکیج آموزشی',
    price: 490000,
    features: [
      'دسترسی به بیش از ۱۸۰ انیمیشن سه‌بعدی حرکات',
      'نمایش آناتومی عضلات هدف و خطاهای رایج',
      'قابل فعال‌سازی مستقل یا همراه با عضویت باشگاه',
    ],
  },
  {
    id: 'bundle' as const,
    title: 'پکیج کامل باشگاه + انیمیشن حرکات',
    badge: '۱۹۰,۰۰۰ تومان تخفیف',
    price: 2150000,
    features: [
      'تمامی امکانات عضویت کامل باشگاه آوا',
      'دسترسی کامل به ۱۸۰+ انیمیشن سه‌بعدی حرکات',
      'اولویت تایید نوبت‌های خصوصی با مربی',
    ],
  },
];

function SubscriptionPaymentContent() {
  const { currentAthlete, completePayment } = useGym();
  const searchParams = useSearchParams();
  const initialPlan = searchParams.get('plan');
  const defaultPlan =
    initialPlan === 'gym' || initialPlan === 'animation' || initialPlan === 'bundle'
      ? initialPlan
      : 'animation';

  const [selectedPlan, setSelectedPlan] = useState<'gym' | 'animation' | 'bundle'>(defaultPlan);
  const [cardNumber, setCardNumber] = useState('6037-9975-1234-5678');
  const [cvv2, setCvv2] = useState('418');
  const [expiry, setExpiry] = useState('06/08');
  const [dynamicPin, setDynamicPin] = useState('');
  const [pinRequested, setPinRequested] = useState(false);
  const [receipt, setReceipt] = useState<PaymentTransaction | null>(null);

  const activePlan = PLANS.find((p) => p.id === selectedPlan) ?? PLANS[1];

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const tx = completePayment({
      athleteId: currentAthlete.id,
      planType: activePlan.id,
      amount: activePlan.price,
    });
    setReceipt(tx);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <AthleteHeader />

      <main className="max-w-6xl w-full mx-auto px-6 py-8 flex-1 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            تمدید عضویت و فعال‌سازی اشتراک انیمیشن
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            پرداخت مستقیم از طریق درگاه امن شاپرک برای حساب {currentAthlete.name}
          </p>
        </div>

        {receipt ? (
          <section className="bg-light-surface-container-lowest rounded-xl p-8 shadow-sm max-w-xl mx-auto w-full flex flex-col items-center text-center gap-5">
            <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                پرداخت با موفقیت انجام شد
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {receipt.description} برای {receipt.athleteName} فعال شد و در گزارش مالی مربی نیز ثبت گردید.
              </p>
            </div>

            <div className="w-full bg-light-surface-container-low rounded-lg p-4 flex flex-col gap-2.5 text-right">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant">کد رهگیری شاپرک</span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {receipt.trackingCode}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant">مبلغ پرداختی</span>
                <span className="font-title text-title-md text-light-secondary tabular-nums">
                  {formatPersianPrice(receipt.amount)} تومان
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 w-full">
              <Link
                href="/exercise-animations"
                className="flex-1 text-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                مشاهده انیمیشن حرکات
              </Link>
              <Link
                href="/dashboard"
                className="flex-1 text-center px-6 py-3 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-highest transition-colors"
              >
                بازگشت به داشبورد
              </Link>
            </div>
          </section>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Plan Selection (7 cols) */}
            <section className="lg:col-span-7 flex flex-col gap-4">
              {PLANS.map((plan) => {
                const selected = selectedPlan === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full text-right bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-3 transition-all ${
                      selected
                        ? 'ring-2 ring-light-primary'
                        : 'hover:bg-light-surface-container-low/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 w-full">
                      <span className="font-headline text-title-lg text-light-on-surface">
                        {plan.title}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0">
                        {plan.badge}
                      </span>
                    </div>
                    <p className="font-headline text-headline-md text-light-primary tabular-nums">
                      {formatPersianPrice(plan.price)} تومان{' '}
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        / ماهانه
                      </span>
                    </p>
                    <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </section>

            {/* Shaparak Gateway Card Form (5 cols) */}
            <aside className="lg:col-span-5 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-5">
              <header className="flex items-center justify-between border-b border-light-outline-variant/40 pb-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-light-primary" aria-hidden="true" />
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    درگاه پرداخت اینترنتی شاپرک
                  </h2>
                </div>
                <ShieldCheck className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              </header>

              <div className="rounded-lg bg-light-surface-container-low p-4 flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  مبلغ قابل پرداخت:
                </span>
                <span className="font-headline text-title-lg text-light-primary tabular-nums">
                  {formatPersianPrice(activePlan.price)} تومان
                </span>
              </div>

              <form onSubmit={handleCheckout} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">شماره کارت</span>
                  <input
                    type="text"
                    dir="ltr"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 font-mono text-mono-md text-center text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-light-on-surface">
                      کد CVV2
                    </span>
                    <input
                      type="text"
                      dir="ltr"
                      required
                      value={cvv2}
                      onChange={(e) => setCvv2(e.target.value)}
                      className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 font-mono text-mono-md text-center text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-light-on-surface">
                      تاریخ انقضا
                    </span>
                    <input
                      type="text"
                      dir="ltr"
                      required
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="w-full rounded px-4 py-2.5 bg-light-surface-container-low border-0 font-mono text-mono-md text-center text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    رمز دوم پویا
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="password"
                      dir="ltr"
                      required
                      value={dynamicPin}
                      onChange={(e) => setDynamicPin(e.target.value)}
                      placeholder="••••••"
                      className="flex-1 rounded px-4 py-2.5 bg-light-surface-container-low border-0 font-mono text-mono-md text-center text-light-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-light-primary"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setPinRequested(true);
                        setDynamicPin('742910');
                      }}
                      className="px-4 py-2.5 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:opacity-90 whitespace-nowrap"
                    >
                      {pinRequested ? 'ارسال شد ✓' : 'درخواست رمز پویا'}
                    </button>
                  </div>
                </label>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
                >
                  پرداخت امن و فعال‌سازی فوری
                </button>
              </form>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

export default function SubscriptionPaymentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-light-surface" />}>
      <SubscriptionPaymentContent />
    </Suspense>
  );
}
