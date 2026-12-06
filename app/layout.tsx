import type { Metadata } from 'next';
import { Lalezar, Rubik, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { GymProvider } from '@/lib/gym-store';

const lalezar = Lalezar({
  subsets: ['arabic', 'latin'],
  weight: '400',
  variable: '--font-lalezar',
  display: 'swap',
});

const rubik = Rubik({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-rubik',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'باشگاه آوا — تمرین هدفمند، نوبت‌دهی و مربی اختصاصی',
  description:
    'پلتفرم یکپارچه مدیریت باشگاه ورزشی آوا: نوبت‌دهی آنلاین، چت و تبادل عکس پیشرفت با مربی، کتابخانه انیمیشن حرکات، یادآور تمدید و درگاه پرداخت شاپرک.',
  openGraph: {
    title: 'باشگاه آوا — تمرین هدفمند، نوبت‌دهی و مربی اختصاصی',
    description:
      'نوبت‌های تمرینی خود را آنلاین رزرو کنید، عکس پیشرفت را در چت برای مربی بفرستید و از کتابخانه انیمیشن حرکات استفاده کنید.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'باشگاه آوا — تمرین هدفمند، نوبت‌دهی و مربی اختصاصی',
    description:
      'نوبت‌های تمرینی خود را آنلاین رزرو کنید، عکس پیشرفت را در چت برای مربی بفرستید و از کتابخانه انیمیشن حرکات استفاده کنید.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${lalezar.variable} ${rubik.variable} ${jetbrainsMono.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary/15 selection:text-light-primary"
      >
        <GymProvider>{children}</GymProvider>
      </body>
    </html>
  );
}
