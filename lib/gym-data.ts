export const AVA_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrB3hHuHiPFidQV1kOhn2AxudDg2QaM6NtslI-TJhxKgn8uydDEfm04e7Ip6K-DgCACbAlLYMBh78pvjN4LdtLhFs9vAAduRWGN1gWmn8kJwpO1m7ZdnLNHpnov89XJ5ijdCVNisXBFcamP_6IichRtHAqIdpisTCpugZlk4lPKuuALt8oKUgQbWkUQukAnoo3MtgT-j7zwOJ7TBxiWPQMF4cCKFyQ8FP6x2mLSaL2Hj_nl0AXEABjok5WPP',
  heroGym:
    'https://lh3.googleusercontent.com/aida/ALJJyrBO30Q2sGebUjQPvu0OTxG5bnbJwYgauMhAnDM_UqZ3cerc_dvO5ooZzTQ9GwoYGDQFLwm1GuLNIlQkYr5mWVdPF6GQ-qpOCODxAHnwkPPv_5LASuSEZWqEHGG82oa1oECFdnF47dUF0bPHudFHiQrfRITNg8ZTZnpL33Lrsdfdqtg0NU4oAYDVL6upjr0MpLRLFJtKiMMb73ygAOi7GAi7fT1afhQ5JgJfhyfGb_KDKJIrk-pArXRnYY2R',
  coachAmir:
    'https://lh3.googleusercontent.com/aida/ALJJyrCa-GmmKWeHCqKUuyUvb4MBHAbQtIcXEXAO-yDzsKCvGOzORThMJuASBMkXhhO9Ob7ajdZW2zjH1x0T7iuiiMK0_vf0lFyyFOgiiKcgtKYUSTAI9PqQTSpj75aIi2-vM_gbNRh7CHr0hHVuTesYYM785GCa2eSl0lXEKuV4DZBrJL2m0CiO2coPZeDmqyUkhvPZkZTH102BK_BNfTDrgIvrM3T6ppI7bMtii0alyNxemhoICGHji-TAQHMItg',
  avatarSarah:
    'https://lh3.googleusercontent.com/aida/ALJJyrBrevYT7Xm_0ex5c3adIASkKxJRRslR4EKWN0H2qTGmaUoQPrtGRXzhknDCDiU12h3miXdiuMvZr8rdVnZZXBRN5_7KhOfaP4RMx67wrm36kz9bL9pglXYuWeYSZKGnUElxwi3jkVenKS_KfYpgPocswsG9ucbWvH8M_tB19HjpQPjVciE7-_P5lz5bT9cfHnLXvdioHKASC2od1dTdd5y-oG4vDFzkmgBezRpx7GCGGt6PHdh8',
  progressPhoto1:
    'https://lh3.googleusercontent.com/aida/ALJJyrCg2_obaor_rGNqDRqzuGiS2FiInBVxdkp9sO6nRWd-Q2W6iETAz0WxaeP_jtcXltM_oIVbDVjBukWDstenTx_8I-6NV9ZSEMmIKB-3wwb_LZe_75byX43-_AijI2yPPofkM_xvFfew3Q47elihrjP5LULHiEM9a8HP45RqXOk7MeTgr3FWZ29y9SvcgCVg5YGuKuk4q-BI1cS91C6P3TZOhXZBNoDkp3sCFb1gNhkbEi11wjRovSQlNfM',
  animSquat:
    'https://lh3.googleusercontent.com/aida/ALJJyrA87spurUKbmNcmj3w1g5pCkdIyWArY9zAKIuI4GPV5eg4MKIMhoq-APtf65M0TeDQjRMvAhkLdysnLACT1jxI0I74TVuvMLbjheDHJErwJL8KZc0CV_ma_sO-PAZ18n_V0fjKEzmqNyA18t857t4llum4VjfIfqOKDbdfbmACCcdw9V0PYDUPgRKmhAHlXDlMg2RXafAqy_SOUrJMi6HbVAELKJePJXP6p2-4PMkNMEbAf2g',
  animBench:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTtGL-MCfPsFoQMvTM5maVF_izT30KK8aHqR6YXJokiHKkoYqUICXK4ntyP3dFIzfUoGjTDSmnwbOsBw_c9LSjKfbGMjnCFmJhUcCzkeF4sFf14jHH5CqGO73LJTCWtGYdNFQtphZkJo2ZguYOeJLdS0feaWLSz0P7Iy66PTllrNg3FLI24WUxrr1UJhnKsnE_jSJbxUctsK2NCPQQ441dnTv2Dkmj8Hj9ki07yqbFqZo99g',
  animDeadlift:
    'https://lh3.googleusercontent.com/aida/ALJJyrA4UPigrOCXY1eOds8OnMCzfQoZBL_sju4Gd5F4Lv-q42-vp9lfMHRLcvboVQtVmWJpJOaIwaXM38HKFpQsALBJvZEKdhwgFIdoWsMQ8swlBTWJL5EJ6Y5BhtWYcCWf_L0Fl_kvWufQN89EZqRV8CfG1gDIPQXcotSlghocKwDiRs_GUzMIbxRFb6i3akgeS7nSllyfgKe5-PfiYukCWgbRr9_J8xxVqGo9VWV-zNNlQAdsKwmE2ybB',
} as const;

export interface WorkoutItem {
  id: string;
  exerciseTitle: string;
  sets: number;
  reps: number;
  notes?: string;
  animationId?: string;
}

export interface Athlete {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  initial: string;
  goal: string;
  programName: string;
  weekProgress: string;
  gymDaysLeft: number;
  gymActive: boolean;
  animationActive: boolean;
  nextReminderDate: string;
  reminderSent?: boolean;
  paymentLinkSent?: boolean;
  workouts: WorkoutItem[];
}

export interface TimeSlot {
  id: string;
  day: string;
  title: string;
  athleteId?: string;
  athleteName?: string;
  timeRange: string;
  location: string;
  type: 'private' | 'group' | 'assessment';
  status: 'confirmed' | 'pending' | 'open';
  capacityTotal: number;
  capacityBooked: number;
}

export interface ChatMessage {
  id: string;
  athleteId: string;
  sender: 'athlete' | 'coach';
  text: string;
  imageUrl?: string;
  imageAlt?: string;
  timestamp: string;
}

export interface ExerciseAnimation {
  id: string;
  title: string;
  category: 'پایین‌تنه' | 'بالاتنه' | 'حرکات اصلاحی';
  targetMuscles: string;
  description: string;
  image: string;
  isFree: boolean;
  priceLabel?: string;
  cues: string[];
  breathing: string;
  mistakes: string[];
}

export interface ReminderSettings {
  threeDaysBefore: boolean;
  programEndSms: boolean;
  animationRenewal: boolean;
}

export interface PaymentTransaction {
  id: string;
  athleteName: string;
  description: string;
  trackingCode: string;
  date: string;
  amount: number;
  status: 'موفق' | 'در انتظار';
  includesAnimation: boolean;
}

export const SCHEDULE_DAYS = [
  'شنبه ۱۵ آذر',
  'یکشنبه ۱۶ آذر',
  'دوشنبه ۱۷ آذر',
  'سه‌شنبه ۱۸ آذر',
  'چهارشنبه ۱۹ آذر',
] as const;

export const INITIAL_ATHLETES: Athlete[] = [
  {
    id: 'sarah',
    name: 'سارا محمدی',
    phone: '09123456789',
    avatar: AVA_IMAGES.avatarSarah,
    initial: 'س',
    goal: 'افزایش حجم و قدرت',
    programName: 'برنامه قدرتی',
    weekProgress: 'هفته ۴ از ۶',
    gymDaysLeft: 3,
    gymActive: true,
    animationActive: false,
    nextReminderDate: '۱۴۰۴/۰۹/۲۱',
    workouts: [
      {
        id: 'w-1',
        exerciseTitle: 'اسکوات کامل با هالتر',
        sets: 4,
        reps: 10,
        notes: 'کنترل عمق حرکت و تنفس منظم',
        animationId: 'anim-squat',
      },
      {
        id: 'w-2',
        exerciseTitle: 'پرس سینه دمبل',
        sets: 3,
        reps: 12,
        notes: 'مکث ۱ ثانیه‌ای در پایین حرکت',
        animationId: 'anim-bench',
      },
      {
        id: 'w-3',
        exerciseTitle: 'ددلیفت رومانیایی',
        sets: 3,
        reps: 10,
        notes: 'حفظ قوس طبیعی ستون فقرات',
        animationId: 'anim-deadlift',
      },
    ],
  },
  {
    id: 'ali',
    name: 'علی کریمی',
    phone: '09128765432',
    initial: 'ع',
    goal: 'افزایش حجم و قدرت',
    programName: 'برنامه هایپرتروفی',
    weekProgress: 'هفته ۲ از ۸',
    gymDaysLeft: 24,
    gymActive: true,
    animationActive: true,
    nextReminderDate: '۱۴۰۴/۱۰/۰۸',
    workouts: [
      {
        id: 'w-4',
        exerciseTitle: 'پرس سینه هالتر',
        sets: 4,
        reps: 8,
        animationId: 'anim-bench',
      },
      {
        id: 'w-5',
        exerciseTitle: 'اسکوات با هالتر',
        sets: 4,
        reps: 10,
        animationId: 'anim-squat',
      },
    ],
  },
  {
    id: 'mahsa',
    name: 'مهسا تهرانی',
    phone: '09125554433',
    initial: 'م',
    goal: 'تناسب اندام و اصلاحی',
    programName: 'حرکات اصلاحی کمر',
    weekProgress: 'هفته ۵ از ۶',
    gymDaysLeft: 12,
    gymActive: true,
    animationActive: true,
    nextReminderDate: '۱۴۰۴/۰۹/۲۶',
    workouts: [
      {
        id: 'w-6',
        exerciseTitle: 'پلانک و ثبات ستون فقرات',
        sets: 3,
        reps: 12,
        animationId: 'anim-corrective',
      },
    ],
  },
  {
    id: 'reza',
    name: 'رضا حسینی',
    phone: '09129998877',
    initial: 'ر',
    goal: 'کاهش وزن و چربی‌سوزی',
    programName: 'برنامه ۶ هفته‌ای',
    weekProgress: 'هفته ۶ از ۶',
    gymDaysLeft: 1,
    gymActive: true,
    animationActive: false,
    nextReminderDate: '۱۴۰۴/۰۹/۱۶',
    workouts: [
      {
        id: 'w-7',
        exerciseTitle: 'اسکوات کامل با هالتر',
        sets: 4,
        reps: 15,
        animationId: 'anim-squat',
      },
    ],
  },
];

export const INITIAL_SLOTS: TimeSlot[] = [
  {
    id: 'slot-1',
    day: 'شنبه ۱۵ آذر',
    title: 'تمرین قدرتی بالاتنه',
    athleteId: 'sarah',
    athleteName: 'سارا محمدی',
    timeRange: '۱۷:۰۰ - ۱۸:۰۰',
    location: 'سالن A',
    type: 'private',
    status: 'confirmed',
    capacityTotal: 1,
    capacityBooked: 1,
  },
  {
    id: 'slot-2',
    day: 'شنبه ۱۵ آذر',
    title: 'ارزیابی ترکیب بدنی',
    athleteId: 'ali',
    athleteName: 'علی کریمی',
    timeRange: '۱۸:۰۰ - ۱۸:۴۵',
    location: 'اتاق سنجش',
    type: 'assessment',
    status: 'confirmed',
    capacityTotal: 1,
    capacityBooked: 1,
  },
  {
    id: 'slot-3',
    day: 'شنبه ۱۵ آذر',
    title: 'حرکات اصلاحی کمر',
    athleteId: 'mahsa',
    athleteName: 'مهسا تهرانی',
    timeRange: '۱۹:۱۵ - ۲۰:۱۵',
    location: 'سالن آرامش',
    type: 'private',
    status: 'pending',
    capacityTotal: 1,
    capacityBooked: 1,
  },
  {
    id: 'slot-4',
    day: 'شنبه ۱۵ آذر',
    title: 'کلاس تمرین عملکردی و چربی‌سوزی',
    timeRange: '۲۰:۳۰ - ۲۱:۳۰',
    location: 'سالن B',
    type: 'group',
    status: 'open',
    capacityTotal: 10,
    capacityBooked: 6,
  },
  {
    id: 'slot-5',
    day: 'یکشنبه ۱۶ آذر',
    title: 'تمرین تخصصی پایین‌تنه',
    timeRange: '۱۶:۳۰ - ۱۷:۳۰',
    location: 'سالن اصلی (A)',
    type: 'group',
    status: 'open',
    capacityTotal: 6,
    capacityBooked: 3,
  },
  {
    id: 'slot-6',
    day: 'یکشنبه ۱۶ آذر',
    title: 'سانس خصوصی اصلاحی و انعطاف',
    athleteId: 'sarah',
    athleteName: 'سارا محمدی',
    timeRange: '۱۸:۰۰ - ۱۹:۰۰',
    location: 'سالن آرامش',
    type: 'private',
    status: 'confirmed',
    capacityTotal: 1,
    capacityBooked: 1,
  },
  {
    id: 'slot-7',
    day: 'دوشنبه ۱۷ آذر',
    title: 'تمرین قدرتی و استقامتی',
    timeRange: '۱۷:۳۰ - ۱۸:۳۰',
    location: 'سالن گروهی (B)',
    type: 'group',
    status: 'open',
    capacityTotal: 8,
    capacityBooked: 4,
  },
  {
    id: 'slot-8',
    day: 'سه‌شنبه ۱۸ آذر',
    title: 'تحلیل پیشرفت و وزن‌کشی',
    timeRange: '۱۹:۰۰ - ۱۹:۴۵',
    location: 'اتاق ارزیابی و سنجش',
    type: 'assessment',
    status: 'open',
    capacityTotal: 3,
    capacityBooked: 1,
  },
  {
    id: 'slot-9',
    day: 'چهارشنبه ۱۹ آذر',
    title: 'کلاس چربی‌سوزی اینتروال',
    timeRange: '۱۸:۰۰ - ۱۹:۰۰',
    location: 'سالن گروهی (B)',
    type: 'group',
    status: 'open',
    capacityTotal: 10,
    capacityBooked: 5,
  },
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    athleteId: 'sarah',
    sender: 'athlete',
    text: 'سلام مربی، عکس تمرین امروز رو برای بررسی وضعیت کمر و عمق اسکوات ارسال کردم.',
    imageUrl: AVA_IMAGES.progressPhoto1,
    imageAlt: 'عکس ارسالی سارا',
    timestamp: '۱۶:۴۰',
  },
  {
    id: 'msg-2',
    athleteId: 'sarah',
    sender: 'coach',
    text: 'عالیه سارا! فرم ستون فقرات کاملاً استاندارد شده. این تصویر الگوی حرکت بعدی هم برای هفته پنجم برات می‌فرستم.',
    imageUrl: AVA_IMAGES.animSquat,
    imageAlt: 'الگوی ارسالی مربی',
    timestamp: '۱۶:۴۸',
  },
  {
    id: 'msg-3',
    athleteId: 'ali',
    sender: 'athlete',
    text: 'سلام استاد، برای ست‌های پرس سینه وزنه رو ۵ کیلو اضافه کنم یا روی تکرار تمرکز کنم؟',
    timestamp: '۱۵:۲۰',
  },
  {
    id: 'msg-4',
    athleteId: 'mahsa',
    sender: 'athlete',
    text: 'سلام مربی، تمرینات اصلاحی کمر رو انجام دادم و درد ناحیه گودی کمر خیلی کمتر شده.',
    timestamp: '۱۳:۱۰',
  },
];

export const EXERCISE_ANIMATIONS: ExerciseAnimation[] = [
  {
    id: 'anim-squat',
    title: 'اسکوات کامل با هالتر',
    category: 'پایین‌تنه',
    targetMuscles: 'چهارسر ران، سرینی و ثبات تنه',
    description: 'عضلات پا و ثبات تنه • شامل زاویه روبرو و پهلو',
    image: AVA_IMAGES.animSquat,
    isFree: true,
    cues: [
      'پاها به اندازه عرض شانه و پنجه کمی رو به بیرون',
      'هم‌راستایی زانو با انگشتان پا در تمام طول حرکت',
      'حفظ سینه بالا و ستون فقرات خنثی تا عمق موازی زمین',
    ],
    breathing: 'هنگام پایین رفتن دم عمیق (حبس هوا در پایین) و در انتهای بالا آمدن بازدم کنترل‌شده.',
    mistakes: ['جمع شدن زانوها به سمت داخل', 'بلند شدن پاشنه پا از زمین', 'خم شدن بیش از حد کمر به جلو'],
  },
  {
    id: 'anim-bench',
    title: 'پرس سینه دمبل',
    category: 'بالاتنه',
    targetMuscles: 'سینه، سرشانه قدامی و پشت‌بازو',
    description: 'عضلات سینه و پشت‌بازو • راهنمای تنفس',
    image: AVA_IMAGES.animBench,
    isFree: true,
    cues: [
      'کتف‌ها را به نیمکت بچسبانید و قوس طبیعی کمر را حفظ کنید',
      'آرنج‌ها با زاویه ۴۵ درجه نسبت به تنه پایین بیایند',
      'فشار متمرکز بر عضله سینه هنگام بالا بردن دمبل‌ها',
    ],
    breathing: 'هنگام پایین آوردن دمبل‌ها دم و در حین پرس به سمت بالا بازدم.',
    mistakes: ['باز کردن کامل آرنج با زاویه ۹۰ درجه', 'قفل کردن ناگهانی مفصل آرنج در بالا'],
  },
  {
    id: 'anim-deadlift',
    title: 'ددلیفت رومانیایی',
    category: 'پایین‌تنه',
    targetMuscles: 'همسترینگ، سرینی و فیله کمر',
    description: 'فول‌بادی • زنجیره پشتی • نیازمند اشتراک جداگانه انیمیشن (۱۹۰,۰۰۰ تومان ماهانه)',
    image: AVA_IMAGES.animDeadlift,
    isFree: false,
    priceLabel: 'پکیج انیمیشن',
    cues: [
      'لگن را به سمت عقب هدایت کنید (Hip Hinge) و زانو را اندکی خم نگه دارید',
      'هالتر را مماس با ساق و ران حرکت دهید',
      'انقباض کامل باسن هنگام بازگشت به حالت ایستاده',
    ],
    breathing: 'پیش از شروع حرکت دم عمیق و پس از عبور هالتر از زانو در بالا بازدم.',
    mistakes: ['گرد شدن بخش تحتانی کمر', 'فاصله گرفتن هالتر از بدن', 'خم کردن بیش از حد زانو مثل اسکوات'],
  },
  {
    id: 'anim-corrective',
    title: 'پلانک و ثبات ستون فقرات',
    category: 'حرکات اصلاحی',
    targetMuscles: 'عضلات مرکزی (Core)، عرضی شکم و کمر',
    description: 'تقویت عضلات عمقی کمر و اصلاح گودی کمر • زاویه ۳۶۰ درجه',
    image: AVA_IMAGES.animSquat,
    isFree: false,
    priceLabel: 'پکیج انیمیشن',
    cues: [
      'آرنج‌ها دقیقاً زیر شانه قرار گیرند',
      'شکم و سرینی را همزمان منقبض نگه دارید',
      'سر در امتداد ستون فقرات و نگاه رو به زمین',
    ],
    breathing: 'تنفس آرام و ریتمیک بدون حبس نفس در طول نگهداری حرکت.',
    mistakes: ['افتادگی لگن به سمت پایین', 'بالا بردن بیش از حد باسن'],
  },
  {
    id: 'anim-row',
    title: 'زیربغل هالتر خم',
    category: 'بالاتنه',
    targetMuscles: 'پشتی بزرگ (لت)، ذوزنقه‌ای و پشت سرشانه',
    description: 'توسعه پهنای کمر و اصلاح قوز پشتی • پکیج ویژه',
    image: AVA_IMAGES.animBench,
    isFree: false,
    priceLabel: 'پکیج انیمیشن',
    cues: [
      'تنه با زاویه ۴۵ درجه رو به جلو و کمر کاملاً صاف',
      'کشش هالتر به سمت ناف با هدایت آرنج‌ها به عقب',
      'مکث کوتاه در نقطه اوج انقباض کتف‌ها',
    ],
    breathing: 'هنگام کشیدن هالتر به سمت بدن بازدم و هنگام پایین بردن دم.',
    mistakes: ['ضربه زدن با کمر برای بلند کردن وزنه', 'بالا انداختن شانه‌ها'],
  },
  {
    id: 'anim-hinge-stretch',
    title: 'تمرین اصلاحی تحرک لگن و کمر',
    category: 'حرکات اصلاحی',
    targetMuscles: 'فلکسور لگن، سرینی و ثبات‌دهنده‌های کمر',
    description: 'بهبود دامنه حرکتی لگن و کاهش فشار کمری • رایگان',
    image: AVA_IMAGES.animDeadlift,
    isFree: true,
    cues: [
      'حرکت آهسته و کنترل‌شده بدون فشار ناگهانی به مفاصل',
      'حفظ تعادل تنه در هر تکرار',
    ],
    breathing: 'بازدم عمیق در فاز کشش برای رهاسازی تنش عضلانی.',
    mistakes: ['تند انجام دادن حرکت بدون کنترل تنفسی'],
  },
];

export const INITIAL_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: 'tx-1',
    athleteName: 'علی کریمی',
    description: 'اشتراک ۳ ماهه باشگاه + انیمیشن حرکات',
    trackingCode: '84920144',
    date: '۱۵ آذر',
    amount: 2740000,
    status: 'موفق',
    includesAnimation: true,
  },
  {
    id: 'tx-2',
    athleteName: 'مهسا تهرانی',
    description: 'اشتراک جداگانه انیمیشن حرکات',
    trackingCode: '84919820',
    date: '۱۴ آذر',
    amount: 190000,
    status: 'موفق',
    includesAnimation: true,
  },
];

export const INITIAL_REMINDER_SETTINGS: ReminderSettings = {
  threeDaysBefore: true,
  programEndSms: true,
  animationRenewal: true,
};

export function formatPersianPrice(amount: number): string {
  return new Intl.NumberFormat('fa-IR').format(amount);
}

export function toPersianDigits(value: number | string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(value).replace(/\d/g, (d) => persianDigits[Number(d)] ?? d);
}
