import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Check,
  Clock,
  Flame,
  Play,
  Plus,
  RefreshCw
} from 'lucide-react';
import { AppData, TabId } from '../types';
import { MotivationalQuote } from '../data/quotes';
import { CATEGORY_META, getT, PRIORITY_META } from '../data/i18n';
import { calculateHabitStreak, toDateKey } from '../utils/helpers';

interface DashboardViewProps {
  data: AppData;
  quote: MotivationalQuote;
  onRefreshQuote: () => void;
  onPushQuoteNotification: () => void;
  onQuickAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onToggleHabitDate: (id: string, dateKey: string) => void;
  onFocusTask: (taskId: string) => void;
  onNavigate: (tab: TabId) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  data,
  quote,
  onRefreshQuote,
  onPushQuoteNotification,
  onQuickAddTask,
  onToggleTask,
  onToggleHabitDate,
  onFocusTask,
  onNavigate
}) => {
  const lang = data.settings.language;
  const t = getT(lang);
  const today = toDateKey();

  const [quickTitle, setQuickTitle] = useState('');
  const [clock, setClock] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hour = clock.getHours();
  const greetingBase =
    hour >= 5 && hour < 12
      ? t.greetings.morning
      : hour >= 12 && hour < 18
        ? t.greetings.afternoon
        : hour >= 18 && hour < 22
          ? t.greetings.evening
          : t.greetings.night;

  const greeting = data.settings.userName.trim()
    ? `${greetingBase}, ${data.settings.userName.trim()}`
    : greetingBase;

  const todayTasks = data.tasks.filter((task) => task.dueDate === today || !task.completed);
  const completedTodayCount = data.tasks.filter((task) => task.completed && task.dueDate === today).length;
  const totalTodayCount = Math.max(data.tasks.filter((task) => task.dueDate === today).length, completedTodayCount);
  const taskPct = totalTodayCount > 0 ? Math.round((completedTodayCount / totalTodayCount) * 100) : 0;

  const habitsDoneToday = data.habits.filter((h) => h.completedDates.includes(today)).length;
  const habitPct = data.habits.length > 0 ? Math.round((habitsDoneToday / data.habits.length) * 100) : 0;
  const overallDayPct = Math.round((taskPct + habitPct) / 2);

  const bestStreak = data.habits.reduce(
    (max, h) => Math.max(max, calculateHabitStreak(h.completedDates).current),
    0
  );

  const focusMinutesToday = data.focusSessions
    .filter((s) => s.date === today && s.mode === 'focus')
    .reduce((sum, s) => sum + s.durationMinutes, 0);
  const focusGoalPct = Math.min(100, Math.round((focusMinutesToday / 120) * 100));

  const priorityOrder = { high: 0, medium: 1, low: 2 };
  const topPendingTasks = [...todayTasks]
    .filter((task) => !task.completed)
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
    .slice(0, 5);

  const todayBlocks = [...data.schedule]
    .filter((b) => b.date === today)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    onQuickAddTask(quickTitle.trim());
    setQuickTitle('');
  };

  const formattedDate = clock.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });

  const formattedTime = clock.toLocaleTimeString(lang === 'tr' ? 'tr-TR' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="bento-grid">
      {/* Row 1 Left: Matte Greeting + Monospace Clock + Daily Bar */}
      <div className="card bento-span-7 hero-panel">
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
            {t.dashboard.todayOverview}
          </div>
          <h1 className="page-title" style={{ marginTop: 4 }}>{greeting}</h1>
          <div className="hero-clock">{formattedTime}</div>
          <div className="hero-date">{formattedDate}</div>
        </div>

        <div style={{ width: 190, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {lang === 'tr' ? 'Günlük İlerleme' : 'Day Progress'}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: 'var(--accent)' }}>
              {overallDayPct}%
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${overallDayPct}%`, background: 'var(--accent)' }} />
          </div>
          <button className="btn btn-primary" style={{ marginTop: 4, width: '100%' }} onClick={() => onNavigate('focus')}>
            <Play size={13} fill="#051610" />
            {t.dashboard.startFocus}
          </button>
        </div>
      </div>

      {/* Row 1 Right: Editorial Left-Accent Quote Block */}
      <div className="card bento-span-5 editorial-quote">
        <div>
          <div className="quote-label">
            {t.dashboard.dailyMotivation} / {lang === 'tr' ? quote.tagTr : quote.tagEn}
          </div>
          <div className="quote-text" style={{ marginTop: 8 }}>
            “{lang === 'tr' ? quote.tr : quote.en}”
          </div>
          <div className="quote-subtext">
            {lang === 'tr' ? quote.en : quote.tr}
          </div>
        </div>

        <div className="quote-footer">
          <span className="quote-author">— {quote.author}</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn-sm" onClick={onRefreshQuote}>
              <RefreshCw size={12} />
              {t.dashboard.newQuote}
            </button>
            <button className="btn btn-sm btn-emerald" onClick={onPushQuoteNotification} title={t.dashboard.sendQuoteNotif}>
              <Bell size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: 3 Clean Flat Stat Panels */}
      <div className="card bento-span-4 stat-block" onClick={() => onNavigate('tasks')}>
        <div className="stat-top">
          <span className="stat-label">{t.dashboard.tasksCompleted}</span>
          <span className="stat-pct">{taskPct}%</span>
        </div>
        <div className="stat-value">
          {completedTodayCount} <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/ {totalTodayCount}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${taskPct}%`, background: '#10b981' }} />
        </div>
        <div className="stat-sub">{topPendingTasks.length} {lang === 'tr' ? 'görev bekliyor' : 'tasks remaining'}</div>
      </div>

      <div className="card bento-span-4 stat-block" onClick={() => onNavigate('habits')}>
        <div className="stat-top">
          <span className="stat-label">{t.dashboard.habitsDone}</span>
          <span className="stat-pct" style={{ color: '#2dd4bf' }}>{habitPct}%</span>
        </div>
        <div className="stat-value">
          {habitsDoneToday} <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/ {data.habits.length}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${habitPct}%`, background: '#14b8a6' }} />
        </div>
        <div className="stat-sub" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#e5a93c' }}>
          <Flame size={12} /> {t.dashboard.currentStreak}: {bestStreak} {t.habits.days}
        </div>
      </div>

      <div className="card bento-span-4 stat-block" onClick={() => onNavigate('focus')}>
        <div className="stat-top">
          <span className="stat-label">{t.dashboard.focusMinutes}</span>
          <span className="stat-pct">{focusGoalPct}%</span>
        </div>
        <div className="stat-value">
          {focusMinutesToday} <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{t.focus.minutes}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${focusGoalPct}%`, background: '#10b981' }} />
        </div>
        <div className="stat-sub" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Clock size={12} /> {lang === 'tr' ? 'Hedef: 120 dk' : 'Goal: 120 min'}
        </div>
      </div>

      {/* Row 3 Left: Priority Tasks + Quick Add */}
      <div className="card bento-span-7">
        <div className="card-header">
          <div className="card-title">{t.dashboard.priorityTasks}</div>
          <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('tasks')}>
            {t.dashboard.viewAll} <ArrowRight size={13} />
          </button>
        </div>

        <form className="input-row" style={{ marginBottom: 12 }} onSubmit={handleQuickSubmit}>
          <input
            className="input"
            value={quickTitle}
            onChange={(e) => setQuickTitle(e.target.value)}
            placeholder={t.dashboard.quickAddPlaceholder}
          />
          <button type="submit" className="btn btn-primary">
            <Plus size={14} />
            {t.dashboard.add}
          </button>
        </form>

        {topPendingTasks.length === 0 ? (
          <div className="empty-state">{t.dashboard.noTasks}</div>
        ) : (
          <div className="task-list">
            {topPendingTasks.map((task) => {
              const cat = CATEGORY_META[task.category];
              const pri = PRIORITY_META[task.priority];
              return (
                <div key={task.id} className="task-item">
                  <div className="task-main-row">
                    <button
                      className={`check-btn ${task.completed ? 'checked' : ''}`}
                      onClick={() => onToggleTask(task.id)}
                    >
                      {task.completed && <Check size={12} strokeWidth={3} />}
                    </button>
                    <div style={{ flex: 1 }}>
                      <div className="task-title">{task.title}</div>
                      <div className="task-meta">
                        <span className="badge" style={{ color: pri.color, background: pri.bg }}>
                          {lang === 'tr' ? pri.tr : pri.en}
                        </span>
                        <span className="badge" style={{ color: cat.color, background: cat.bg }}>
                          {lang === 'tr' ? cat.tr : cat.en}
                        </span>
                        {task.dueTime && (
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>
                            {task.dueTime}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      className="btn btn-sm btn-emerald"
                      onClick={() => onFocusTask(task.id)}
                    >
                      <Play size={11} />
                      {t.dashboard.startFocus}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Row 3 Right: Habits + Time Blocks */}
      <div className="bento-span-5" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">{t.dashboard.todayHabits}</div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('habits')}>
              {t.dashboard.viewAll} <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {data.habits.length === 0 ? (
              <div className="empty-state">{t.habits.empty}</div>
            ) : (
              data.habits.map((habit) => {
                const doneToday = habit.completedDates.includes(today);
                const { current } = calculateHabitStreak(habit.completedDates);
                return (
                  <div
                    key={habit.id}
                    onClick={() => onToggleHabitDate(habit.id, today)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '9px 11px',
                      borderRadius: 4,
                      cursor: 'pointer',
                      background: doneToday ? 'rgba(16, 185, 129, 0.08)' : 'var(--bg-card-inner)',
                      border: doneToday ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid var(--border)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className={`check-btn ${doneToday ? 'checked' : ''}`} style={{ marginTop: 0 }}>
                        {doneToday && <Check size={12} strokeWidth={3} />}
                      </span>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          textDecoration: doneToday ? 'line-through' : 'none',
                          color: doneToday ? 'var(--text-muted)' : 'var(--text-primary)'
                        }}
                      >
                        {habit.title}
                      </span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: '#e5a93c', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      <Flame size={12} /> {current}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">{t.dashboard.upcomingBlocks}</div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('schedule')}>
              {t.dashboard.viewAll} <ArrowRight size={13} />
            </button>
          </div>
          {todayBlocks.length === 0 ? (
            <div className="empty-state">{t.dashboard.noBlocks}</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {todayBlocks.slice(0, 4).map((blk) => {
                const cat = CATEGORY_META[blk.category];
                return (
                  <div key={blk.id} className="block-card" style={{ borderLeftColor: cat.color }}>
                    <span className="block-time">
                      {blk.startTime} – {blk.endTime}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>{blk.title}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
