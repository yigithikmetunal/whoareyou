import { AppData, NotificationLanguageMode } from '../types';

export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getLastNDays(n: number): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push(toDateKey(d));
  }
  return days;
}

export function getShortDayLabel(dateKey: string, lang: 'tr' | 'en'): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const namesTr = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  const namesEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return lang === 'tr' ? namesTr[dt.getDay()] : namesEn[dt.getDay()];
}

export function calculateHabitStreak(completedDates: string[]): { current: number; best: number } {
  if (!completedDates.length) return { current: 0, best: 0 };
  const set = new Set(completedDates);

  // Current streak (today or yesterday counts as active)
  let current = 0;
  const cursor = new Date();
  if (!set.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (set.has(toDateKey(cursor))) {
    current++;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Best streak across sorted dates
  const sorted = Array.from(set).sort();
  let best = 0;
  let run = 0;
  let prevTime: number | null = null;
  for (const key of sorted) {
    const [y, m, d] = key.split('-').map(Number);
    const t = new Date(y, m - 1, d).getTime();
    if (prevTime !== null && Math.round((t - prevTime) / 86400000) === 1) {
      run++;
    } else {
      run = 1;
    }
    if (run > best) best = run;
    prevTime = t;
  }

  return { current, best };
}

export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function formatBilingualNotification(
  mode: NotificationLanguageMode,
  trTitle: string,
  trBody: string,
  enTitle: string,
  enBody: string
): { title: string; body: string } {
  if (mode === 'tr') return { title: `WhoAreYou — ${trTitle}`, body: trBody };
  if (mode === 'en') return { title: `WhoAreYou — ${enTitle}`, body: enBody };
  return {
    title: `WhoAreYou — ${trTitle} / ${enTitle}`,
    body: `TR: ${trBody}\nEN: ${enBody}`
  };
}

export async function dispatchDesktopNotification(
  enabled: boolean,
  mode: NotificationLanguageMode,
  trTitle: string,
  trBody: string,
  enTitle: string,
  enBody: string
): Promise<boolean> {
  if (!enabled) return false;
  const { title, body } = formatBilingualNotification(mode, trTitle, trBody, enTitle, enBody);

  if (window.whoAreYouDesktop) {
    const res = await window.whoAreYouDesktop.sendNotification({ title, body });
    return res.ok;
  }

  if (typeof Notification !== 'undefined') {
    if (Notification.permission === 'granted') {
      new Notification(title, { body });
      return true;
    }
    if (Notification.permission !== 'denied') {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        new Notification(title, { body });
        return true;
      }
    }
  }
  return false;
}

export function playChime(enabled: boolean): void {
  if (!enabled) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.48);
    });
  } catch {
    // Ignore audio context restriction errors
  }
}

export function createInitialData(): AppData {
  const today = toDateKey();
  const days = getLastNDays(7);
  const yesterday = days[days.length - 2];
  const twoDaysAgo = days[days.length - 3];

  return {
    tasks: [
      {
        id: 'seed-1',
        title: 'Günün en kritik 3 hedefini belirle',
        notes: 'Sabah ilk 15 dakikada öncelikleri netleştir.',
        category: 'work',
        priority: 'high',
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: today,
        dueTime: '09:30',
        estimatedPomodoros: 2,
        completedPomodoros: 0,
        subtasks: [
          { id: 'st-1', title: 'Acil işleri listele', done: true },
          { id: 'st-2', title: 'Derin çalışma bloğu ayır', done: false }
        ]
      },
      {
        id: 'seed-2',
        title: '30 dakika spor veya yürüyüş',
        category: 'health',
        priority: 'medium',
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: today,
        dueTime: '18:00',
        estimatedPomodoros: 1,
        completedPomodoros: 0,
        subtasks: []
      },
      {
        id: 'seed-3',
        title: '25 sayfa kitap / teknik okuma',
        category: 'learning',
        priority: 'low',
        completed: true,
        createdAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
        dueDate: today,
        estimatedPomodoros: 1,
        completedPomodoros: 1,
        subtasks: []
      }
    ],
    habits: [
      {
        id: 'hab-1',
        title: '2L Su İç',
        category: 'health',
        color: '#34d399',
        targetDaysPerWeek: 7,
        completedDates: [twoDaysAgo, yesterday, today],
        createdAt: new Date().toISOString()
      },
      {
        id: 'hab-2',
        title: '45 Dk Derin Çalışma',
        category: 'work',
        color: '#818cf8',
        targetDaysPerWeek: 6,
        completedDates: [twoDaysAgo, yesterday],
        createdAt: new Date().toISOString()
      },
      {
        id: 'hab-3',
        title: 'Gece Ekranı Erken Kapat',
        category: 'personal',
        color: '#38bdf8',
        targetDaysPerWeek: 5,
        completedDates: [yesterday],
        createdAt: new Date().toISOString()
      }
    ],
    schedule: [
      {
        id: 'blk-1',
        date: today,
        startTime: '09:00',
        endTime: '11:00',
        title: 'Derin Odak Bloğu',
        category: 'work',
        completed: false
      },
      {
        id: 'blk-2',
        date: today,
        startTime: '14:00',
        endTime: '15:30',
        title: 'Öğrenme & Gelişim',
        category: 'learning',
        completed: false
      },
      {
        id: 'blk-3',
        date: today,
        startTime: '18:00',
        endTime: '19:00',
        title: 'Spor & Hareket',
        category: 'health',
        completed: false
      }
    ],
    journals: {
      [yesterday]: {
        date: yesterday,
        mood: 4,
        wins: 'Planlanan çalışma bloklarının çoğunu kesintisiz bitirdim.',
        focusTomorrow: 'Sabah ilk iş yüksek öncelikli görevleri kapatmak.',
        notes: 'Gece odak modu gözleri çok daha az yoruyor.',
        updatedAt: new Date().toISOString()
      }
    },
    focusSessions: [
      {
        id: 'fs-1',
        date: twoDaysAgo,
        startedAt: new Date().toISOString(),
        durationMinutes: 50,
        mode: 'focus'
      },
      {
        id: 'fs-2',
        date: yesterday,
        startedAt: new Date().toISOString(),
        durationMinutes: 75,
        mode: 'focus'
      },
      {
        id: 'fs-3',
        date: today,
        startedAt: new Date().toISOString(),
        durationMinutes: 25,
        taskId: 'seed-3',
        taskTitle: '25 sayfa kitap / teknik okuma',
        mode: 'focus'
      }
    ],
    settings: {
      userName: '',
      language: 'tr',
      notificationMode: 'both',
      notificationsEnabled: true,
      motivationalIntervalMinutes: 60,
      focusMinutes: 25,
      shortBreakMinutes: 5,
      longBreakMinutes: 15,
      soundEnabled: true
    }
  };
}
