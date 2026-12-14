import React, { useState } from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { JournalEntry, Language, MoodLevel } from '../types';
import { getT, MOOD_META } from '../data/i18n';
import { toDateKey } from '../utils/helpers';

interface JournalViewProps {
  journals: Record<string, JournalEntry>;
  language: Language;
  onSaveJournal: (entry: JournalEntry) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({ journals, language, onSaveJournal }) => {
  const t = getT(language);
  const today = toDateKey();
  const [selectedDate, setSelectedDate] = useState(today);

  const currentEntry: JournalEntry = journals[selectedDate] || {
    date: selectedDate,
    mood: 4,
    wins: '',
    focusTomorrow: '',
    notes: '',
    updatedAt: new Date().toISOString()
  };

  const updateField = <K extends keyof JournalEntry>(field: K, value: JournalEntry[K]) => {
    onSaveJournal({
      ...currentEntry,
      date: selectedDate,
      [field]: value,
      updatedAt: new Date().toISOString()
    });
  };

  const recentDates = Object.keys(journals)
    .sort((a, b) => b.localeCompare(a))
    .slice(0, 10);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.journal.title}</h1>
          <p className="page-subtitle">{t.journal.subtitle}</p>
        </div>
        <div className="input-row">
          <span style={{ fontSize: 12, color: '#34d399', display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700 }}>
            <CheckCircle2 size={14} /> {t.journal.saved}
          </span>
          <input
            type="date"
            className="input"
            style={{ width: 165, padding: '7px 10px' }}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      <div className="grid-dashboard">
        {/* Main Journal Editor */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label className="field-label" style={{ marginBottom: 10 }}>
              {t.journal.moodQuestion}
            </label>
            <div className="mood-row">
              {([1, 2, 3, 4, 5] as MoodLevel[]).map((lvl) => {
                const m = MOOD_META[lvl];
                const selected = currentEntry.mood === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    className={`mood-btn ${selected ? 'selected' : ''}`}
                    style={selected ? { borderColor: m.color } : undefined}
                    onClick={() => updateField('mood', lvl)}
                  >
                    <span style={{ fontSize: 22 }}>{m.emoji}</span>
                    <span>{language === 'tr' ? m.tr : m.en}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="field-label">{t.journal.winsLabel}</label>
            <textarea
              className="textarea"
              value={currentEntry.wins}
              onChange={(e) => updateField('wins', e.target.value)}
              placeholder={t.journal.winsPlaceholder}
            />
          </div>

          <div>
            <label className="field-label">{t.journal.tomorrowLabel}</label>
            <input
              className="input"
              value={currentEntry.focusTomorrow}
              onChange={(e) => updateField('focusTomorrow', e.target.value)}
              placeholder={t.journal.tomorrowPlaceholder}
            />
          </div>

          <div>
            <label className="field-label">{t.journal.notesLabel}</label>
            <textarea
              className="textarea"
              style={{ minHeight: 120 }}
              value={currentEntry.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder={t.journal.notesPlaceholder}
            />
          </div>
        </div>

        {/* Recent Entries Sidebar */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 14 }}>
            <BookOpen size={15} color="#818cf8" />
            {t.journal.recentEntries}
          </div>

          {recentDates.length === 0 ? (
            <div className="empty-state">—</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentDates.map((dKey) => {
                const entry = journals[dKey];
                const mood = MOOD_META[entry.mood];
                const isSelected = dKey === selectedDate;
                return (
                  <button
                    key={dKey}
                    onClick={() => setSelectedDate(dKey)}
                    style={{
                      textAlign: 'left',
                      padding: '12px 14px',
                      borderRadius: 11,
                      background: isSelected ? 'rgba(99, 102, 241, 0.16)' : '#0c101a',
                      border: isSelected ? '1px solid rgba(129, 140, 248, 0.5)' : '1px solid var(--border)',
                      color: 'var(--text-primary)',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                      <span style={{ fontSize: 13, fontWeight: 800 }}>{dKey}</span>
                      <span style={{ fontSize: 15 }}>{mood.emoji}</span>
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--text-muted)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {entry.wins || entry.notes || entry.focusTomorrow || '—'}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
