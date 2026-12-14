import React from 'react';
import { Clock, Pause, Play, RotateCcw, SkipForward, Target } from 'lucide-react';
import { AppSettings, FocusSessionRecord, TaskItem } from '../types';
import { getT } from '../data/i18n';
import { toDateKey } from '../utils/helpers';

export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

interface FocusViewProps {
  mode: TimerMode;
  secondsLeft: number;
  totalSeconds: number;
  isRunning: boolean;
  linkedTaskId: string;
  tasks: TaskItem[];
  sessions: FocusSessionRecord[];
  settings: AppSettings;
  onChangeMode: (mode: TimerMode) => void;
  onToggleRun: () => void;
  onReset: () => void;
  onSkip: () => void;
  onSelectTask: (taskId: string) => void;
}

export const FocusView: React.FC<FocusViewProps> = ({
  mode,
  secondsLeft,
  totalSeconds,
  isRunning,
  linkedTaskId,
  tasks,
  sessions,
  settings,
  onChangeMode,
  onToggleRun,
  onReset,
  onSkip,
  onSelectTask
}) => {
  const lang = settings.language;
  const t = getT(lang);
  const today = toDateKey();

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const progressPct = totalSeconds > 0 ? Math.min(100, Math.max(0, (1 - secondsLeft / totalSeconds) * 100)) : 0;

  const barColor =
    mode === 'focus' ? '#10b981' : mode === 'shortBreak' ? '#14b8a6' : '#2dd4bf';

  const modeLabel =
    mode === 'focus'
      ? t.focus.focusMode
      : mode === 'shortBreak'
        ? t.focus.shortBreak
        : t.focus.longBreak;

  const activeTasks = tasks.filter((item) => !item.completed);
  const todayFocusSessions = sessions.filter((s) => s.date === today && s.mode === 'focus');
  const todayTotalMinutes = todayFocusSessions.reduce((acc, s) => acc + s.durationMinutes, 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.focus.title}</h1>
          <p className="page-subtitle">{t.focus.subtitle}</p>
        </div>
      </div>

      <div className="focus-layout">
        {/* Precision Digital Timer Panel */}
        <div className="card timer-card">
          <div className="mode-tabs">
            <button
              className={`mode-tab ${mode === 'focus' ? 'active' : ''}`}
              onClick={() => onChangeMode('focus')}
            >
              {t.focus.focusMode} ({settings.focusMinutes}m)
            </button>
            <button
              className={`mode-tab ${mode === 'shortBreak' ? 'active' : ''}`}
              onClick={() => onChangeMode('shortBreak')}
            >
              {t.focus.shortBreak} ({settings.shortBreakMinutes}m)
            </button>
            <button
              className={`mode-tab ${mode === 'longBreak' ? 'active' : ''}`}
              onClick={() => onChangeMode('longBreak')}
            >
              {t.focus.longBreak} ({settings.longBreakMinutes}m)
            </button>
          </div>

          <div className="timer-box">
            <div className="timer-time">
              {mins}:{secs}
            </div>
            <div className="timer-mode-label">{modeLabel}</div>
            <div className="progress-track" style={{ marginTop: 20 }}>
              <div className="progress-fill" style={{ width: `${progressPct}%`, background: barColor }} />
            </div>
          </div>

          <div className="timer-controls">
            <button className="btn" onClick={onReset}>
              <RotateCcw size={15} />
              {t.focus.reset}
            </button>
            <button
              className="btn btn-primary"
              style={{ padding: '10px 28px', fontSize: 14 }}
              onClick={onToggleRun}
            >
              {isRunning ? <Pause size={16} /> : <Play size={16} />}
              {isRunning ? t.focus.pause : t.focus.start}
            </button>
            <button className="btn" onClick={onSkip}>
              <SkipForward size={15} />
              {t.focus.skip}
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <Target size={14} color="#10b981" />
                {t.focus.linkedTask}
              </div>
            </div>
            <select
              className="select"
              value={linkedTaskId}
              onChange={(e) => onSelectTask(e.target.value)}
            >
              <option value="">{t.focus.noLinkedTask}</option>
              {activeTasks.map((task) => (
                <option key={task.id} value={task.id}>
                  {task.title} ({task.completedPomodoros}/{task.estimatedPomodoros})
                </option>
              ))}
            </select>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10, lineHeight: 1.5 }}>
              {t.focus.tip}
            </p>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <Clock size={14} color="#14b8a6" />
                {t.focus.todaySessions}
              </div>
              <span className="badge" style={{ background: 'rgba(20, 184, 166, 0.14)', color: '#2dd4bf', fontFamily: 'var(--font-mono)' }}>
                {todayTotalMinutes} {t.focus.minutes} / {todayFocusSessions.length}
              </span>
            </div>

            {todayFocusSessions.length === 0 ? (
              <div className="empty-state">0 {t.focus.sessions}</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, maxHeight: 260, overflowY: 'auto' }}>
                {[...todayFocusSessions].reverse().map((sess) => (
                  <div
                    key={sess.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '9px 11px',
                      borderRadius: 4,
                      background: 'var(--bg-card-inner)',
                      border: '1px solid var(--border)'
                    }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600 }}>
                      {sess.taskTitle || t.focus.focusMode}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: '#10b981' }}>
                      +{sess.durationMinutes} {t.focus.minutes}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
