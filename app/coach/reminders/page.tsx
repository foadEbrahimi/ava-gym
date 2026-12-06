'use client';

import { toPersianDigits } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from '@/components/AvaImage';
import { CoachSidebar } from '@/components/CoachSidebar';

export default function CoachRemindersPage() {
  const { athletes, reminderSettings, sendReminder, toggleReminderSetting } = useGym();

  const expiringAthletes = athletes.filter((a) => a.gymDaysLeft <= 5);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col lg:flex-row">
      <CoachSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant/40 px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex flex-col">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              یادآور زمان تمدید برنامه و اشتراک
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              ارسال خودکار یا دستی پیامک و اعلان تمدید به همراه لینک درگاه پرداخت
            </span>
          </div>
        </header>

        <main className="p-6 lg:p-8 flex-1 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Expiring Subscriptions List (8 cols) */}
          <section className="xl:col-span-8 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
            <h2 className="font-title text-title-lg text-light-on-surface">
              اشتراک‌ها و برنامه‌های رو به اتمام
            </h2>

            <div className="flex flex-col gap-3">
              {expiringAthletes.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant py-8 text-center">
                  در حال حاضر هیچ اشتراک رو به اتمامی وجود ندارد.
                </p>
              ) : (
                expiringAthletes.map((athlete) => (
                  <div
                    key={athlete.id}
                    className="bg-light-surface-container-low rounded-lg p-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      {athlete.avatar ? (
                        <AvaImage
                          src={athlete.avatar}
                          alt={athlete.name}
                          fallbackType="avatar"
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-title text-title-md shrink-0">
                          {athlete.initial}
                        </span>
                      )}
                      <div>
                        <span className="font-title text-title-md text-light-on-surface block">
                          {athlete.name}
                        </span>
                        <span className="font-label text-label-sm text-warning tabular-nums">
                          {toPersianDigits(athlete.gymDaysLeft)} روز تا پایان اشتراک باشگاه و{' '}
                          {athlete.programName}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => sendReminder(athlete.id, 'sms')}
                        className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors ${
                          athlete.reminderSent
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-warning-container text-on-warning-container hover:opacity-90'
                        }`}
                      >
                        {athlete.reminderSent ? 'ارسال شد ✓' : 'ارسال یادآور پیامکی'}
                      </button>
                      <button
                        type="button"
                        onClick={() => sendReminder(athlete.id, 'payment_link')}
                        className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors ${
                          athlete.paymentLinkSent
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                        }`}
                      >
                        {athlete.paymentLinkSent ? 'ارسال شد ✓' : 'ارسال لینک پرداخت'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Automated Reminder Rules (4 cols) */}
          <aside className="xl:col-span-4 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
            <h2 className="font-title text-title-lg text-light-on-surface">
              تنظیمات یادآوری خودکار
            </h2>
            <label className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-light-surface-container-low cursor-pointer">
              <span className="font-body text-body-md text-light-on-surface">
                اعلان ۳ روز قبل از پایان اشتراک
              </span>
              <input
                type="checkbox"
                checked={reminderSettings.threeDaysBefore}
                onChange={() => toggleReminderSetting('threeDaysBefore')}
                className="w-5 h-5 rounded text-light-primary"
              />
            </label>
            <label className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-light-surface-container-low cursor-pointer">
              <span className="font-body text-body-md text-light-on-surface">
                پیامک یادآور پایان برنامه تمرینی
              </span>
              <input
                type="checkbox"
                checked={reminderSettings.programEndSms}
                onChange={() => toggleReminderSetting('programEndSms')}
                className="w-5 h-5 rounded text-light-primary"
              />
            </label>
            <label className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-light-surface-container-low cursor-pointer">
              <span className="font-body text-body-md text-light-on-surface">
                یادآور تمدید اشتراک انیمیشن حرکات
              </span>
              <input
                type="checkbox"
                checked={reminderSettings.animationRenewal}
                onChange={() => toggleReminderSetting('animationRenewal')}
                className="w-5 h-5 rounded text-light-primary"
              />
            </label>
          </aside>
        </main>
      </div>
    </div>
  );
}
