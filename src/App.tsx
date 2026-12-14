import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarClock,
  CheckSquare,
  Flame,
  LayoutDashboard,
  Settings,
  Timer
} from 'lucide-react';
import {
  AppData,
  AppSettings,
  Category,
  JournalEntry,
  Language,
  Priority,
  TabId
} from './types';
import { getT } from './data/i18n';
import { getRandomQuote, MotivationalQuote } from './data/quotes';
import {
  createInitialData,
  dispatchDesktopNotification,
  generateId,
  playChime,
  toDateKey
} from './utils/helpers';
import { DashboardView } from './components/DashboardView';
import { TasksView } from './components/TasksView';
import { HabitsView } from './components/HabitsView';
import { FocusView, TimerMode } from './components/FocusView';
import { ScheduleView } from './components/ScheduleView';
import { JournalView } from './components/JournalView';
import { AnalyticsView } from './components/AnalyticsView';
import { SettingsView } from './components/SettingsView';

const STORAGE_KEY = 'whoareyou_data_v1';

function loadInitialLocal(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppData;
      if (parsed && Array.isArray(parsed.tasks) && parsed.settings) {
        return parsed;
      }
    }
  } catch {
    // Fallback to starter data
  }
  return createInitialData();
}

export const App: React.FC = () => {
  const [data, setData] = useState<AppData>(() => loadInitialLocal());
  const [hydrated, setHydrated] = useState(false);
  const [isElectron, setIsElectron] = useState(Boolean(window.whoAreYouDesktop));
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [quote, setQuote] = useState<MotivationalQuote>(() => getRandomQuote());
  const [toast, setToast] = useState<string>('');

  // Persistent Pomodoro timer state
  const [timerMode, setTimerMode] = useState<TimerMode>('focus');
  const [secondsLeft, setSecondsLeft] = useState<number>(data.settings.focusMinutes * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [linkedTaskId, setLinkedTaskId] = useState<string>('');

  const dataRef = useRef(data);
  dataRef.current = data;

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  // Hydrate from Electron local JSON file if available
  useEffect(() => {
    let active = true;
    async function hydrate() {
      if (window.whoAreYouDesktop) {
        setIsElectron(true);
        const diskData = await window.whoAreYouDesktop.loadData();
        if (active && diskData && Array.isArray(diskData.tasks) && diskData.settings) {
          setData(diskData);
          setSecondsLeft(diskData.settings.focusMinutes * 60);
        }
      }
      if (active) setHydrated(true);
    }
    hydrate();
    return () => {
      active = false;
    };
  }, []);

  // Persist changes to localStorage and Electron userData file
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
    if (window.whoAreYouDesktop) {
      window.whoAreYouDesktop.saveData(data);
    }
  }, [data, hydrated]);

  const getDurationForMode = useCallback(
    (mode: TimerMode, settings: AppSettings) => {
      if (mode === 'focus') return settings.focusMinutes * 60;
      if (mode === 'shortBreak') return settings.shortBreakMinutes * 60;
      return settings.longBreakMinutes * 60;
    },
    []
  );

  const handleTimerComplete = useCallback(
    (completedMode: TimerMode) => {
      const current = dataRef.current;
      const { settings } = current;
      playChime(settings.soundEnabled);

      if (completedMode === 'focus') {
        const linkedTask = current.tasks.find((t) => t.id === linkedTaskId);
        const sessionRecord = {
          id: generateId(),
          date: toDateKey(),
          startedAt: new Date().toISOString(),
          durationMinutes: settings.focusMinutes,
          taskId: linkedTask?.id,
          taskTitle: linkedTask?.title,
          mode: 'focus' as const
        };

        setData((prev) => ({
          ...prev,
          focusSessions: [...prev.focusSessions, sessionRecord],
          tasks: linkedTask
            ? prev.tasks.map((t) =>
                t.id === linkedTask.id
                  ? { ...t, completedPomodoros: t.completedPomodoros + 1 }
                  : t
              )
            : prev.tasks
        }));

        dispatchDesktopNotification(
          settings.notificationsEnabled,
          settings.notificationMode,
          'Odak Oturumu Tamamlandı!',
          `${settings.focusMinutes} dakikalık derin çalışma bitti. Kısa bir mola ver.`,
          'Focus Session Complete!',
          `${settings.focusMinutes} minutes of deep work done. Time for a short break.`
        );

        setTimerMode('shortBreak');
        setSecondsLeft(settings.shortBreakMinutes * 60);
      } else {
        dispatchDesktopNotification(
          settings.notificationsEnabled,
          settings.notificationMode,
          'Mola Bitti!',
          'Yeni bir odak oturumuna hazır mısın? Hadi devam edelim.',
          'Break Is Over!',
          'Ready for your next focus session? Let’s keep the momentum going.'
        );

        setTimerMode('focus');
        setSecondsLeft(settings.focusMinutes * 60);
      }
    },
    [linkedTaskId]
  );

  // Countdown tick
  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          handleTimerComplete(timerMode);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning, timerMode, handleTimerComplete]);

  // Periodic motivational quote desktop notifications
  useEffect(() => {
    const mins = data.settings.motivationalIntervalMinutes;
    if (!data.settings.notificationsEnabled || mins <= 0) return;

    const id = setInterval(() => {
      const q = getRandomQuote();
      setQuote(q);
      dispatchDesktopNotification(
        true,
        dataRef.current.settings.notificationMode,
        `Motivasyon (${q.tagTr})`,
        `${q.tr} — ${q.author}`,
        `Motivation (${q.tagEn})`,
        `${q.en} — ${q.author}`
      );
    }, mins * 60 * 1000);

    return () => clearInterval(id);
  }, [data.settings.notificationsEnabled, data.settings.motivationalIntervalMinutes]);

  // Schedule block start-time reminders (checked every 30s)
  useEffect(() => {
    const id = setInterval(() => {
      const current = dataRef.current;
      if (!current.settings.notificationsEnabled) return;
      const now = new Date();
      const todayKey = toDateKey(now);
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const dueBlocks = current.schedule.filter(
        (b) => b.date === todayKey && !b.completed && !b.reminderSent && b.startTime === hhmm
      );

      if (dueBlocks.length > 0) {
        dueBlocks.forEach((b) => {
          dispatchDesktopNotification(
            true,
            current.settings.notificationMode,
            'Zaman Bloğu Başlıyor',
            `${b.startTime} - ${b.endTime}: ${b.title}`,
            'Time Block Starting',
            `${b.startTime} - ${b.endTime}: ${b.title}`
          );
        });

        const sentIds = new Set(dueBlocks.map((b) => b.id));
        setData((prev) => ({
          ...prev,
          schedule: prev.schedule.map((b) =>
            sentIds.has(b.id) ? { ...b, reminderSent: true } : b
          )
        }));
      }
    }, 30000);

    return () => clearInterval(id);
  }, []);

  // Handlers
  const handleAddTask = (payload: {
    title: string;
    notes: string;
    category: Category;
    priority: Priority;
    dueDate: string;
    dueTime: string;
    estimatedPomodoros: number;
  }) => {
    setData((prev) => ({
      ...prev,
      tasks: [
        {
          id: generateId(),
          title: payload.title,
          notes: payload.notes || undefined,
          category: payload.category,
          priority: payload.priority,
          completed: false,
          createdAt: new Date().toISOString(),
          dueDate: payload.dueDate || toDateKey(),
          dueTime: payload.dueTime || undefined,
          estimatedPomodoros: payload.estimatedPomodoros,
          completedPomodoros: 0,
          subtasks: []
        },
        ...prev.tasks
      ]
    }));
  };

  const handleQuickAddTask = (title: string) => {
    handleAddTask({
      title,
      notes: '',
      category: 'personal',
      priority: 'medium',
      dueDate: toDateKey(),
      dueTime: '',
      estimatedPomodoros: 1
    });
  };

  const handleToggleTask = (id: string) => {
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              completedAt: !task.completed ? new Date().toISOString() : undefined
            }
          : task
      )
    }));
  };

  const handleDeleteTask = (id: string) => {
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id)
    }));
    if (linkedTaskId === id) setLinkedTaskId('');
  };

  const handleAddSubtask = (taskId: string, title: string) => {
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId
          ? { ...t, subtasks: [...t.subtasks, { id: generateId(), title, done: false }] }
          : t
      )
    }));
  };

  const handleToggleSubtask = (taskId: string, subtaskId: string) => {
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subtasks: t.subtasks.map((s) =>
                s.id === subtaskId ? { ...s, done: !s.done } : s
              )
            }
          : t
      )
    }));
  };

  const handleDeleteSubtask = (taskId: string, subtaskId: string) => {
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId
          ? { ...t, subtasks: t.subtasks.filter((s) => s.id !== subtaskId) }
          : t
      )
    }));
  };

  const handleFocusTask = (taskId: string) => {
    setLinkedTaskId(taskId);
    setTimerMode('focus');
    setSecondsLeft(data.settings.focusMinutes * 60);
    setActiveTab('focus');
  };

  const handleAddHabit = (title: string, category: Category, color: string, targetDaysPerWeek: number) => {
    setData((prev) => ({
      ...prev,
      habits: [
        ...prev.habits,
        {
          id: generateId(),
          title,
          category,
          color,
          targetDaysPerWeek,
          completedDates: [],
          createdAt: new Date().toISOString()
        }
      ]
    }));
  };

  const handleToggleHabitDate = (habitId: string, dateKey: string) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const exists = h.completedDates.includes(dateKey);
        return {
          ...h,
          completedDates: exists
            ? h.completedDates.filter((d) => d !== dateKey)
            : [...h.completedDates, dateKey]
        };
      })
    }));
  };

  const handleDeleteHabit = (habitId: string) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId)
    }));
  };

  const handleAddBlock = (payload: {
    date: string;
    startTime: string;
    endTime: string;
    title: string;
    category: Category;
  }) => {
    setData((prev) => ({
      ...prev,
      schedule: [
        ...prev.schedule,
        {
          id: generateId(),
          ...payload,
          completed: false
        }
      ]
    }));
  };

  const handleToggleBlock = (id: string) => {
    setData((prev) => ({
      ...prev,
      schedule: prev.schedule.map((b) =>
        b.id === id ? { ...b, completed: !b.completed } : b
      )
    }));
  };

  const handleDeleteBlock = (id: string) => {
    setData((prev) => ({
      ...prev,
      schedule: prev.schedule.filter((b) => b.id !== id)
    }));
  };

  const handleSaveJournal = (entry: JournalEntry) => {
    setData((prev) => ({
      ...prev,
      journals: {
        ...prev.journals,
        [entry.date]: entry
      }
    }));
  };

  const handleUpdateSettings = (partial: Partial<AppSettings>) => {
    setData((prev) => {
      const nextSettings = { ...prev.settings, ...partial };
      if (!isRunning) {
        setSecondsLeft(getDurationForMode(timerMode, nextSettings));
      }
      return { ...prev, settings: nextSettings };
    });
  };

  const handlePushQuoteNotification = async () => {
    const ok = await dispatchDesktopNotification(
      true,
      data.settings.notificationMode,
      `Günün Sözü (${quote.tagTr})`,
      `${quote.tr} — ${quote.author}`,
      `Daily Quote (${quote.tagEn})`,
      `${quote.en} — ${quote.author}`
    );
    const t = getT(data.settings.language);
    showToast(ok ? t.settings.testSent : 'TR/EN: ' + (data.settings.language === 'tr' ? quote.tr : quote.en));
  };

  const handleChangeTimerMode = (mode: TimerMode) => {
    setIsRunning(false);
    setTimerMode(mode);
    setSecondsLeft(getDurationForMode(mode, data.settings));
  };

  const handleSkipTimer = () => {
    setIsRunning(false);
    const next: TimerMode = timerMode === 'focus' ? 'shortBreak' : 'focus';
    setTimerMode(next);
    setSecondsLeft(getDurationForMode(next, data.settings));
  };

  const lang = data.settings.language;
  const t = getT(lang);
  const pendingTasksCount = data.tasks.filter((task) => !task.completed).length;

  const navItems: { id: TabId; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: t.nav.dashboard, icon: <LayoutDashboard size={16} /> },
    { id: 'tasks', label: t.nav.tasks, icon: <CheckSquare size={16} />, badge: pendingTasksCount || undefined },
    { id: 'habits', label: t.nav.habits, icon: <Flame size={16} /> },
    { id: 'focus', label: lang === 'tr' ? 'Odak' : 'Focus', icon: <Timer size={16} /> },
    { id: 'schedule', label: lang === 'tr' ? 'Çizelge' : 'Schedule', icon: <CalendarClock size={16} /> },
    { id: 'journal', label: lang === 'tr' ? 'Günlük' : 'Journal', icon: <BookOpen size={16} /> },
    { id: 'analytics', label: lang === 'tr' ? 'İstatistik' : 'Stats', icon: <BarChart3 size={16} /> }
  ];

  const miniMin = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const miniSec = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          <div className="brand-inline" onClick={() => setActiveTab('dashboard')}>
            <div className="brand-mark">W</div>
            <div className="brand-title">WhoAreYou</div>
          </div>

          <nav className="top-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`top-nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                {item.icon}
                <span className="nav-text">{item.label}</span>
                {item.badge !== undefined && <span className="nav-count">{item.badge}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="topbar-right">
          {isRunning && (
            <button className="mini-timer-bar" onClick={() => setActiveTab('focus')}>
              <span>{timerMode === 'focus' ? t.focus.focusMode : t.focus.shortBreak}</span>
              <span>
                {miniMin}:{miniSec}
              </span>
            </button>
          )}

          <div className="lang-switch">
            {(['tr', 'en'] as Language[]).map((l) => (
              <button
                key={l}
                className={`lang-btn ${lang === l ? 'active' : ''}`}
                onClick={() => handleUpdateSettings({ language: l })}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            className="icon-btn"
            onClick={handlePushQuoteNotification}
            title={t.dashboard.sendQuoteNotif}
          >
            <Bell size={15} />
          </button>

          <button
            className={`icon-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
            title={t.nav.settings}
          >
            <Settings size={15} />
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="stage-container">
          {activeTab === 'dashboard' && (
            <DashboardView
              data={data}
              quote={quote}
              onRefreshQuote={() => setQuote((prev) => getRandomQuote(prev.id))}
              onPushQuoteNotification={handlePushQuoteNotification}
              onQuickAddTask={handleQuickAddTask}
              onToggleTask={handleToggleTask}
              onToggleHabitDate={handleToggleHabitDate}
              onFocusTask={handleFocusTask}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'tasks' && (
            <TasksView
              tasks={data.tasks}
              language={lang}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onAddSubtask={handleAddSubtask}
              onToggleSubtask={handleToggleSubtask}
              onDeleteSubtask={handleDeleteSubtask}
              onFocusTask={handleFocusTask}
            />
          )}

          {activeTab === 'habits' && (
            <HabitsView
              habits={data.habits}
              language={lang}
              onAddHabit={handleAddHabit}
              onToggleHabitDate={handleToggleHabitDate}
              onDeleteHabit={handleDeleteHabit}
            />
          )}

          {activeTab === 'focus' && (
            <FocusView
              mode={timerMode}
              secondsLeft={secondsLeft}
              totalSeconds={getDurationForMode(timerMode, data.settings)}
              isRunning={isRunning}
              linkedTaskId={linkedTaskId}
              tasks={data.tasks}
              sessions={data.focusSessions}
              settings={data.settings}
              onChangeMode={handleChangeTimerMode}
              onToggleRun={() => setIsRunning((r) => !r)}
              onReset={() => {
                setIsRunning(false);
                setSecondsLeft(getDurationForMode(timerMode, data.settings));
              }}
              onSkip={handleSkipTimer}
              onSelectTask={setLinkedTaskId}
            />
          )}

          {activeTab === 'schedule' && (
            <ScheduleView
              blocks={data.schedule}
              language={lang}
              onAddBlock={handleAddBlock}
              onToggleBlock={handleToggleBlock}
              onDeleteBlock={handleDeleteBlock}
            />
          )}

          {activeTab === 'journal' && (
            <JournalView
              journals={data.journals}
              language={lang}
              onSaveJournal={handleSaveJournal}
            />
          )}

          {activeTab === 'analytics' && <AnalyticsView data={data} />}

          {activeTab === 'settings' && (
            <SettingsView
              data={data}
              isElectron={isElectron}
              onUpdateSettings={handleUpdateSettings}
              onSendTestNotification={handlePushQuoteNotification}
              onImportData={(imported) => {
                setData(imported);
                setSecondsLeft(imported.settings.focusMinutes * 60);
              }}
            />
          )}
        </div>
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export default App;
