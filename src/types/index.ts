export type Language = 'tr' | 'en';
export type NotificationLanguageMode = 'tr' | 'en' | 'both';
export type Priority = 'high' | 'medium' | 'low';
export type Category = 'work' | 'personal' | 'health' | 'learning' | 'finance';
export type MoodLevel = 1 | 2 | 3 | 4 | 5;
export type TabId =
  | 'dashboard'
  | 'tasks'
  | 'habits'
  | 'focus'
  | 'schedule'
  | 'journal'
  | 'analytics'
  | 'settings';

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  notes?: string;
  category: Category;
  priority: Priority;
  completed: boolean;
  createdAt: string;
  completedAt?: string;
  dueDate: string; // YYYY-MM-DD
  dueTime?: string; // HH:mm
  estimatedPomodoros: number;
  completedPomodoros: number;
  subtasks: Subtask[];
}

export interface HabitItem {
  id: string;
  title: string;
  category: Category;
  color: string;
  targetDaysPerWeek: number;
  completedDates: string[]; // YYYY-MM-DD[]
  createdAt: string;
}

export interface TimeBlock {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  title: string;
  category: Category;
  completed: boolean;
  reminderSent?: boolean;
}

export interface JournalEntry {
  date: string; // YYYY-MM-DD
  mood: MoodLevel;
  wins: string;
  focusTomorrow: string;
  notes: string;
  updatedAt: string;
}

export interface FocusSessionRecord {
  id: string;
  date: string; // YYYY-MM-DD
  startedAt: string;
  durationMinutes: number;
  taskId?: string;
  taskTitle?: string;
  mode: 'focus' | 'shortBreak' | 'longBreak';
}

export interface AppSettings {
  userName: string;
  language: Language;
  notificationMode: NotificationLanguageMode;
  notificationsEnabled: boolean;
  motivationalIntervalMinutes: number; // 0 = off, 30, 60, 120
  focusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  soundEnabled: boolean;
}

export interface AppData {
  tasks: TaskItem[];
  habits: HabitItem[];
  schedule: TimeBlock[];
  journals: Record<string, JournalEntry>;
  focusSessions: FocusSessionRecord[];
  settings: AppSettings;
}

export interface DesktopBridge {
  sendNotification: (payload: { title: string; body: string; silent?: boolean }) => Promise<{ ok: boolean; reason?: string }>;
  loadData: () => Promise<AppData | null>;
  saveData: (data: AppData) => Promise<{ ok: boolean; reason?: string }>;
  getAppInfo: () => Promise<{ isElectron: boolean; platform: string; version: string }>;
}

declare global {
  interface Window {
    whoAreYouDesktop?: DesktopBridge;
  }
}
