import React, { useState } from 'react';
import { Check, Clock, Play, Plus, Search, Trash2 } from 'lucide-react';
import { Category, Language, Priority, TaskItem } from '../types';
import { CATEGORY_META, getT, PRIORITY_META } from '../data/i18n';
import { toDateKey } from '../utils/helpers';

interface TasksViewProps {
  tasks: TaskItem[];
  language: Language;
  onAddTask: (payload: {
    title: string;
    notes: string;
    category: Category;
    priority: Priority;
    dueDate: string;
    dueTime: string;
    estimatedPomodoros: number;
  }) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onAddSubtask: (taskId: string, title: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onDeleteSubtask: (taskId: string, subtaskId: string) => void;
  onFocusTask: (taskId: string) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  language,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
  onFocusTask
}) => {
  const t = getT(language);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState<Category>('work');
  const [priority, setPriority] = useState<Priority>('high');
  const [dueDate, setDueDate] = useState(toDateKey());
  const [dueTime, setDueTime] = useState('');
  const [estimatedPomodoros, setEstimatedPomodoros] = useState(2);

  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>('all');
  const [search, setSearch] = useState('');
  const [subtaskDrafts, setSubtaskDrafts] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      notes: notes.trim(),
      category,
      priority,
      dueDate,
      dueTime,
      estimatedPomodoros
    });
    setTitle('');
    setNotes('');
    setDueTime('');
  };

  const priorityRank = { high: 0, medium: 1, low: 2 };
  const filtered = tasks
    .filter((task) => {
      if (statusFilter === 'active' && task.completed) return false;
      if (statusFilter === 'completed' && !task.completed) return false;
      if (categoryFilter !== 'all' && task.category !== categoryFilter) return false;
      if (search.trim() && !task.title.toLowerCase().includes(search.trim().toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return priorityRank[a.priority] - priorityRank[b.priority];
    });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.tasks.title}</h1>
          <p className="page-subtitle">{t.tasks.subtitle}</p>
        </div>
      </div>

      {/* Create Task Card */}
      <form className="card" style={{ marginBottom: 20 }} onSubmit={handleSubmit}>
        <div className="card-title" style={{ marginBottom: 14 }}>
          <Plus size={16} />
          {t.tasks.newTask}
        </div>
        <div className="form-grid" style={{ marginBottom: 12 }}>
          <div>
            <label className="field-label">{t.tasks.taskTitlePlaceholder}</label>
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.tasks.taskTitlePlaceholder}
            />
          </div>
          <div>
            <label className="field-label">{t.tasks.notesPlaceholder}</label>
            <input
              className="input"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.tasks.notesPlaceholder}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 10, alignItems: 'end' }}>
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
            <label className="field-label">{t.tasks.priority}</label>
            <select
              className="select"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              {(Object.keys(PRIORITY_META) as Priority[]).map((p) => (
                <option key={p} value={p}>
                  {language === 'tr' ? PRIORITY_META[p].tr : PRIORITY_META[p].en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="field-label">{t.tasks.dueDate}</label>
            <input
              type="date"
              className="input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div>
            <label className="field-label">{t.tasks.dueTime}</label>
            <input
              type="time"
              className="input"
              value={dueTime}
              onChange={(e) => setDueTime(e.target.value)}
            />
          </div>

          <div>
            <label className="field-label">{t.tasks.estPomodoros}</label>
            <div className="input-row">
              <input
                type="number"
                min={1}
                max={12}
                className="input"
                value={estimatedPomodoros}
                onChange={(e) => setEstimatedPomodoros(Math.max(1, Number(e.target.value) || 1))}
              />
              <button type="submit" className="btn btn-primary">
                <Plus size={15} />
                {t.tasks.createTask}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Filter Bar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        {(['all', 'active', 'completed'] as const).map((st) => (
          <button
            key={st}
            className={`btn btn-sm ${statusFilter === st ? 'btn-primary' : ''}`}
            onClick={() => setStatusFilter(st)}
          >
            {t.tasks[st]}
          </button>
        ))}

        <select
          className="select"
          style={{ width: 170, padding: '7px 10px', fontSize: 13 }}
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as Category | 'all')}
        >
          <option value="all">{t.tasks.all}</option>
          {(Object.keys(CATEGORY_META) as Category[]).map((c) => (
            <option key={c} value={c}>
              {language === 'tr' ? CATEGORY_META[c].tr : CATEGORY_META[c].en}
            </option>
          ))}
        </select>

        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search
            size={14}
            style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            className="input"
            style={{ paddingLeft: 32, paddingTop: 7, paddingBottom: 7, fontSize: 13 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.tasks.searchPlaceholder}
          />
        </div>
      </div>

      {/* Task List */}
      {filtered.length === 0 ? (
        <div className="empty-state">{t.tasks.empty}</div>
      ) : (
        <div className="task-list">
          {filtered.map((task) => {
            const cat = CATEGORY_META[task.category];
            const pri = PRIORITY_META[task.priority];
            const subDone = task.subtasks.filter((s) => s.done).length;

            return (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className="task-main-row">
                  <button
                    className={`check-btn ${task.completed ? 'checked' : ''}`}
                    onClick={() => onToggleTask(task.id)}
                  >
                    {task.completed && <Check size={14} />}
                  </button>

                  <div style={{ flex: 1 }}>
                    <div className="task-title">{task.title}</div>
                    {task.notes && (
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>
                        {task.notes}
                      </div>
                    )}
                    <div className="task-meta">
                      <span className="badge" style={{ color: pri.color, background: pri.bg }}>
                        {language === 'tr' ? pri.tr : pri.en}
                      </span>
                      <span className="badge" style={{ color: cat.color, background: cat.bg }}>
                        {language === 'tr' ? cat.tr : cat.en}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={12} /> {task.dueDate}
                        {task.dueTime ? ` ${task.dueTime}` : ''}
                      </span>
                      <span className="badge" style={{ background: 'rgba(56, 189, 248, 0.14)', color: '#38bdf8' }}>
                        🍅 {task.completedPomodoros}/{task.estimatedPomodoros}
                      </span>
                      {task.subtasks.length > 0 && (
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          {t.tasks.subtasks}: {subDone}/{task.subtasks.length}
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    {!task.completed && (
                      <button className="btn btn-sm btn-emerald" onClick={() => onFocusTask(task.id)}>
                        <Play size={12} />
                        {t.tasks.focusOnThis}
                      </button>
                    )}
                    <button className="btn btn-sm btn-danger" onClick={() => onDeleteTask(task.id)}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                {/* Subtasks */}
                <div className="subtask-list">
                  {task.subtasks.map((st) => (
                    <div key={st.id} className="subtask-row">
                      <button
                        className={`check-btn ${st.done ? 'checked' : ''}`}
                        style={{ width: 18, height: 18, borderRadius: 5, marginTop: 0 }}
                        onClick={() => onToggleSubtask(task.id, st.id)}
                      >
                        {st.done && <Check size={11} />}
                      </button>
                      <span
                        style={{
                          flex: 1,
                          textDecoration: st.done ? 'line-through' : 'none',
                          color: st.done ? 'var(--text-muted)' : 'var(--text-secondary)'
                        }}
                      >
                        {st.title}
                      </span>
                      <button
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '2px 6px' }}
                        onClick={() => onDeleteSubtask(task.id, st.id)}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}

                  <form
                    className="input-row"
                    style={{ marginTop: 4 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      const val = (subtaskDrafts[task.id] || '').trim();
                      if (!val) return;
                      onAddSubtask(task.id, val);
                      setSubtaskDrafts((prev) => ({ ...prev, [task.id]: '' }));
                    }}
                  >
                    <input
                      className="input"
                      style={{ padding: '6px 10px', fontSize: 12 }}
                      value={subtaskDrafts[task.id] || ''}
                      onChange={(e) =>
                        setSubtaskDrafts((prev) => ({ ...prev, [task.id]: e.target.value }))
                      }
                      placeholder={t.tasks.addSubtaskPlaceholder}
                    />
                    <button type="submit" className="btn btn-sm">
                      <Plus size={12} />
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
