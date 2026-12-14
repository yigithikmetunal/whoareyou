import React, { useState } from 'react';
import { Check, Flame, Plus, Trash2, Trophy } from 'lucide-react';
import { Category, HabitItem, Language } from '../types';
import { CATEGORY_META, getT } from '../data/i18n';
import { calculateHabitStreak, getLastNDays, getShortDayLabel } from '../utils/helpers';

interface HabitsViewProps {
  habits: HabitItem[];
  language: Language;
  onAddHabit: (title: string, category: Category, color: string, targetDays: number) => void;
  onToggleHabitDate: (habitId: string, dateKey: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

const HABIT_COLORS = ['#34d399', '#818cf8', '#38bdf8', '#fbbf24', '#fb7185', '#c084fc'];

export const HabitsView: React.FC<HabitsViewProps> = ({
  habits,
  language,
  onAddHabit,
  onToggleHabitDate,
  onDeleteHabit
}) => {
  const t = getT(language);
  const last7 = getLastNDays(7);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('health');
  const [color, setColor] = useState(HABIT_COLORS[0]);
  const [targetDays, setTargetDays] = useState(7);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddHabit(title.trim(), category, color, targetDays);
    setTitle('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.habits.title}</h1>
          <p className="page-subtitle">{t.habits.subtitle}</p>
        </div>
      </div>

      {/* Add Habit Form */}
      <form className="card" style={{ marginBottom: 20 }} onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 110px auto', gap: 12, alignItems: 'end' }}>
          <div>
            <label className="field-label">{t.habits.addHabit}</label>
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.habits.addPlaceholder}
            />
          </div>
          <div>
            <label className="field-label">{t.tasks.category}</label>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {(Object.keys(CATEGORY_META) as Category[]).map((cat) => (
                <option key={cat} value={cat}>
                  {language === 'tr' ? CATEGORY_META[cat].tr : CATEGORY_META[cat].en}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label">{t.habits.weeklyTarget}</label>
            <input
              type="number"
              min={1}
              max={7}
              className="input"
              value={targetDays}
              onChange={(e) => setTargetDays(Math.min(7, Math.max(1, Number(e.target.value) || 1)))}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            <Plus size={15} />
            {t.habits.addHabit}
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
          {HABIT_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              style={{
                width: 24,
                height: 24,
                borderRadius: 99,
                background: c,
                border: color === c ? '3px solid #ffffff' : '2px solid transparent',
                cursor: 'pointer'
              }}
            />
          ))}
        </div>
      </form>

      {/* Habit Chain List */}
      {habits.length === 0 ? (
        <div className="empty-state">{t.habits.empty}</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {habits.map((habit) => {
            const { current, best } = calculateHabitStreak(habit.completedDates);
            const cat = CATEGORY_META[habit.category];
            const weekCompleted = last7.filter((d) => habit.completedDates.includes(d)).length;
            const pct = Math.min(100, Math.round((weekCompleted / habit.targetDaysPerWeek) * 100));

            return (
              <div key={habit.id} className="habit-row">
                <div style={{ minWidth: 220, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      style={{
                        width: 11,
                        height: 11,
                        borderRadius: 99,
                        background: habit.color,
                        display: 'inline-block'
                      }}
                    />
                    <span style={{ fontSize: 16, fontWeight: 700 }}>{habit.title}</span>
                    <span className="badge" style={{ color: cat.color, background: cat.bg }}>
                      {language === 'tr' ? cat.tr : cat.en}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#fbbf24', fontWeight: 700 }}>
                      <Flame size={14} /> {t.habits.streak}: {current} {t.habits.days}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#38bdf8', fontWeight: 700 }}>
                      <Trophy size={13} /> {t.habits.best}: {best} {t.habits.days}
                    </span>
                    <span>
                      {weekCompleted}/{habit.targetDaysPerWeek} ({pct}%)
                    </span>
                  </div>

                  <div className="progress-track" style={{ marginTop: 8, maxWidth: 260 }}>
                    <div className="progress-fill" style={{ width: `${pct}%`, background: habit.color }} />
                  </div>
                </div>

                <div className="habit-days">
                  {last7.map((dateKey) => {
                    const done = habit.completedDates.includes(dateKey);
                    const dayNum = dateKey.slice(8);
                    return (
                      <button
                        key={dateKey}
                        className={`habit-day-btn ${done ? 'done' : ''}`}
                        style={done ? { background: habit.color } : undefined}
                        onClick={() => onToggleHabitDate(habit.id, dateKey)}
                        title={dateKey}
                      >
                        <span>{getShortDayLabel(dateKey, language)}</span>
                        {done ? <Check size={14} strokeWidth={3} /> : <span>{dayNum}</span>}
                      </button>
                    );
                  })}
                  <button
                    className="btn btn-sm btn-danger"
                    style={{ marginLeft: 6 }}
                    onClick={() => onDeleteHabit(habit.id)}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
