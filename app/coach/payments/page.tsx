'use client';

import { formatPersianPrice, toPersianDigits } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { CoachSidebar } from '@/components/CoachSidebar';

export default function CoachPaymentsPage() {
  const {
    transactions,
    baseMonthlyRevenue,
    baseAnimationRevenue,
    baseTransactionsCount,
  } = useGym();

  const totalRevenue =
    baseMonthlyRevenue + transactions.reduce((acc, tx) => acc + tx.amount, 0);
  const animationRevenue =
    baseAnimationRevenue +
    transactions
      .filter((tx) => tx.includesAnimation)
      .reduce((acc, tx) => acc + (tx.amount === 2740000 ? 190000 : tx.amount), 0);
  const totalTxCount = baseTransactionsCount + transactions.length;

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col lg:flex-row">
      <CoachSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant/40 px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex flex-col">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              درگاه پرداخت شاپرک و گزارش مالی
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              پیگیری پرداخت‌های شهریه باشگاه و اشتراک جداگانه انیمیشن حرکات
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">
            درگاه شاپرک: متصل
          </span>
        </header>

        <main className="p-6 lg:p-8 flex-1 flex flex-col gap-6">
          {/* Revenue Summary Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                درآمد کل آذرماه
              </span>
              <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                {formatPersianPrice(totalRevenue)} تومان
              </span>
            </div>
            <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                سهم اشتراک انیمیشن حرکات
              </span>
              <span className="font-headline text-headline-lg text-light-secondary tabular-nums">
                {formatPersianPrice(animationRevenue)} تومان
              </span>
            </div>
            <div className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                تراکنش‌های موفق این ماه
              </span>
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {toPersianDigits(totalTxCount)} تراکنش
              </span>
            </div>
          </section>

          {/* Transactions List */}
          <section className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
            <h2 className="font-title text-title-lg text-light-on-surface">
              تراکنش‌های اخیر درگاه پرداخت
            </h2>
            <div className="flex flex-col gap-3">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="bg-light-surface-container-low rounded-lg p-4 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface">
                      {tx.athleteName} • {tx.description}
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      کد رهگیری: {tx.trackingCode} • {tx.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-title text-title-md text-light-secondary tabular-nums">
                      {formatPersianPrice(tx.amount)} تومان
                    </span>
                    <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
