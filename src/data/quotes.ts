export interface MotivationalQuote {
  id: number;
  tr: string;
  en: string;
  author: string;
  tagTr: string;
  tagEn: string;
}

export const MOTIVATIONAL_QUOTES: MotivationalQuote[] = [
  {
    id: 1,
    tr: 'Kim olduğun, büyük sözlerin değil; her gün tekrar ettiğin küçük alışkanlıkların toplamıdır.',
    en: 'Who you are is not your loud promises, but the sum of the small habits you repeat every day.',
    author: 'Aristotle',
    tagTr: 'Kimlik',
    tagEn: 'Identity'
  },
  {
    id: 2,
    tr: 'Mükemmel anı bekleme; şu anı al ve onu anlamlı kıl.',
    en: 'Do not wait for the perfect moment; take this moment and make it meaningful.',
    author: 'Marcus Aurelius',
    tagTr: 'Eylem',
    tagEn: 'Action'
  },
  {
    id: 3,
    tr: 'Odaklanmak, yüzlerce iyi fikre "hayır" diyebilme cesaretidir.',
    en: 'Focus is the courage to say no to a hundred other good ideas.',
    author: 'Steve Jobs',
    tagTr: 'Odak',
    tagEn: 'Focus'
  },
  {
    id: 4,
    tr: 'Bugün attığın küçük ama kararlı bir adım, yarının büyük dönüşümünün temelidir.',
    en: 'One small, deliberate step today lays the foundation for tomorrow’s breakthrough.',
    author: 'Seneca',
    tagTr: 'İstikrar',
    tagEn: 'Consistency'
  },
  {
    id: 5,
    tr: 'Disiplin, şu an istediğin şey ile en çok istediğin şey arasında seçim yapmaktır.',
    en: 'Discipline is choosing between what you want now and what you want most.',
    author: 'Abraham Lincoln',
    tagTr: 'Disiplin',
    tagEn: 'Discipline'
  },
  {
    id: 6,
    tr: 'Zihnini dağıtan şeyleri azalt; enerjin nereye akarsa hayatın orada büyür.',
    en: 'Cut out the noise; wherever your energy flows, your life grows.',
    author: 'Epictetus',
    tagTr: 'Netlik',
    tagEn: 'Clarity'
  },
  {
    id: 7,
    tr: 'Başlamak için harika olmak zorunda değilsin; ama harika olmak için başlamak zorundasın.',
    en: 'You do not have to be great to start, but you have to start to be great.',
    author: 'Zig Ziglar',
    tagTr: 'Başlangıç',
    tagEn: 'Momentum'
  },
  {
    id: 8,
    tr: 'Her gün %1 daha iyi olmak, yıl sonunda bambaşka bir insan olmaktır.',
    en: 'Getting 1% better every day turns you into a completely different person by year-end.',
    author: 'James Clear',
    tagTr: 'Gelişim',
    tagEn: 'Growth'
  },
  {
    id: 9,
    tr: 'Zamanını planlamazsan, başkalarının öncelikleri gününü doldurur.',
    en: 'If you do not schedule your time, someone else’s priorities will fill your day.',
    author: 'Cal Newport',
    tagTr: 'Planlama',
    tagEn: 'Planning'
  },
  {
    id: 10,
    tr: 'Zor işler, onları parçalara bölüp ilk 25 dakikaya başladığın anda küçülür.',
    en: 'Hard work shrinks the moment you break it down and start the first 25 minutes.',
    author: 'WhoAreYou',
    tagTr: 'Derin Çalışma',
    tagEn: 'Deep Work'
  },
  {
    id: 11,
    tr: 'Sakin bir zihin, en keskin silahtır. Nefes al ve sıradaki tek göreve odaklan.',
    en: 'A calm mind is the sharpest tool. Breathe and focus on the single task ahead.',
    author: 'Miyamoto Musashi',
    tagTr: 'Denge',
    tagEn: 'Balance'
  },
  {
    id: 12,
    tr: 'Kendine verdiğin sözleri tutmak, özgüvenin en sağlam kaynağıdır.',
    en: 'Keeping the promises you make to yourself is the strongest source of self-trust.',
    author: 'WhoAreYou',
    tagTr: 'Özgüven',
    tagEn: 'Self-Trust'
  },
  {
    id: 13,
    tr: 'Tükenmek yerine ritim kur; sürdürülebilir tempo her zaman yarışı kazanır.',
    en: 'Build a rhythm instead of burning out; a sustainable pace always wins the long game.',
    author: 'WhoAreYou',
    tagTr: 'Ritim',
    tagEn: 'Rhythm'
  },
  {
    id: 14,
    tr: 'Dünü değiştiremezsin ama bugünün standartlarını sen belirliyorsun.',
    en: 'You cannot rewrite yesterday, but you set the standards for today.',
    author: 'WhoAreYou',
    tagTr: 'Sorumluluk',
    tagEn: 'Ownership'
  },
  {
    id: 15,
    tr: 'Az ama öz işler bitirmek, on yarım iş başlatmaktan her zaman üstündür.',
    en: 'Finishing a few meaningful things always beats starting ten half-done ones.',
    author: 'Greg McKeown',
    tagTr: 'Öncelik',
    tagEn: 'Priorities'
  },
  {
    id: 16,
    tr: 'İlerleme sessizdir; sonuçlar ise yüksek sesle konuşur.',
    en: 'Progress is quiet; results speak loudly.',
    author: 'WhoAreYou',
    tagTr: 'Sabır',
    tagEn: 'Patience'
  }
];

export function getRandomQuote(excludeId?: number): MotivationalQuote {
  const pool = excludeId
    ? MOTIVATIONAL_QUOTES.filter((q) => q.id !== excludeId)
    : MOTIVATIONAL_QUOTES;
  return pool[Math.floor(Math.random() * pool.length)];
}
