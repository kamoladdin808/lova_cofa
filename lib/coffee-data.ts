export interface DrinkItem {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  volume: string;
  category: 'эспрессо' | 'раф' | 'флэт уайт' | 'айс-латте' | 'фирменные';
  notes: string[];
  description: string;
  handwrittenNote: string;
  surfaceTone: string;
  accentColor: string;
  artVariant: 'espresso' | 'raf' | 'flat' | 'iced' | 'signature' | 'filter';
}

export interface JourneyStage {
  step: string;
  title: string;
  metricValue: number;
  metricUnit: string;
  metricLabel: string;
  description: string;
  moodNote: string;
  visualType: 'bean' | 'roast' | 'grind' | 'espresso' | 'latte';
}

export interface AtmosphereItem {
  id: string;
  title: string;
  caption: string;
  tag: string;
  speed: number;
  colSpan: string;
  offsetClass: string;
  surfaceTone: string;
  variant: 'neon' | 'cup' | 'bar' | 'vinyl' | 'pastry';
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  primary?: boolean;
}

export interface ReviewNote {
  id: string;
  author: string;
  handle: string;
  drink: string;
  quote: string;
  time: string;
  rotation: number;
}

export const NAV_ITEMS = [
  {
    id: 'manifesto',
    label: 'Манифест',
    href: '#manifesto',
    previewTag: 'Lova = Love',
    previewCaption: 'Спешелти без снобизма, но с характером.',
    surfaceTone: 'linear-gradient(155deg, #351C11 0%, #1A0F0A 100%)',
  },
  {
    id: 'journey',
    label: 'Путь зерна',
    href: '#journey',
    previewTag: '93°C • 9 bar',
    previewCaption: 'От горных ферм Эфиопии до крема в вашей чашке.',
    surfaceTone: 'linear-gradient(155deg, #3D1A12 0%, #1A0F0A 100%)',
  },
  {
    id: 'menu',
    label: 'Карта напитков',
    href: '#menu',
    previewTag: 'Бар и фильтр',
    previewCaption: 'Двойной эспрессо, бархатный флэт и вишнёвый айс-латте.',
    surfaceTone: 'linear-gradient(155deg, #422514 0%, #1A0F0A 100%)',
  },
  {
    id: 'atmosphere',
    label: 'Атмосфера',
    href: '#atmosphere',
    previewTag: 'После заката',
    previewCaption: 'Тёплый неон, винил на 33 оборота и записки от руки.',
    surfaceTone: 'linear-gradient(155deg, #371A14 0%, #1A0F0A 100%)',
  },
  {
    id: 'visit',
    label: 'Зайти на чашку',
    href: '#footer',
    previewTag: 'Покровка, 27',
    previewCaption: 'Открыты до полуночи по выходным. Ждём за стойкой.',
    surfaceTone: 'linear-gradient(155deg, #2D180F 0%, #1A0F0A 100%)',
  },
] as const;

export const DRINKS_MENU: DrinkItem[] = [
  {
    id: 'espresso-crush',
    name: 'Эспрессо Двойной Краш',
    subtitle: 'Эфиопия Гуджи • натуральная обработка',
    price: '260 ₽',
    volume: '54 мл',
    category: 'эспрессо',
    notes: ['тёмная вишня', 'какао-бобы', 'бергамот'],
    description:
      'Плотный, как первый взгляд через запотевшее окно кофейни. Сиропное тело и сладкое послевкусие без лишней горечи.',
    handwrittenNote: '«осторожно, влюбляет с первого глотка»',
    surfaceTone: 'linear-gradient(160deg, #32180F 0%, #1D0F0A 100%)',
    accentColor: '#D98E32',
    artVariant: 'espresso',
  },
  {
    id: 'caramel-raf',
    name: 'Карамельный Раф-Роман',
    subtitle: 'Жжёный тростник • мадагаскарская ваниль',
    price: '390 ₽',
    volume: '300 мл',
    category: 'раф',
    notes: ['солёная карамель', 'сливки 11%', 'фундук'],
    description:
      'Взбивается единым потоком пара до шелковистого мусса. На дне прячется тёплая домашняя карамель с щепоткой морской соли.',
    handwrittenNote: '«объятия в бумажном стакане»',
    surfaceTone: 'linear-gradient(160deg, #4B2A14 0%, #22120B 100%)',
    accentColor: '#F3E6D3',
    artVariant: 'raf',
  },
  {
    id: 'flat-velvet',
    name: 'Флэт Уайт Бархат',
    subtitle: 'Бразилия и Колумбия • двойной ристретто',
    price: '340 ₽',
    volume: '200 мл',
    category: 'флэт уайт',
    notes: ['молочный шоколад', 'жареный миндаль', 'печенье'],
    description:
      'Баланс между дерзостью эспрессо и глянцевой микропеной. Точка отсчёта для утреннего разговора и позднего свидания.',
    handwrittenNote: '«классика, которая флиртует»',
    surfaceTone: 'linear-gradient(160deg, #3B2013 0%, #1D100A 100%)',
    accentColor: '#D98E32',
    artVariant: 'flat',
  },
  {
    id: 'cherry-iced',
    name: 'Айс-Латте Вишня и Тонка',
    subtitle: 'Холодная экстракция • пюре спелой вишни',
    price: '420 ₽',
    volume: '350 мл',
    category: 'айс-латте',
    notes: ['спелая вишня', 'боб тонка', 'пломбир'],
    description:
      'Слоистый, яркий, с ягодной искрой. Эспрессо медленно оседает сквозь холодное молоко в рубиновый сироп на дне.',
    handwrittenNote: '«настроение: неон в 22:00»',
    surfaceTone: 'linear-gradient(160deg, #421914 0%, #1D0F0A 100%)',
    accentColor: '#E4572E',
    artVariant: 'iced',
  },
  {
    id: 'neon-orange',
    name: 'Оранж-Эспрессо Неон',
    subtitle: 'Фреш красного апельсина • тоник розмарин',
    price: '410 ₽',
    volume: '320 мл',
    category: 'фирменные',
    notes: ['сицилийский апельсин', 'розмарин', 'грейпфрут'],
    description:
      'Игристая цитрусовая кислота сталкивается с цветочной Кенией. Бодрит чище любой ночной прогулки по центру города.',
    handwrittenNote: '«для тех, кто не спит»',
    surfaceTone: 'linear-gradient(160deg, #452314 0%, #1E100A 100%)',
    accentColor: '#F3E6D3',
    artVariant: 'signature',
  },
  {
    id: 'filter-v60',
    name: 'Фильтр-Свидание V60',
    subtitle: 'Руанда Киву • мытая обработка',
    price: '330 ₽',
    volume: '250 мл',
    category: 'фирменные',
    notes: ['белый персик', 'жасмин', 'тростниковый сахар'],
    description:
      'Чистый, прозрачный, почти чайный профиль. Завариваем вручную на стеклянной воронке прямо перед вами за 2 минуты 45 секунд.',
    handwrittenNote: '«медленный кофе для долгих мыслей»',
    surfaceTone: 'linear-gradient(160deg, #361F13 0%, #1A0F0A 100%)',
    accentColor: '#D98E32',
    artVariant: 'filter',
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: '01',
    title: 'Зелёное зерно',
    metricValue: 1950,
    metricUnit: 'м',
    metricLabel: 'высота плантации в Гуджи',
    description:
      'Отбираем спелые красные ягоды ручного сбора с небольших семейных лотов Эфиопии, Колумбии и Руанды. Только микролоты с ярким характером.',
    moodNote: 'всё начинается с солнца и горного тумана',
    visualType: 'bean',
  },
  {
    step: '02',
    title: 'Авторская обжарка',
    metricValue: 204,
    metricUnit: '°C',
    metricLabel: 'температура первого крэка',
    description:
      'Жарим небольшими батчами на чугунном ростере, чтобы карамелизовать природные сахара и сохранить живую ягодную кислотность.',
    moodNote: 'запах карамели слышно за два квартала',
    visualType: 'roast',
  },
  {
    step: '03',
    title: 'Ювелирный помол',
    metricValue: 18.5,
    metricUnit: 'г',
    metricLabel: 'точная доза на двойной шот',
    description:
      'Стальные плоские жернова диаметром 83 мм перемалывают зерно прямо перед завариванием. Настраиваем помол под влажность каждое утро.',
    moodNote: 'доли миллиметра меняют всё',
    visualType: 'grind',
  },
  {
    step: '04',
    title: 'Экстракция под давлением',
    metricValue: 93,
    metricUnit: '°C',
    metricLabel: 'и 9 бар стабильного давления',
    description:
      'За 28 секунд горячая вода извлекает плотные тигровые крема и эфирные масла. Первые капли падают тяжело, как тёплый мёд.',
    moodNote: 'магия тигровых полос',
    visualType: 'espresso',
  },
  {
    step: '05',
    title: 'Сердце в чашке',
    metricValue: 62,
    metricUnit: '°C',
    metricLabel: 'шелковистая микропена',
    description:
      'Финальный штрих бариста. Глянцевое молоко вливается свободным потоком, рисуя сердце на поверхности перед тем, как вы прочтёте записку.',
    moodNote: 'пей, пока тёплый • lova cofa',
    visualType: 'latte',
  },
];

export const STATS_DATA: StatItem[] = [
  {
    id: 'cups',
    value: 640,
    suffix: '+',
    label: 'чашек каждый день',
    sublabel: 'и на каждом стакане бариста оставляет короткую записку от руки',
    primary: true,
  },
  {
    id: 'origins',
    value: 14,
    suffix: '',
    label: 'моносортов',
    sublabel: 'обновляем карту под каждый свежий урожай',
  },
  {
    id: 'years',
    value: 7,
    suffix: ' лет',
    label: 'своей обжарки',
    sublabel: 'от маленького ростера во дворе до ночного бара',
  },
  {
    id: 'temp',
    value: 93,
    suffix: '°C',
    label: 'температура пролива',
    sublabel: 'стабильная экстракция на каждом шоте',
  },
];

export const ATMOSPHERE_ITEMS: AtmosphereItem[] = [
  {
    id: 'neon-sign',
    title: 'Неон в окне после 19:00',
    caption: 'Розово-алый контур «LOVA COFA» отражается в мокром асфальте и зовёт согреться.',
    tag: '21:40 • ВЕЧЕРНИЙ СВЕТ',
    speed: -0.16,
    colSpan: 'md:col-span-5',
    offsetClass: 'mt-0',
    surfaceTone: 'linear-gradient(155deg, #2D1411 0%, #190E0A 100%)',
    variant: 'neon',
  },
  {
    id: 'paper-cups',
    title: 'Стаканы с записками',
    caption: 'Никаких сухих номеров заказа. На каждом рукаве короткое послание от бариста.',
    tag: 'HANDWRITTEN • CREMA',
    speed: 0.2,
    colSpan: 'md:col-span-6 md:col-start-7',
    offsetClass: 'md:mt-20',
    surfaceTone: 'linear-gradient(155deg, #3D2313 0%, #1B100A 100%)',
    variant: 'cup',
  },
  {
    id: 'pour-bar',
    title: 'Контактная стойка из дуба',
    caption: 'Вы видите каждый грамм помола и вдыхаете аромат раньше, чем коснётесь чашки.',
    tag: 'OPEN BAR • V60',
    speed: -0.1,
    colSpan: 'md:col-span-4 md:col-start-2',
    offsetClass: 'md:-mt-8',
    surfaceTone: 'linear-gradient(155deg, #2C1910 0%, #190E0A 100%)',
    variant: 'bar',
  },
  {
    id: 'vinyl-corner',
    title: 'Винил и тёплый джаз',
    caption: 'Пластинки крутятся весь вечер: соул, босса-нова и мягкий инструментальный грув.',
    tag: '33 RPM • SOUND',
    speed: 0.14,
    colSpan: 'md:col-span-5 md:col-start-7',
    offsetClass: 'md:mt-8',
    surfaceTone: 'linear-gradient(155deg, #341B11 0%, #190E0A 100%)',
    variant: 'vinyl',
  },
  {
    id: 'cardamom-bun',
    title: 'Тёплый краффин с кардамоном',
    caption: 'Выпекаем три раза в день: слоёное тесто со жжёным маслом и малиновой глазурью.',
    tag: 'PASTRY • 12:00 / 17:00',
    speed: -0.12,
    colSpan: 'md:col-span-6 md:col-start-4',
    offsetClass: 'md:mt-6',
    surfaceTone: 'linear-gradient(155deg, #432413 0%, #1B100A 100%)',
    variant: 'pastry',
  },
];

export const GUEST_REVIEWS: ReviewNote[] = [
  {
    id: 'rev-1',
    author: 'Алина К.',
    handle: '@alina.brew',
    drink: 'Айс-Латте Вишня',
    quote:
      'Пришла на пять минут за кофе с собой, осталась на два часа слушать винил. Надпись «ты красивее после второго глотка» сделала всю неделю.',
    time: 'Вчера, 21:15',
    rotation: -1.5,
  },
  {
    id: 'rev-2',
    author: 'Макс Соколов',
    handle: '@max_design',
    drink: 'Эспрессо Двойной Краш',
    quote:
      'Редкое место, где за красивым неоном стоит честный specialty-подход. Эфиопия Гуджи в двойном эспрессо даёт яркий бергамот и спелую ягоду.',
    time: '3 дня назад',
    rotation: 1.2,
  },
  {
    id: 'rev-3',
    author: 'Даша и Тимур',
    handle: '@daria.m',
    drink: 'Карамельный Раф-Роман',
    quote:
      'Наше стабильное место для вечерних прогулок. Запах свежей обжарки и кардамоновых булок чувствуется уже у входа в арку.',
    time: 'На прошлой неделе',
    rotation: -0.8,
  },
];
