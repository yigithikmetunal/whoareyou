import { Category, Language, MoodLevel, Priority } from '../types';

export const CATEGORY_META: Record<
  Category,
  { tr: string; en: string; color: string; bg: string }
> = {
  work: { tr: 'İş / Proje', en: 'Work / Project', color: '#22d3ee', bg: 'rgba(34, 211, 238, 0.14)' },
  personal: { tr: 'Kişisel', en: 'Personal', color: '#5eead4', bg: 'rgba(94, 234, 212, 0.14)' },
  health: { tr: 'Sağlık & Spor', en: 'Health & Fitness', color: '#34d399', bg: 'rgba(52, 211, 153, 0.14)' },
  learning: { tr: 'Öğrenme', en: 'Learning', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.14)' },
  finance: { tr: 'Finans', en: 'Finance', color: '#f472b6', bg: 'rgba(244, 114, 182, 0.14)' }
};

export const PRIORITY_META: Record<
  Priority,
  { tr: string; en: string; color: string; bg: string }
> = {
  high: { tr: 'Yüksek', en: 'High', color: '#fb7185', bg: 'rgba(251, 113, 133, 0.16)' },
  medium: { tr: 'Orta', en: 'Medium', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.16)' },
  low: { tr: 'Düşük', en: 'Low', color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.16)' }
};

export const MOOD_META: Record<MoodLevel, { emoji: string; tr: string; en: string; color: string }> = {
  1: { emoji: '😫', tr: 'Yorgun / Zor', en: 'Drained', color: '#f87171' },
  2: { emoji: '😕', tr: 'Düşük', en: 'Low', color: '#fb923c' },
  3: { emoji: '😐', tr: 'Dengeli', en: 'Steady', color: '#facc15' },
  4: { emoji: '🙂', tr: 'İyi & Odaklı', en: 'Good & Focused', color: '#4ade80' },
  5: { emoji: '🔥', tr: 'Zirvede', en: 'Peak Flow', color: '#38bdf8' }
};

export const TRANSLATIONS = {
  tr: {
    appTagline: 'Günlük Odak & Yaşam Düzeni',
    nav: {
      dashboard: 'Bugün',
      tasks: 'Görevler',
      habits: 'Alışkanlıklar',
      focus: 'Odak (Pomodoro)',
      schedule: 'Zaman Çizelgesi',
      journal: 'Günlük & Ruh Hâli',
      analytics: 'İstatistikler',
      settings: 'Ayarlar & Bildirim'
    },
    greetings: {
      morning: 'Günaydın',
      afternoon: 'İyi günler',
      evening: 'İyi akşamlar',
      night: 'Gece odağı'
    },
    dashboard: {
      todayOverview: 'Bugünün Özeti',
      tasksCompleted: 'Tamamlanan Görev',
      habitsDone: 'Bugünkü Rutin',
      focusMinutes: 'Odak Süresi',
      currentStreak: 'En İyi Seri',
      quickAddPlaceholder: 'Bugün için hızlı görev ekle ve Enter’a bas...',
      add: 'Ekle',
      priorityTasks: 'Öncelikli Görevler',
      viewAll: 'Tümünü Gör',
      todayHabits: 'Günlük Alışkanlıklar',
      upcomingBlocks: 'Günün Zaman Blokları',
      noTasks: 'Bugün için bekleyen öncelikli görev yok. Harika gidiyorsun!',
      noBlocks: 'Bugün için zaman bloğu eklenmemiş.',
      startFocus: 'Odaklan',
      newQuote: 'Yeni Söz',
      sendQuoteNotif: 'Bildirim Gönder',
      dailyMotivation: 'Günün Motivasyonu'
    },
    tasks: {
      title: 'Günlük Görevler & Öncelikler',
      subtitle: 'Görevlerini kategorilere ayır, alt adımlara böl ve odak moduna bağla.',
      newTask: 'Yeni Görev',
      taskTitlePlaceholder: 'Ne yapılacak?',
      notesPlaceholder: 'Kısa not (isteğe bağlı)',
      category: 'Kategori',
      priority: 'Öncelik',
      dueDate: 'Tarih',
      dueTime: 'Saat',
      estPomodoros: 'Hedef Pomodoro',
      createTask: 'Görevi Kaydet',
      all: 'Tümü',
      active: 'Aktif',
      completed: 'Tamamlanan',
      searchPlaceholder: 'Görev ara...',
      addSubtaskPlaceholder: 'Alt görev ekle...',
      focusOnThis: 'Odaklan',
      empty: 'Bu filtrede görev bulunamadı.',
      subtasks: 'Alt görevler'
    },
    habits: {
      title: 'Alışkanlıklar & Rutin Zinciri',
      subtitle: 'Her gün küçük bir adım at, 7 günlük zinciri kırma.',
      addPlaceholder: 'Yeni alışkanlık adı (örn. 30 dk kitap oku)...',
      addHabit: 'Alışkanlık Ekle',
      streak: 'Seri',
      days: 'gün',
      best: 'Rekor',
      weeklyTarget: 'Haftalık Hedef',
      empty: 'Henüz alışkanlık eklenmedi. İlk rutinini yukarıdan oluştur!'
    },
    focus: {
      title: 'Odak Zamanlayıcı (Pomodoro)',
      subtitle: 'Derin çalışma blokları ile dikkatini koru; süre bitince TR/EN masaüstü bildirimi al.',
      focusMode: 'Derin Odak',
      shortBreak: 'Kısa Mola',
      longBreak: 'Uzun Mola',
      start: 'Başlat',
      pause: 'Duraklat',
      reset: 'Sıfırla',
      skip: 'Sonraki',
      linkedTask: 'Bağlı Görev',
      noLinkedTask: 'Genel Odak (Görev seçilmedi)',
      todaySessions: 'Bugünkü Oturumlar',
      totalToday: 'Bugün Toplam Odak',
      minutes: 'dk',
      sessions: 'oturum',
      tip: 'İpucu: Bir göreve odaklandığında her tamamlanan oturum otomatik olarak görevin Pomodoro sayacına işlenir.'
    },
    schedule: {
      title: 'Günlük Zaman Çizelgesi',
      subtitle: 'Günü saatlik zaman bloklarına ayır, planlı ilerle.',
      blockTitle: 'Blok başlığı (örn. Derin Çalışma, Spor, Okuma)',
      startTime: 'Başlangıç',
      endTime: 'Bitiş',
      addBlock: 'Blok Ekle',
      empty: 'Bu tarih için henüz zaman bloğu yok. Günü bloklara bölerek başla!',
      today: 'Bugün'
    },
    journal: {
      title: 'Hızlı Günlük & Yansıma',
      subtitle: 'Günün ruh hâlini kaydet, kazanımlarını not et ve yarını netleştir.',
      moodQuestion: 'Bugün kendini nasıl hissediyorsun?',
      winsLabel: 'Bugün ne iyi gitti? (Kazanımlar)',
      winsPlaceholder: 'Küçük ya da büyük bugün başardığın 1-3 şey...',
      tomorrowLabel: 'Yarın ilk olarak neye odaklanacağım?',
      tomorrowPlaceholder: 'Yarının en kritik tek hedefi...',
      notesLabel: 'Serbest Düşünceler / Notlar',
      notesPlaceholder: 'Aklından geçenler, fikirler veya kendine notlar...',
      saved: 'Otomatik kaydedildi',
      recentEntries: 'Son Kayıtlar'
    },
    analytics: {
      title: 'Haftalık İstatistikler & İlerleme',
      subtitle: 'Son 7 günün görev, odak süresi, alışkanlık ve ruh hâli performansı.',
      weeklyTasks: '7 Günlük Tamamlanan Görev',
      weeklyFocus: '7 Günlük Odak Süresi (dk)',
      habitConsistency: 'Alışkanlık İstikrarı (Son 7 Gün)',
      categoryBreakdown: 'Görev Kategori Dağılımı',
      moodTrend: 'Haftalık Ruh Hâli Akışı',
      completionRate: 'Tamamlanma Oranı',
      avgFocus: 'Günlük Ort. Odak',
      totalSessions: 'Toplam Odak Oturumu',
      activeStreak: 'En Uzun Alışkanlık Serisi'
    },
    settings: {
      title: 'Ayarlar & Bildirim Tercihleri',
      subtitle: 'Dil, Türkçe/İngilizce masaüstü bildirimleri, Pomodoro süreleri ve veri yedeği.',
      profile: 'Profil & Dil',
      yourName: 'Adın (Selamlama için)',
      uiLanguage: 'Arayüz Dili',
      notifications: 'Masaüstü Bildirimleri (TR / EN)',
      enableNotifications: 'Masaüstü bildirimlerini etkinleştir',
      notifLanguage: 'Bildirim Dili Modu',
      notifTr: 'Sadece Türkçe',
      notifEn: 'Sadece İngilizce',
      notifBoth: 'İki Dilli (Türkçe + English)',
      motivationInterval: 'Otomatik Motivasyon Bildirimi',
      off: 'Kapalı',
      every30: 'Her 30 dakikada',
      every60: 'Her 60 dakikada',
      every120: 'Her 2 saatte',
      testNotification: 'Test Bildirimi Gönder (TR / EN)',
      testSent: 'Bildirim gönderildi!',
      pomodoroDurations: 'Odak Süreleri (Dakika)',
      focusMin: 'Odak (dk)',
      shortBreakMin: 'Kısa Mola (dk)',
      longBreakMin: 'Uzun Mola (dk)',
      soundEffects: 'Oturum bitiş sesi',
      dataBackup: 'Veri Yedekleme',
      exportJson: 'JSON Yedeği İndir',
      importJson: 'Yedek İçe Aktar',
      importSuccess: 'Yedek başarıyla yüklendi!',
      importError: 'Geçersiz yedek dosyası.',
      desktopStatusElectron: 'Electron Masaüstü Modu (Yerel JSON kayıt + Windows bildirimleri aktif)',
      desktopStatusWeb: 'Tarayıcı Modu (LocalStorage + Web bildirimleri)'
    }
  },
  en: {
    appTagline: 'Daily Focus & Life Organizer',
    nav: {
      dashboard: 'Today',
      tasks: 'Tasks',
      habits: 'Habits',
      focus: 'Focus (Pomodoro)',
      schedule: 'Schedule',
      journal: 'Journal & Mood',
      analytics: 'Analytics',
      settings: 'Settings & Alerts'
    },
    greetings: {
      morning: 'Good morning',
      afternoon: 'Good afternoon',
      evening: 'Good evening',
      night: 'Night focus'
    },
    dashboard: {
      todayOverview: 'Today’s Overview',
      tasksCompleted: 'Tasks Completed',
      habitsDone: 'Habits Done',
      focusMinutes: 'Focus Time',
      currentStreak: 'Best Streak',
      quickAddPlaceholder: 'Quick-add a task for today and press Enter...',
      add: 'Add',
      priorityTasks: 'Priority Tasks',
      viewAll: 'View All',
      todayHabits: 'Daily Habits',
      upcomingBlocks: 'Today’s Time Blocks',
      noTasks: 'No pending priority tasks today. Great momentum!',
      noBlocks: 'No time blocks scheduled for today yet.',
      startFocus: 'Focus',
      newQuote: 'New Quote',
      sendQuoteNotif: 'Push Alert',
      dailyMotivation: 'Daily Motivation'
    },
    tasks: {
      title: 'Daily Tasks & Priorities',
      subtitle: 'Organize by category, break into subtasks, and launch directly into Focus mode.',
      newTask: 'New Task',
      taskTitlePlaceholder: 'What needs to be done?',
      notesPlaceholder: 'Short note (optional)',
      category: 'Category',
      priority: 'Priority',
      dueDate: 'Date',
      dueTime: 'Time',
      estPomodoros: 'Target Pomodoros',
      createTask: 'Save Task',
      all: 'All',
      active: 'Active',
      completed: 'Completed',
      searchPlaceholder: 'Search tasks...',
      addSubtaskPlaceholder: 'Add subtask...',
      focusOnThis: 'Focus',
      empty: 'No tasks match this filter.',
      subtasks: 'Subtasks'
    },
    habits: {
      title: 'Habits & Routine Chain',
      subtitle: 'Show up every day and keep your 7-day chain unbroken.',
      addPlaceholder: 'New habit name (e.g., Read 30 mins)...',
      addHabit: 'Add Habit',
      streak: 'Streak',
      days: 'days',
      best: 'Best',
      weeklyTarget: 'Weekly Target',
      empty: 'No habits yet. Add your first daily routine above!'
    },
    focus: {
      title: 'Focus Timer (Pomodoro)',
      subtitle: 'Protect deep work blocks and receive TR/EN desktop notifications when done.',
      focusMode: 'Deep Focus',
      shortBreak: 'Short Break',
      longBreak: 'Long Break',
      start: 'Start',
      pause: 'Pause',
      reset: 'Reset',
      skip: 'Skip',
      linkedTask: 'Linked Task',
      noLinkedTask: 'General Focus (No task linked)',
      todaySessions: 'Today’s Sessions',
      totalToday: 'Focused Today',
      minutes: 'min',
      sessions: 'sessions',
      tip: 'Tip: When linked to a task, each completed focus session automatically increments its Pomodoro count.'
    },
    schedule: {
      title: 'Daily Time Schedule',
      subtitle: 'Structure your day into clear hourly time blocks.',
      blockTitle: 'Block title (e.g., Deep Work, Workout, Study)',
      startTime: 'Start',
      endTime: 'End',
      addBlock: 'Add Block',
      empty: 'No time blocks for this date yet. Plan your day in blocks!',
      today: 'Today'
    },
    journal: {
      title: 'Quick Journal & Reflection',
      subtitle: 'Log your mood, capture today’s wins, and set tomorrow’s main focus.',
      moodQuestion: 'How are you feeling today?',
      winsLabel: 'What went well today? (Wins)',
      winsPlaceholder: '1–3 things you are proud of today...',
      tomorrowLabel: 'What is my #1 focus for tomorrow?',
      tomorrowPlaceholder: 'Tomorrow’s single most important outcome...',
      notesLabel: 'Free Notes & Thoughts',
      notesPlaceholder: 'Ideas, reflections, or reminders to yourself...',
      saved: 'Auto-saved',
      recentEntries: 'Recent Entries'
    },
    analytics: {
      title: 'Weekly Analytics & Progress',
      subtitle: 'Your last 7 days of tasks, focus minutes, habit consistency, and mood.',
      weeklyTasks: '7-Day Completed Tasks',
      weeklyFocus: '7-Day Focus Minutes',
      habitConsistency: 'Habit Consistency (Last 7 Days)',
      categoryBreakdown: 'Task Category Breakdown',
      moodTrend: 'Weekly Mood Flow',
      completionRate: 'Completion Rate',
      avgFocus: 'Daily Avg. Focus',
      totalSessions: 'Total Focus Sessions',
      activeStreak: 'Longest Habit Streak'
    },
    settings: {
      title: 'Settings & Notifications',
      subtitle: 'Language, bilingual Turkish/English desktop alerts, Pomodoro timers, and backups.',
      profile: 'Profile & Language',
      yourName: 'Your Name (for greeting)',
      uiLanguage: 'Interface Language',
      notifications: 'Desktop Notifications (TR / EN)',
      enableNotifications: 'Enable desktop notifications',
      notifLanguage: 'Notification Language Mode',
      notifTr: 'Turkish Only (Türkçe)',
      notifEn: 'English Only',
      notifBoth: 'Bilingual (Türkçe + English)',
      motivationInterval: 'Automatic Motivation Alerts',
      off: 'Off',
      every30: 'Every 30 minutes',
      every60: 'Every 60 minutes',
      every120: 'Every 2 hours',
      testNotification: 'Send Test Notification (TR / EN)',
      testSent: 'Notification sent!',
      pomodoroDurations: 'Focus Durations (Minutes)',
      focusMin: 'Focus (min)',
      shortBreakMin: 'Short Break (min)',
      longBreakMin: 'Long Break (min)',
      soundEffects: 'Session end chime',
      dataBackup: 'Data Backup',
      exportJson: 'Export JSON Backup',
      importJson: 'Import Backup',
      importSuccess: 'Backup imported successfully!',
      importError: 'Invalid backup file.',
      desktopStatusElectron: 'Electron Desktop Mode (Local JSON storage + Windows notifications active)',
      desktopStatusWeb: 'Browser Mode (LocalStorage + Web notifications)'
    }
  }
} as const;

export function getT(lang: Language) {
  return TRANSLATIONS[lang];
}
