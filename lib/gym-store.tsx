'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  Athlete,
  ChatMessage,
  INITIAL_ATHLETES,
  INITIAL_MESSAGES,
  INITIAL_REMINDER_SETTINGS,
  INITIAL_SLOTS,
  INITIAL_TRANSACTIONS,
  PaymentTransaction,
  ReminderSettings,
  TimeSlot,
  toPersianDigits,
} from './gym-data';

interface GymState {
  currentAthleteId: string;
  athletes: Athlete[];
  slots: TimeSlot[];
  messages: ChatMessage[];
  transactions: PaymentTransaction[];
  reminderSettings: ReminderSettings;
  baseMonthlyRevenue: number;
  baseAnimationRevenue: number;
  baseTransactionsCount: number;
}

interface GymContextValue extends GymState {
  isHydrated: boolean;
  currentAthlete: Athlete;
  setCurrentAthleteId: (id: string) => void;
  loginAthlete: (phone: string) => Athlete;
  registerAthlete: (input: { name: string; phone: string; goal: string }) => Athlete;
  approveSlot: (slotId: string) => void;
  bookSlot: (slotId: string, athleteId?: string) => void;
  cancelSlotBooking: (slotId: string, athleteId?: string) => void;
  addTimeSlot: (input: { day: string; title: string; timeRange: string; capacity: number; location: string }) => void;
  sendMessage: (input: { athleteId: string; sender: 'athlete' | 'coach'; text: string; imageUrl?: string; imageAlt?: string }) => void;
  assignAnimationToAthlete: (athleteId: string, exerciseTitle: string, animationId: string) => void;
  saveAthleteProgram: (input: {
    athleteId: string;
    exerciseTitle: string;
    sets: number;
    reps: number;
    nextReminderDate: string;
  }) => void;
  sendReminder: (athleteId: string, type: 'sms' | 'payment_link') => void;
  toggleReminderSetting: (key: keyof ReminderSettings) => void;
  completePayment: (input: {
    athleteId: string;
    planType: 'gym' | 'animation' | 'bundle';
    amount: number;
  }) => PaymentTransaction;
}

const STORAGE_KEY = 'ava-gym-state-v1';

const DEFAULT_STATE: GymState = {
  currentAthleteId: 'sarah',
  athletes: INITIAL_ATHLETES,
  slots: INITIAL_SLOTS,
  messages: INITIAL_MESSAGES,
  transactions: INITIAL_TRANSACTIONS,
  reminderSettings: INITIAL_REMINDER_SETTINGS,
  baseMonthlyRevenue: 45670000,
  baseAnimationRevenue: 3230000,
  baseTransactionsCount: 32,
};

const GymContext = createContext<GymContextValue | null>(null);

export function GymProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GymState>(DEFAULT_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<GymState>;
          setState((prev) => ({
            ...prev,
            ...parsed,
            athletes: parsed.athletes?.length ? parsed.athletes : prev.athletes,
            slots: parsed.slots?.length ? parsed.slots : prev.slots,
            messages: parsed.messages?.length ? parsed.messages : prev.messages,
            transactions: parsed.transactions?.length ? parsed.transactions : prev.transactions,
            reminderSettings: parsed.reminderSettings ?? prev.reminderSettings,
          }));
        }
      } catch {
        // ignore invalid storage
      }
      setIsHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state, isHydrated]);

  const currentAthlete =
    state.athletes.find((a) => a.id === state.currentAthleteId) ?? state.athletes[0];

  const setCurrentAthleteId = useCallback((id: string) => {
    setState((prev) => ({ ...prev, currentAthleteId: id }));
  }, []);

  const loginAthlete = useCallback((phone: string) => {
    let matched: Athlete | undefined;
    setState((prev) => {
      matched = prev.athletes.find((a) => a.phone === phone.trim()) ?? prev.athletes[0];
      return { ...prev, currentAthleteId: matched.id };
    });
    return matched ?? state.athletes[0];
  }, [state.athletes]);

  const registerAthlete = useCallback((input: { name: string; phone: string; goal: string }) => {
    const cleanName = input.name.trim() || 'ورزشکار جدید';
    const newAthlete: Athlete = {
      id: `athlete-${Date.now()}`,
      name: cleanName,
      phone: input.phone.trim(),
      initial: cleanName.charAt(0),
      goal: input.goal,
      programName: `برنامه ${input.goal}`,
      weekProgress: 'هفته ۱ از ۶',
      gymDaysLeft: 30,
      gymActive: true,
      animationActive: false,
      nextReminderDate: '۱۴۰۴/۱۰/۱۵',
      workouts: [
        {
          id: `w-${Date.now()}`,
          exerciseTitle: 'اسکوات کامل با هالتر',
          sets: 3,
          reps: 12,
          notes: 'برنامه پایه آشنایی با فرم صحیح حرکات',
          animationId: 'anim-squat',
        },
      ],
    };
    setState((prev) => ({
      ...prev,
      athletes: [newAthlete, ...prev.athletes],
      currentAthleteId: newAthlete.id,
    }));
    return newAthlete;
  }, []);

  const approveSlot = useCallback((slotId: string) => {
    setState((prev) => ({
      ...prev,
      slots: prev.slots.map((s) => (s.id === slotId ? { ...s, status: 'confirmed' } : s)),
    }));
  }, []);

  const bookSlot = useCallback((slotId: string, athleteId?: string) => {
    setState((prev) => {
      const targetId = athleteId ?? prev.currentAthleteId;
      const athlete = prev.athletes.find((a) => a.id === targetId);
      return {
        ...prev,
        slots: prev.slots.map((s) => {
          if (s.id !== slotId) return s;
          if (s.type === 'group') {
            if (s.capacityBooked >= s.capacityTotal) return s;
            const nextBooked = s.capacityBooked + 1;
            return {
              ...s,
              capacityBooked: nextBooked,
              athleteId: targetId,
              athleteName: athlete?.name,
              status: nextBooked >= s.capacityTotal ? 'confirmed' : 'open',
            };
          }
          return {
            ...s,
            athleteId: targetId,
            athleteName: athlete?.name,
            capacityBooked: 1,
            status: 'pending',
          };
        }),
      };
    });
  }, []);

  const cancelSlotBooking = useCallback((slotId: string, athleteId?: string) => {
    setState((prev) => {
      const targetId = athleteId ?? prev.currentAthleteId;
      return {
        ...prev,
        slots: prev.slots.map((s) => {
          if (s.id !== slotId) return s;
          if (s.type === 'group') {
            return {
              ...s,
              capacityBooked: Math.max(0, s.capacityBooked - 1),
              athleteId: s.athleteId === targetId ? undefined : s.athleteId,
              status: 'open',
            };
          }
          return {
            ...s,
            athleteId: undefined,
            athleteName: undefined,
            capacityBooked: 0,
            status: 'open',
          };
        }),
      };
    });
  }, []);

  const addTimeSlot = useCallback(
    (input: { day: string; title: string; timeRange: string; capacity: number; location: string }) => {
      const newSlot: TimeSlot = {
        id: `slot-${Date.now()}`,
        day: input.day,
        title: input.title.trim() || 'سانس تمرینی جدید',
        timeRange: toPersianDigits(input.timeRange.trim() || '21:30'),
        location: input.location,
        type: input.capacity > 1 ? 'group' : 'private',
        status: 'open',
        capacityTotal: Math.max(1, input.capacity),
        capacityBooked: 0,
      };
      setState((prev) => ({
        ...prev,
        slots: [...prev.slots, newSlot],
      }));
    },
    []
  );

  const sendMessage = useCallback(
    (input: {
      athleteId: string;
      sender: 'athlete' | 'coach';
      text: string;
      imageUrl?: string;
      imageAlt?: string;
    }) => {
      const now = new Date();
      const time = toPersianDigits(
        `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      );
      const msg: ChatMessage = {
        id: `msg-${Date.now()}`,
        athleteId: input.athleteId,
        sender: input.sender,
        text: input.text,
        imageUrl: input.imageUrl,
        imageAlt: input.imageAlt,
        timestamp: time,
      };
      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, msg],
      }));
    },
    []
  );

  const assignAnimationToAthlete = useCallback(
    (athleteId: string, exerciseTitle: string, animationId: string) => {
      setState((prev) => ({
        ...prev,
        athletes: prev.athletes.map((a) => {
          if (a.id !== athleteId) return a;
          const exists = a.workouts.some((w) => w.exerciseTitle === exerciseTitle);
          if (exists) return a;
          return {
            ...a,
            workouts: [
              ...a.workouts,
              {
                id: `w-${Date.now()}`,
                exerciseTitle,
                sets: 3,
                reps: 12,
                animationId,
                notes: 'افزوده‌شده توسط مربی از کتابخانه انیمیشن',
              },
            ],
          };
        }),
      }));
    },
    []
  );

  const saveAthleteProgram = useCallback(
    (input: {
      athleteId: string;
      exerciseTitle: string;
      sets: number;
      reps: number;
      nextReminderDate: string;
    }) => {
      setState((prev) => ({
        ...prev,
        athletes: prev.athletes.map((a) => {
          if (a.id !== input.athleteId) return a;
          const rest = a.workouts.filter((w) => w.exerciseTitle !== input.exerciseTitle);
          return {
            ...a,
            nextReminderDate: input.nextReminderDate,
            workouts: [
              {
                id: `w-${Date.now()}`,
                exerciseTitle: input.exerciseTitle,
                sets: input.sets,
                reps: input.reps,
                notes: 'تنظیم‌شده توسط سرمربی',
              },
              ...rest,
            ],
          };
        }),
      }));
    },
    []
  );

  const sendReminder = useCallback((athleteId: string, type: 'sms' | 'payment_link') => {
    setState((prev) => ({
      ...prev,
      athletes: prev.athletes.map((a) => {
        if (a.id !== athleteId) return a;
        return {
          ...a,
          reminderSent: type === 'sms' ? true : a.reminderSent,
          paymentLinkSent: type === 'payment_link' ? true : a.paymentLinkSent,
        };
      }),
    }));
  }, []);

  const toggleReminderSetting = useCallback((key: keyof ReminderSettings) => {
    setState((prev) => ({
      ...prev,
      reminderSettings: {
        ...prev.reminderSettings,
        [key]: !prev.reminderSettings[key],
      },
    }));
  }, []);

  const completePayment = useCallback(
    (input: { athleteId: string; planType: 'gym' | 'animation' | 'bundle'; amount: number }) => {
      const trackingCode = String(84920145 + Math.floor(Math.random() * 80000));
      let createdTx: PaymentTransaction = {
        id: `tx-${Date.now()}`,
        athleteName: 'ورزشکار',
        description: '',
        trackingCode,
        date: '۱۵ آذر',
        amount: input.amount,
        status: 'موفق',
        includesAnimation: input.planType !== 'gym',
      };

      setState((prev) => {
        const athlete = prev.athletes.find((a) => a.id === input.athleteId) ?? prev.athletes[0];
        const descMap = {
          gym: 'تمدید اشتراک ماهانه باشگاه آوا',
          animation: 'اشتراک جداگانه انیمیشن حرکات',
          bundle: 'اشتراک باشگاه آوا + پکیج انیمیشن حرکات',
        };
        createdTx = {
          ...createdTx,
          athleteName: athlete.name,
          description: descMap[input.planType],
        };

        return {
          ...prev,
          transactions: [createdTx, ...prev.transactions],
          athletes: prev.athletes.map((a) => {
            if (a.id !== athlete.id) return a;
            return {
              ...a,
              gymActive: input.planType === 'gym' || input.planType === 'bundle' ? true : a.gymActive,
              gymDaysLeft:
                input.planType === 'gym' || input.planType === 'bundle'
                  ? a.gymDaysLeft + 30
                  : a.gymDaysLeft,
              animationActive:
                input.planType === 'animation' || input.planType === 'bundle'
                  ? true
                  : a.animationActive,
              reminderSent: false,
              paymentLinkSent: false,
            };
          }),
        };
      });

      return createdTx;
    },
    []
  );

  return (
    <GymContext.Provider
      value={{
        ...state,
        isHydrated,
        currentAthlete,
        setCurrentAthleteId,
        loginAthlete,
        registerAthlete,
        approveSlot,
        bookSlot,
        cancelSlotBooking,
        addTimeSlot,
        sendMessage,
        assignAnimationToAthlete,
        saveAthleteProgram,
        sendReminder,
        toggleReminderSetting,
        completePayment,
      }}
    >
      {children}
    </GymContext.Provider>
  );
}

export function useGym() {
  const ctx = useContext(GymContext);
  if (!ctx) throw new Error('useGym must be used within GymProvider');
  return ctx;
}
