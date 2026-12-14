# WhoAreYou

Günlük aktiviteleri planlamak, odaklanmayı artırmak ve kişisel düzen kurmak için **Electron + React + TypeScript** ile geliştirilmiş koyu odak temalı masaüstü yaşam düzenleyici.

## Özellikler

- **Bugün (Genel Bakış):** Canlı saat, günlük özet kartları, hızlı görev ekleme, günün öncelikli görevleri, günlük rutinler, yaklaşan zaman blokları ve Türkçe/İngilizce **motivasyon cümleleri**.
- **Günlük Görevler & Önceliklendirme:** Kategori (`İş`, `Kişisel`, `Sağlık`, `Öğrenme`, `Finans`), öncelik seviyesi, tarih/saat, hedef Pomodoro sayısı, alt görevler ve arama/filtreleme.
- **Alışkanlık & Rutin Takibi:** 7 günlük etkileşimli zincir, aktif seri (`streak`), en iyi rekor ve haftalık ilerleme çubuğu.
- **Odak Zamanlayıcı (Pomodoro):** Derin Odak, Kısa Mola ve Uzun Mola modları, görev bağlantılı takip, oturum bitiş sesi ve sekmeler arası kesintisiz çalışan sayaç.
- **Günlük Zaman Çizelgesi:** Tarih seçicili saatlik zaman blokları, kategori renklendirmesi ve blok başlangıç hatırlatması.
- **Hızlı Günlük & Ruh Hâli:** 5 seviyeli ruh hâli kaydı, günün kazanımları, yarının 1 numaralı odağı, serbest notlar ve otomatik kayıt.
- **Haftalık İstatistikler:** Son 7 gün için tamamlanan görev grafiği, odak süresi grafiği, alışkanlık istikrar oranları, kategori dağılımı ve ruh hâli akışı.
- **Türkçe / İngilizce Arayüz & Masaüstü Bildirimleri:** Anlık `TR / EN` dil geçişi ve Windows masaüstü bildirimleri (`Sadece Türkçe`, `Sadece İngilizce` veya `İki Dilli TR + EN` modları) + ayarlanabilir otomatik motivasyon bildirimleri.
- **Yerel Kayıt & Yedekleme:** Electron `userData` dizininde yerel JSON kalıcılığı ve tek tıkla JSON dışa/içe aktarma.

## Klasör Yapısı

```text
whoareyou/
├── electron/
│   ├── main.cjs                 # Electron ana pencere, bildirim ve yerel JSON kayıt IPC
│   └── preload.cjs              # Güvenli contextBridge köprüsü
├── src/
│   ├── components/
│   │   ├── DashboardView.tsx    # Bugün özeti ve motivasyon kartı
│   │   ├── TasksView.tsx        # Görevler ve alt görev yönetimi
│   │   ├── HabitsView.tsx       # Alışkanlıklar ve 7 günlük seri zinciri
│   │   ├── FocusView.tsx        # Pomodoro odak zamanlayıcı
│   │   ├── ScheduleView.tsx     # Saatlik zaman çizelgesi
│   │   ├── JournalView.tsx      # Hızlı günlük ve ruh hâli
│   │   ├── AnalyticsView.tsx    # Haftalık istatistikler ve grafikler
│   │   └── SettingsView.tsx     # Dil, bildirim, Pomodoro ve yedekleme ayarları
│   ├── data/
│   │   ├── i18n.ts              # Türkçe / İngilizce metinler ve kategori/ruh hâli tanımları
│   │   └── quotes.ts            # İki dilli motivasyon sözleri koleksiyonu
│   ├── styles/
│   │   └── app.css              # Yüksek kontrastlı koyu odak teması
│   ├── types/
│   │   └── index.ts             # TypeScript veri modelleri
│   ├── utils/
│   │   └── helpers.ts           # Tarih, seri hesaplama, ses ve bildirim yardımcıları
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
└── README.md
```

## Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18+

### Kurulum
```bash
npm install
```

### Masaüstü Uygulamasını Başlatma (Geliştirme Modu)
```bash
npm run electron:dev
```

### Üretim Derlemesi ile Masaüstü Uygulamasını Açma
```bash
npm run electron:start
```

### Yalnızca Tarayıcıda Çalıştırma
```bash
npm run dev
```

### Windows Kurulum Dosyası (.exe) Oluşturma
```bash
npm run package:win
```

## Mobil Sürüm Notu

Arayüz ve iş mantığı (`src/`) doğrudan React + TypeScript üzerinde bağımsız katman olarak yazıldığı için ileride Capacitor eklenerek aynı kod tabanı Android ve iOS mobil uygulamasına dönüştürülebilir.
