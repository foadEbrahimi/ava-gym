'use client';

import { useState } from 'react';
import { Camera } from 'lucide-react';
import { toPersianDigits } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from '@/components/AvaImage';
import { CoachSidebar } from '@/components/CoachSidebar';

export default function CoachMessagesPage() {
  const { athletes, messages, sendMessage } = useGym();
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>(athletes[0]?.id ?? 'sarah');
  const [replyText, setReplyText] = useState('');

  const selectedAthlete = athletes.find((a) => a.id === selectedAthleteId) ?? athletes[0];
  const threadMessages = messages.filter((m) => m.athleteId === selectedAthlete.id);
  const photoArchive = threadMessages.filter((m) => m.imageUrl);

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;
    sendMessage({
      athleteId: selectedAthlete.id,
      sender: 'coach',
      text: trimmed,
    });
    setReplyText('');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      sendMessage({
        athleteId: selectedAthlete.id,
        sender: 'coach',
        text: `تصویر راهنمای فرم حرکت برای ${selectedAthlete.name} ارسال شد.`,
        imageUrl: result,
        imageAlt: file.name,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col lg:flex-row">
      <CoachSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant/40 px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex flex-col">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              چت و تبادل عکس با ورزشکاران
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              بررسی عکس‌های فرم حرکات و ارسال راهنمایی مستقیم به اعضا
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums whitespace-nowrap">
            {toPersianDigits(messages.length + 1)} پیام و عکس جدید
          </span>
        </header>

        <main className="p-6 lg:p-8 flex-1 grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* Athlete Chat Inbox (4 cols) */}
          <aside className="xl:col-span-4 flex flex-col gap-6">
            <section className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-4">
              <h2 className="font-title text-title-lg text-light-on-surface">لیست ورزشکاران</h2>
              <div className="flex flex-col gap-2">
                {athletes.slice(0, 4).map((athlete) => {
                  const active = athlete.id === selectedAthlete.id;
                  const athleteMsgs = messages.filter((m) => m.athleteId === athlete.id);
                  const lastMsg = athleteMsgs[athleteMsgs.length - 1];
                  return (
                    <button
                      key={athlete.id}
                      type="button"
                      onClick={() => setSelectedAthleteId(athlete.id)}
                      className={`w-full text-right p-3.5 rounded-lg flex items-center justify-between gap-3 transition-colors ${
                        active
                          ? 'bg-light-surface-container-low'
                          : 'hover:bg-light-surface-container-low'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {athlete.avatar ? (
                          <AvaImage
                            src={athlete.avatar}
                            alt={athlete.name}
                            fallbackType="avatar"
                            className="w-10 h-10 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <span
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-title text-title-md shrink-0 ${
                              athlete.id === 'ali'
                                ? 'bg-light-primary text-light-on-primary'
                                : 'bg-light-surface-container-high text-light-on-surface'
                            }`}
                          >
                            {athlete.initial}
                          </span>
                        )}
                        <div className="flex flex-col min-w-0">
                          <span className="font-title text-title-md text-light-on-surface truncate">
                            {athlete.name}
                          </span>
                          <span
                            className={`font-label text-label-sm truncate ${
                              active ? 'text-light-secondary' : 'text-light-on-surface-variant'
                            }`}
                          >
                            {lastMsg?.text ?? `${athlete.programName} • ${athlete.weekProgress}`}
                          </span>
                        </div>
                      </div>
                      {athleteMsgs.length > 0 && (
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-label text-label-sm tabular-nums shrink-0 ${
                            active
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-secondary-container text-light-on-secondary-container'
                          }`}
                        >
                          {toPersianDigits(athleteMsgs.length)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="bg-light-surface-container-lowest rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h2 className="font-title text-title-lg text-light-on-surface">
                آرشیو عکس‌های {selectedAthlete.name}
              </h2>
              {photoArchive.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
                  هنوز عکسی در این گفتگو تبادل نشده است.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {photoArchive.map((item) => (
                    <AvaImage
                      key={item.id}
                      src={item.imageUrl!}
                      alt={item.imageAlt ?? 'عکس تمرین'}
                      className="w-full h-24 object-cover rounded"
                    />
                  ))}
                </div>
              )}
            </section>
          </aside>

          {/* Active Coach Chat Thread (8 cols) */}
          <section className="xl:col-span-8 bg-light-surface-container-lowest rounded-lg shadow-sm flex flex-col justify-between overflow-hidden min-h-[540px]">
            <header className="px-6 py-4 border-b border-light-outline-variant/40 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {selectedAthlete.avatar ? (
                  <AvaImage
                    src={selectedAthlete.avatar}
                    alt={selectedAthlete.name}
                    fallbackType="avatar"
                    className="w-11 h-11 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <span className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-title text-title-md shrink-0">
                    {selectedAthlete.initial}
                  </span>
                )}
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">
                    {selectedAthlete.name}
                  </h2>
                  <span className="font-label text-label-sm text-light-secondary">
                    {selectedAthlete.programName} • {selectedAthlete.weekProgress}
                  </span>
                </div>
              </div>
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap">
                <Camera className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>ارسال عکس راهنما</span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </header>

            <div className="p-6 flex flex-col gap-4 bg-light-surface-container-low/50 flex-1 overflow-y-auto max-h-[520px]">
              {threadMessages.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant text-center my-auto">
                  هنوز پیامی ثبت نشده است. اولین پیام راهنما را برای {selectedAthlete.name} ارسال کنید.
                </p>
              ) : (
                threadMessages.map((msg) =>
                  msg.sender === 'athlete' ? (
                    <div key={msg.id} className="flex items-end gap-3 max-w-xl">
                      {selectedAthlete.avatar ? (
                        <AvaImage
                          src={selectedAthlete.avatar}
                          alt={selectedAthlete.name}
                          fallbackType="avatar"
                          className="w-8 h-8 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <span className="w-8 h-8 rounded-full bg-light-surface-container-high text-light-on-surface flex items-center justify-center font-label text-label-sm shrink-0">
                          {selectedAthlete.initial}
                        </span>
                      )}
                      <div className="bg-light-surface-container-lowest rounded-lg p-4 shadow-sm flex flex-col gap-2">
                        <p className="font-body text-body-md text-light-on-surface">{msg.text}</p>
                        {msg.imageUrl && (
                          <AvaImage
                            src={msg.imageUrl}
                            alt={msg.imageAlt ?? 'عکس ارسالی'}
                            className="w-full h-44 object-cover rounded"
                          />
                        )}
                        <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                          {msg.timestamp} • دریافتی از ورزشکار
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="flex items-end gap-3 max-w-xl self-end">
                      <div className="bg-light-primary text-light-on-primary rounded-lg p-4 flex flex-col gap-2">
                        <p className="font-body text-body-md">{msg.text}</p>
                        {msg.imageUrl && (
                          <AvaImage
                            src={msg.imageUrl}
                            alt={msg.imageAlt ?? 'الگوی ارسالی مربی'}
                            className="w-full h-36 object-cover rounded"
                          />
                        )}
                        <span className="font-label text-label-sm opacity-90 tabular-nums">
                          {msg.timestamp} • ارسال‌شده توسط مربی
                        </span>
                      </div>
                    </div>
                  )
                )
              )}
            </div>

            <form
              onSubmit={handleSendText}
              className="p-4 border-t border-light-outline-variant/40 flex items-center gap-3 bg-light-surface-container-lowest"
            >
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="پاسخ مربی یا نکات اصلاحی را بنویسید..."
                className="flex-1 rounded-full px-5 py-3 bg-light-surface-container-low border-0 text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                ارسال پاسخ
              </button>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}
