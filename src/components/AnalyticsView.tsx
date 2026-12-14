import React from 'react';
import { BarChart3, CheckCircle2, Clock, Flame, TrendingUp } from 'lucide-react';
import { AppData, Category } from '../types';
import { CATEGORY_META, getT, MOOD_META } from '../data/i18n';
import { calculateHabitStreak, getLastNDays, getShortDayLabel } from '../utils/helpers';

interface AnalyticsViewProps {
  data: AppData;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ data }) => {
  const lang = data.settings.language;
  const t = getT(lang);
  const last7 = getLastNDays(7);

  // Tasks completed per day over last 7 days
  const tasksPerDay = last7.map((dateKey) => ({
    dateKey,
    label: getShortDayLabel(dateKey, lang),
    value: data.tasks.filter(
      (task) => task.completed && (task.completedAt?.slice(0, 10) === dateKey || task.dueDate === dateKey)
    ).length
  }));
  const maxTasksDay = Math.max(1, ...tasksPerDay.map((d) => d.value));

  // Focus minutes per day over last 7 days
  const focusPerDay = last7.map((dateKey) => ({
    dateKey,
    label: getShortDayLabel(dateKey, lang),
    value: data.focusSessions
      .filter((s) => s.date === dateKey && s.mode === 'focus')
      .reduce((sum, s) => sum + s.durationMinutes, 0)
  }));
  const maxFocusDay = Math.max(25, ...focusPerDay.map((d) => d.value));

  const totalTasks = data.tasks.length;
  const completedTasks = data.tasks.filter((task) => task.completed).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const totalFocus7 = focusPerDay.reduce((acc, d) => acc + d.value, 0);
  const avgFocus = Math.round(totalFocus7 / 7);
  const totalFocusSessions = data.focusSessions.filter((s) => s.mode === 'focus').length;
  const longestStreak = data.habits.reduce(
    (max, h) => Math.max(max, calculateHabitStreak(h.completedDates).best),
    0
  );

  // Category counts
  const categoryStats = (Object.keys(CATEGORY_META) as Category[]).map((cat) => {
    const count = data.tasks.filter((task) => task.category === cat).length;
    const done = data.tasks.filter((task) => task.category === cat && task.completed).length;
    return { cat, count, done };
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.analytics.title}</h1>
          <p className="page-subtitle">{t.analytics.subtitle}</p>
        </div>
      </div>

      {/* Top KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div>
            <div className="kpi-label">{t.analytics.completionRate}</div>
            <div className="kpi-value">{completionRate}%</div>
          </div>
          <div className="kpi-icon" style={{ background: 'rgba(52, 211, 153, 0.16)', color: '#34d399' }}>
            <CheckCircle2 size={20} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">{t.analytics.avgFocus}</div>
            <div className="kpi-value">
              {avgFocus} {t.focus.minutes}
            </div>
          </div>
          <div className="kpi-icon" style={{ background: 'rgba(56, 189, 248, 0.16)', color: '#38bdf8' }}>
            <Clock size={20} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">{t.analytics.totalSessions}</div>
            <div className="kpi-value">{totalFocusSessions}</div>
          </div>
          <div className="kpi-icon" style={{ background: 'rgba(129, 140, 248, 0.16)', color: '#818cf8' }}>
            <TrendingUp size={20} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">{t.analytics.activeStreak}</div>
            <div className="kpi-value">
              {longestStreak} {t.habits.days}
            </div>
          </div>
          <div className="kpi-icon" style={{ background: 'rgba(251, 191, 36, 0.16)', color: '#fbbf24' }}>
            <Flame size={20} />
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 18 }}>
        <div className="card">
          <div className="card-title">
            <BarChart3 size={15} color="#34d399" />
            {t.analytics.weeklyTasks}
          </div>
          <div className="bar-chart">
            {tasksPerDay.map((d) => {
              const hPct = Math.round((d.value / maxTasksDay) * 100);
              return (
                <div key={d.dateKey} className="bar-col">
                  <div className="bar-val">{d.value}</div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        height: `${Math.max(d.value > 0 ? 12 : 3, hPct)}%`,
                        background: '#10b981'
                      }}
                    />
                  </div>
                  <div className="bar-day">{d.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            <Clock size={15} color="#22d3ee" />
            {t.analytics.weeklyFocus}
          </div>
          <div className="bar-chart">
            {focusPerDay.map((d) => {
              const hPct = Math.round((d.value / maxFocusDay) * 100);
              return (
                <div key={d.dateKey} className="bar-col">
                  <div className="bar-val">{d.value}</div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        height: `${Math.max(d.value > 0 ? 12 : 3, hPct)}%`,
                        background: '#14b8a6'
                      }}
                    />
                  </div>
                  <div className="bar-day">{d.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Habit Consistency & Categories + Mood */}
      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: 14 }}>
            {t.analytics.habitConsistency}
          </div>
          {data.habits.length === 0 ? (
            <div className="empty-state">{t.habits.empty}</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {data.habits.map((h) => {
                const count = last7.filter((d) => h.completedDates.includes(d)).length;
                const pct = Math.round((count / 7) * 100);
                return (
                  <div key={h.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                      <span>{h.title}</span>
                      <span style={{ color: h.color }}>
                        {count}/7 ({pct}%)
                      </span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%`, background: h.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>
              {t.analytics.categoryBreakdown}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {categoryStats.map(({ cat, count, done }) => {
                const meta = CATEGORY_META[cat];
                const pct = totalTasks > 0 ? Math.round((count / totalTasks) * 100) : 0;
                return (
                  <div key={cat}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                      <span style={{ color: meta.color }}>{lang === 'tr' ? meta.tr : meta.en}</span>
                      <span style={{ color: 'var(--text-muted)' }}>
                        {done}/{count} ({pct}%)
                      </span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%`, background: meta.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>
              {t.analytics.moodTrend}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
              {last7.map((dKey) => {
                const entry = data.journals[dKey];
                const mood = entry ? MOOD_META[entry.mood] : null;
                return (
                  <div
                    key={dKey}
                    style={{
                      padding: '10px 4px',
                      borderRadius: 10,
                      background: '#0c101a',
                      border: '1px solid var(--border)',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontSize: 20 }}>{mood ? mood.emoji : '·'}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, fontWeight: 700 }}>
                      {getShortDayLabel(dKey, lang)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
