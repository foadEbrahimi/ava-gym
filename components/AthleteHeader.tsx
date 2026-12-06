'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeftRight, Menu, X } from 'lucide-react';
import { AVA_IMAGES } from '@/lib/gym-data';
import { useGym } from '@/lib/gym-store';
import { AvaImage } from './AvaImage';

export function AthleteHeader() {
  const pathname = usePathname();
  const { currentAthlete, athletes, setCurrentAthleteId } = useGym();
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = (href: string) => {
    const active = pathname === href;
    return `font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
      active
        ? 'text-light-primary border-b-2 border-light-primary pb-1'
        : 'text-light-on-surface-variant hover:text-light-primary pb-1'
    }`;
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant/40">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <AvaImage
            src={AVA_IMAGES.logo}
            alt="لوگوتایپ باشگاه آوا"
            className="h-11 w-11 rounded object-cover shrink-0"
          />
          <span className="font-headline text-headline-md text-light-on-surface whitespace-nowrap">
            باشگاه آوا
          </span>
        </Link>

        <nav aria-label="ناوبری پنل ورزشکار" className="hidden md:flex items-center gap-7">
          <Link href="/dashboard" className={linkClass('/dashboard')}>
            نوبت‌دهی و برنامه
          </Link>
          <Link href="/exercise-animations" className={linkClass('/exercise-animations')}>
            انیمیشن حرکات
          </Link>
          <Link href="/subscription-payment" className={linkClass('/subscription-payment')}>
            تمدید و پرداخت
          </Link>
          <Link href="/coach" className={linkClass('/coach')}>
            پنل مربی
          </Link>
        </nav>

        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <select
            aria-label="تغییر حساب ورزشکار"
            value={currentAthlete.id}
            onChange={(e) => setCurrentAthleteId(e.target.value)}
            className="rounded-full px-4 py-2 bg-light-surface-container-low border-0 font-label text-label-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
          >
            {athletes.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
          <Link
            href="/coach"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-highest transition-colors whitespace-nowrap"
          >
            <ArrowLeftRight className="w-4 h-4 text-light-primary" aria-hidden="true" />
            <span>نمای مربی</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
          className="md:hidden p-2.5 rounded-full bg-light-surface-container-low text-light-on-surface"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-light-outline-variant/40 bg-light-surface-container-lowest px-6 py-4 flex flex-col gap-3">
          <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="py-2 font-label text-label-lg">
            نوبت‌دهی و برنامه
          </Link>
          <Link
            href="/exercise-animations"
            onClick={() => setMobileOpen(false)}
            className="py-2 font-label text-label-lg"
          >
            انیمیشن حرکات
          </Link>
          <Link
            href="/subscription-payment"
            onClick={() => setMobileOpen(false)}
            className="py-2 font-label text-label-lg"
          >
            تمدید و پرداخت
          </Link>
          <Link href="/coach" onClick={() => setMobileOpen(false)} className="py-2 font-label text-label-lg">
            ورود به پنل مربی
          </Link>
        </div>
      )}
    </header>
  );
}
