import React, { useRef, useState } from 'react';
import { Bell, Download, Monitor, Upload, Volume2 } from 'lucide-react';
import { AppData, AppSettings, Language, NotificationLanguageMode } from '../types';
import { getT } from '../data/i18n';

interface SettingsViewProps {
  data: AppData;
  isElectron: boolean;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onSendTestNotification: () => void;
  onImportData: (imported: AppData) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  data,
  isElectron,
  onUpdateSettings,
  onSendTestNotification,
  onImportData
}) => {
  const { settings } = data;
  const t = getT(settings.language);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [importMsg, setImportMsg] = useState<string>('');

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `whoareyou-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AppData;
        if (parsed && Array.isArray(parsed.tasks) && Array.isArray(parsed.habits) && parsed.settings) {
          onImportData(parsed);
          setImportMsg(t.settings.importSuccess);
        } else {
          setImportMsg(t.settings.importError);
        }
      } catch {
        setImportMsg(t.settings.importError);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.settings.title}</h1>
          <p className="page-subtitle">{t.settings.subtitle}</p>
        </div>
        <span className="badge" style={{ background: 'rgba(52, 211, 153, 0.14)', color: '#34d399', padding: '7px 12px' }}>
          <Monitor size={13} />
          {isElectron ? t.settings.desktopStatusElectron : t.settings.desktopStatusWeb}
        </span>
      </div>

      <div className="grid-2">
        {/* Profile & Language */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card-title">{t.settings.profile}</div>

          <div>
            <label className="field-label">{t.settings.yourName}</label>
            <input
              className="input"
              value={settings.userName}
              onChange={(e) => onUpdateSettings({ userName: e.target.value })}
              placeholder="Örn. Ahmet"
            />
          </div>

          <div>
            <label className="field-label">{t.settings.uiLanguage}</label>
            <select
              className="select"
              value={settings.language}
              onChange={(e) => onUpdateSettings({ language: e.target.value as Language })}
            >
              <option value="tr">Türkçe (TR)</option>
              <option value="en">English (EN)</option>
            </select>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
            <div className="card-title" style={{ marginBottom: 12 }}>
              <Volume2 size={15} color="#818cf8" />
              {t.settings.pomodoroDurations}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              <div>
                <label className="field-label">{t.settings.focusMin}</label>
                <input
                  type="number"
                  min={5}
                  max={120}
                  className="input"
                  value={settings.focusMinutes}
                  onChange={(e) =>
                    onUpdateSettings({ focusMinutes: Math.max(5, Number(e.target.value) || 25) })
                  }
                />
              </div>
              <div>
                <label className="field-label">{t.settings.shortBreakMin}</label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  className="input"
                  value={settings.shortBreakMinutes}
                  onChange={(e) =>
                    onUpdateSettings({ shortBreakMinutes: Math.max(1, Number(e.target.value) || 5) })
                  }
                />
              </div>
              <div>
                <label className="field-label">{t.settings.longBreakMin}</label>
                <input
                  type="number"
                  min={5}
                  max={60}
                  className="input"
                  value={settings.longBreakMinutes}
                  onChange={(e) =>
                    onUpdateSettings({ longBreakMinutes: Math.max(5, Number(e.target.value) || 15) })
                  }
                />
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, fontSize: 13, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => onUpdateSettings({ soundEnabled: e.target.checked })}
              />
              {t.settings.soundEffects}
            </label>
          </div>
        </div>

        {/* Notifications & Backup */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            <div className="card-title">
              <Bell size={15} color="#34d399" />
              {t.settings.notifications}
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={(e) => onUpdateSettings({ notificationsEnabled: e.target.checked })}
              />
              {t.settings.enableNotifications}
            </label>

            <div>
              <label className="field-label">{t.settings.notifLanguage}</label>
              <select
                className="select"
                value={settings.notificationMode}
                onChange={(e) =>
                  onUpdateSettings({ notificationMode: e.target.value as NotificationLanguageMode })
                }
              >
                <option value="both">{t.settings.notifBoth}</option>
                <option value="tr">{t.settings.notifTr}</option>
                <option value="en">{t.settings.notifEn}</option>
              </select>
            </div>

            <div>
              <label className="field-label">{t.settings.motivationInterval}</label>
              <select
                className="select"
                value={settings.motivationalIntervalMinutes}
                onChange={(e) =>
                  onUpdateSettings({ motivationalIntervalMinutes: Number(e.target.value) })
                }
              >
                <option value={0}>{t.settings.off}</option>
                <option value={30}>{t.settings.every30}</option>
                <option value={60}>{t.settings.every60}</option>
                <option value={120}>{t.settings.every120}</option>
              </select>
            </div>

            <button className="btn btn-emerald" onClick={onSendTestNotification}>
              <Bell size={15} />
              {t.settings.testNotification}
            </button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="card-title">{t.settings.dataBackup}</div>
            <div className="input-row">
              <button className="btn" onClick={handleExport}>
                <Download size={15} />
                {t.settings.exportJson}
              </button>
              <button className="btn" onClick={() => fileRef.current?.click()}>
                <Upload size={15} />
                {t.settings.importJson}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
            </div>
            {importMsg && (
              <div style={{ fontSize: 13, color: '#38bdf8', fontWeight: 600 }}>{importMsg}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
