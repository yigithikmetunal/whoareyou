import React, { useState } from 'react';
import { Calendar, Check, Plus, Trash2 } from 'lucide-react';
import { Category, Language, TimeBlock } from '../types';
import { CATEGORY_META, getT } from '../data/i18n';
import { toDateKey } from '../utils/helpers';

interface ScheduleViewProps {
  blocks: TimeBlock[];
  language: Language;
  onAddBlock: (payload: {
    date: string;
    startTime: string;
    endTime: string;
    title: string;
    category: Category;
  }) => void;
  onToggleBlock: (id: string) => void;
  onDeleteBlock: (id: string) => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  blocks,
  language,
  onAddBlock,
  onToggleBlock,
  onDeleteBlock
}) => {
  const t = getT(language);
  const today = toDateKey();
  const [selectedDate, setSelectedDate] = useState(today);
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [category, setCategory] = useState<Category>('work');

  const dayBlocks = [...blocks]
    .filter((b) => b.date === selectedDate)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddBlock({
      date: selectedDate,
      startTime,
      endTime,
      title: title.trim(),
      category
    });
    setTitle('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.schedule.title}</h1>
          <p className="page-subtitle">{t.schedule.subtitle}</p>
        </div>
        <div className="input-row">
          <button className="btn btn-sm" onClick={() => setSelectedDate(today)}>
            <Calendar size={14} />
            {t.schedule.today}
          </button>
          <input
            type="date"
            className="input"
            style={{ width: 165, padding: '7px 10px' }}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      {/* Add Block Form */}
      <form className="card" style={{ marginBottom: 20 }} onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 125px 125px 160px auto', gap: 10, alignItems: 'end' }}>
          <div>
            <label className="field-label">{t.schedule.blockTitle}</label>
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.schedule.blockTitle}
            />
          </div>
          <div>
            <label className="field-label">{t.schedule.startTime}</label>
            <input
              type="time"
              className="input"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">{t.schedule.endTime}</label>
            <input
              type="time"
              className="input"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">{t.tasks.category}</label>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {(Object.keys(CATEGORY_META) as Category[]).map((c) => (
                <option key={c} value={c}>
                  {language === 'tr' ? CATEGORY_META[c].tr : CATEGORY_META[c].en}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-primary">
            <Plus size={15} />
            {t.schedule.addBlock}
          </button>
        </div>
      </form>

      {/* Blocks Timeline */}
      {dayBlocks.length === 0 ? (
        <div className="empty-state">{t.schedule.empty}</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {dayBlocks.map((blk) => {
            const cat = CATEGORY_META[blk.category];
            return (
              <div
                key={blk.id}
                className="block-card"
                style={{
                  borderLeftColor: cat.color,
                  opacity: blk.completed ? 0.6 : 1
                }}
              >
                <button
                  className={`check-btn ${blk.completed ? 'checked' : ''}`}
                  style={{ marginTop: 0 }}
                  onClick={() => onToggleBlock(blk.id)}
                >
                  {blk.completed && <Check size={14} />}
                </button>

                <div className="block-time">
                  {blk.startTime} – {blk.endTime}
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      textDecoration: blk.completed ? 'line-through' : 'none'
                    }}
                  >
                    {blk.title}
                  </div>
                </div>

                <span className="badge" style={{ color: cat.color, background: cat.bg }}>
                  {language === 'tr' ? cat.tr : cat.en}
                </span>

                <button className="btn btn-sm btn-danger" onClick={() => onDeleteBlock(blk.id)}>
                  <Trash2 size={13} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
