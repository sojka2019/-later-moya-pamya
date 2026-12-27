import { parseWeekdayExpression } from '../shared/weekday-parser.js';
import { parseCalendarDateExpression } from '../shared/calendar-date-parser.js';

// Українська мова для голосового парсера.
// Перший етап: словники та мовні конструкції.

export const ukLanguage = Object.freeze({

  locale: 'uk-UA',
  quantityUnits: Object.freeze([
    'літр', 'літра', 'літри', 'літрів', 'літру', 'кіло', 'кілограм', 'кілограма', 'кілограмів', 'кілограмами', 'грам', 'грами', 'грама', 'грамів', 'мілілітр', 'мілілітри', 'мілілітрів', 'пачка', 'пачки', 'пачок', 'пачкою', 'штука', 'штуки', 'штук', 'упаковка', 'упаковки', 'упаковок', 'коробка', 'коробки', 'коробок', 'пакет', 'пакети', 'пакетів', 'пляшка', 'пляшки', 'пляшок', 'банка', 'банки', 'банок'
  ]),

  // Локальні маркери часу для спільного quantity-guard.
  timeWords: Object.freeze([
    // Частини доби
    'до обіду',
    'після обіду',
    'після обіда',
    'пополудні',
    'ранку',
    'ранком',
    'вранці',
    'зранку',
    'уранці',
    'вдень',
    'дня',
    'днем',
    'вечора',
    'вечір',
    'увечері',
    'ввечері',
    'вечором',
    'ночі',
    'вночі',
    'уночі',
    'в ночі',
    'опівночі',
    'опівдні',
    'обід',
    'обідом',
    'обіді',

    // Одиниці часу
    'година',
    'години',
    'годин',
    'годину',
    'год',
    'хвилина',
    'хвилини',
    'хвилин',
    'хвилину',
    'хв',
    'секунда',
    'секунди',
    'секунд',
    'секунду',

    // Розмовні позначення часу
    'пів',
    'половина',
    'чверть'
  ]),

  timePrepositions: Object.freeze([
    'о',
    'об',
    'у',
    'в',
    'біля',
    'близько',
    'приблизно',
    'за',
    'без',
    'до',
    'по',
    'на'
  ]),

  // Календарні словники української мови (перенесені з index.html без зміни форм).
  dayWords: Object.freeze({
    'першого': 1, 'першого числа': 1,
    'другого': 2,
    'третього': 3,
    'четвертого': 4, 'четвёртого': 4,
    'п’ятого': 5, "п'ятого": 5, 'пятого': 5,
    'шостого': 6,
    'сьомого': 7,
    'восьмого': 8,
    'дев’ятого': 9, "дев'ятого": 9, 'девятого': 9,
    'десятого': 10,
    'одинадцятого': 11,
    'дванадцятого': 12,
    'тринадцятого': 13,
    'чотирнадцятого': 14,
    'п’ятнадцятого': 15, "п'ятнадцятого": 15, 'пятнадцятого': 15,
    'шістнадцятого': 16,
    'сімнадцятого': 17,
    'вісімнадцятого': 18,
    'дев’ятнадцятого': 19, "дев'ятнадцятого": 19,
    'двадцятого': 20,
    'двадцять першого': 21,
    'двадцять другого': 22,
    'двадцять третього': 23,
    'двадцять четвертого': 24,
    'двадцять п’ятого': 25, "двадцять п'ятого": 25,
    'двадцять шостого': 26,
    'двадцять сьомого': 27,
    'двадцять восьмого': 28,
    'двадцять дев’ятого': 29, "двадцять дев'ятого": 29,
    'тридцятого': 30,
    'тридцять першого': 31
  }),

  weekdays: Object.freeze({
    'понеділок': 1, 'понеділка': 1, 'понеділку': 1,
    'вівторок': 2, 'вівторка': 2, 'вівторку': 2,
    'середа': 3, 'середи': 3, 'середу': 3,
    'четвер': 4, 'четверга': 4, 'четвергу': 4,
    'п’ятниця': 5, "п'ятниця": 5, 'пятниця': 5,
    'п’ятниці': 5, "п'ятниці": 5, 'пятниці': 5,
    'п’ятницю': 5, "п'ятницю": 5, 'пятницю': 5,
    'субота': 6, 'суботи': 6, 'суботу': 6,
    'неділя': 0, 'неділі': 0, 'неділю': 0
  }),

  weekdayModifiers: Object.freeze({
    next: Object.freeze(['наступний', 'наступного', 'наступна', 'наступної', 'наступне', 'наступну', 'наступні', 'наступних']),
    this: Object.freeze(['цей', 'ця', 'це', 'цю', 'цього', 'цієї', 'цих']),
    prepositions: Object.freeze(['у', 'в', 'во', 'на']),
  }),
  weekdayOrdinals: Object.freeze({'перший': 1, 'першого': 1, 'першу': 1, 'перша': 1, 'другий': 2, 'другого': 2, 'другу': 2, 'друга': 2, 'третій': 3, 'третього': 3, 'третю': 3, 'третя': 3, 'четвертий': 4, 'четвертого': 4, 'четверту': 4, 'четверта': 4}),

  parseCalendarDate(text) {
    return parseCalendarDateExpression(text, this);
  },

  parseWeekday(text) {
    return parseWeekdayExpression(text, this);
  },

  // Команди та ввічливі слова
  commands: [
    'нагадай мені',
    'нагадай',
    'нагадуй'
  ],

  politeWords: [
    'будь ласка'
  ],

  // Назви місяців
  months: {
    'січня': 0, 'січень': 0, 'січ.': 0, 'січ': 0,
    'лютого': 1, 'лютий': 1, 'лют.': 1, 'лют': 1,
    'березня': 2, 'березень': 2, 'бер.': 2, 'бер': 2,
    'квітня': 3, 'квітень': 3, 'квіт.': 3, 'квіт': 3,
    'травня': 4, 'травень': 4, 'трав.': 4, 'трав': 4,
    'червня': 5, 'червень': 5, 'черв.': 5, 'черв': 5,
    'липня': 6, 'липень': 6, 'лип.': 6, 'лип': 6,
    'серпня': 7, 'серпень': 7, 'серп.': 7, 'серп': 7,
    'вересня': 8, 'вересень': 8, 'вер.': 8, 'вер': 8, 'верес': 8,
    'жовтня': 9, 'жовтень': 9, 'жовт.': 9, 'жовт': 9,
    'листопада': 10, 'листопад': 10, 'листоп.': 10, 'листоп': 10,
    'грудня': 11, 'грудень': 11, 'груд.': 11, 'груд': 11
  },

  // Дробовий відносний час
  fractionalHours: {
    'пів': 0.5,
    'півтори': 1.5,
    'півтора': 1.5,
    'один з половиною': 1.5,
    'одна з половиною': 1.5,
    'одну з половиною': 1.5,
    'дві з половиною': 2.5,
    'два з половиною': 2.5,
    'три з половиною': 3.5,
    'чотири з половиною': 4.5,
    'чверть': 0.25,
    '1,5': 1.5,
    '1.5': 1.5,
    '2,5': 2.5,
    '2.5': 2.5,
    '3,5': 3.5,
    '3.5': 3.5,
    '4,5': 4.5,
    '4.5': 4.5
  },

  fractionalHoursPattern:
    /(?<![\p{L}\p{N}])через\s+(пів|півтори|півтора|один\s+з\s+половиною|одна\s+з\s+половиною|одну\s+з\s+половиною|дві\s+з\s+половиною|два\s+з\s+половиною|три\s+з\s+половиною|чотири\s+з\s+половиною|чверть|1[,.]5|2[,.]5|3[,.]5|4[,.]5)\s*(?:годину|години|годин(?:у|и)?)(?![\p{L}\p{N}])/iu,

  // Дробові тижні
  fractionalWeeks: {
    'пів': 0.5,
    'півтора': 1.5,
    'півтори': 1.5,
    'один з половиною': 1.5,
    'одна з половиною': 1.5,
    'два з половиною': 2.5,
    'дві з половиною': 2.5
  },

  fractionalWeeksPattern:
    /(?<![\p{L}\p{N}])через\s+(пів|півтори|півтора|один\s+з\s+половиною|одна\s+з\s+половиною|одну\s+з\s+половиною|два\s+з\s+половиною|дві\s+з\s+половиною)\s+(?:тиждень|тижня|тижні|неділю|неділі)(?![\p{L}\p{N}])/iu,

  // Перевірка дробових тижнів
  parseFractionalWeeks(text) {
    const match = text.match(this.fractionalWeeksPattern);
    if (!match) return null;

    const value = match[1].toLowerCase().replace(/\s+/g, ' ');
    const weeks = this.fractionalWeeks[value];

    return {
      match: match[0],
      index: match.index,
      weeks
    };
  },
  
  // Українські складені числа для відносного часу
  relativeUnits: {
    1: ['один', 'одна', 'одну'],
    2: ['два', 'дві'],
    3: ['три'],
    4: ['чотири'],
    5: ['п’ять', "п'ять"],
    6: ['шість'],
    7: ['сім'],
    8: ['вісім'],
    9: ['дев’ять', "дев'ять"]
  },

  relativeTens: {
    20: ['двадцять'],
    30: ['тридцять'],
    40: ['сорок'],
    50: ['п’ятдесят', "п'ятдесят"]
  },

  // Частини доби
  dayPeriods: [
    'до обіду',
    'після обіду',
    'після обіда',
    'пополудні',
    'ранку',
    'ранком',
    'вранці',
    'зранку',
    'уранці',
    'вдень',
    'дня',
    'днем',
    'вечора',
    'вечір',
    'увечері',
    'ввечері',
    'вечором',
    'ночі',
    'вночі',
    'уночі',
    'в ночі',
    'опівночі',
    'опівдні',
    'обід',
    'обідом',
    'обіді'
  ],

  // Перевірка дробового відносного часу
  parseFractionalHours(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])через\s+(пів|півтори|півтора|один\s+з\s+половиною|одна\s+з\s+половиною|одну\s+з\s+половиною|дві\s+з\s+половиною|два\s+з\s+половиною|три\s+з\s+половиною|чотири\s+з\s+половиною|чверть|1[,.]5|2[,.]5|3[,.]5|4[,.]5)\s*(?:годину|години|годин(?:у|и)?)?(?:\s+і\s+(\d+|п’ять|п'ять|десять|п’ятнадцять|п'ятнадцять|двадцять|двадцять\s+п’ять|двадцять\s+п'ять|тридцять|сорок|п’ятдесят|п'ятдесят)\s+хвилин(?:у|и)?)?(?!\s+тижн(?:я|і|ів))(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const value = match[1].toLowerCase().replace(/\s+/g, ' ');
    const hours = this.fractionalHours[value];

    if (!Number.isFinite(hours)) return null;

    const minuteWords = {
      'п’ять': 5,
      "п'ять": 5,
      'десять': 10,
      'п’ятнадцять': 15,
      "п'ятнадцять": 15,
      'двадцять': 20,
      'двадцять п’ять': 25,
      "двадцять п'ять": 25,
      'тридцять': 30,
      'сорок': 40,
      'п’ятдесят': 50,
      "п'ятдесят": 50
    };

    const minutesWord = match[2]?.toLowerCase().replace(/\s+/g, ' ');
    const minutes = minutesWord
      ? (/^\d+$/.test(minutesWord)
          ? Number(minutesWord)
          : minuteWords[minutesWord])
      : 0;

    if (!Number.isFinite(minutes) || minutes < 0 || minutes > 59) {
      return null;
    }

    return {
      match: match[0],
      index: match.index,
      hours,
      minutes
    };
  },

  // Український розмовний час: "пів на восьму"
  parseHalfTo(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])(?:о\s+)?пів\s+на\s+(першу|другу|третю|четверту|п’яту|п'яту|шосту|сьому|восьму|дев’яту|дев'яту|десяту|одинадцяту|дванадцяту)(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const halfHours = {
      'першу': 1, 'другу': 2, 'третю': 3,
      'четверту': 4, 'п’яту': 5, "п'яту": 5,
      'шосту': 6, 'сьому': 7, 'восьму': 8,
      'дев’яту': 9, "дев'яту": 9,
      'десяту': 10, 'одинадцяту': 11, 'дванадцяту': 12
    };

    return {
      match: match[0],
      index: match.index,
      hour: (halfHours[match[1].toLowerCase()] + 11) % 12,
      minute: 30
    };
  },

  // Українські назви годин для розмовного часу
  ukHours: {
    першої: 1, перша: 1, першу: 1, першій: 1, один: 1, одна: 1,
    другої: 2, друга: 2, другу: 2, другій: 2, два: 2, дві: 2,
    третьої: 3, третя: 3, третю: 3, третій: 3, три: 3,
    четвертої: 4, четверта: 4, четверту: 4, четвертій: 4, чотири: 4,
    "п’ятої": 5, "п'ятої": 5, "пʼятої": 5,
    "п’ята": 5, "п'ята": 5, "пʼята": 5,
    "п’яту": 5, "п'яту": 5, "пʼяту": 5,
    "п’ятій": 5, "п'ятій": 5, "пʼятій": 5,
    "п’ять": 5, "п'ять": 5, "пʼять": 5,
    шостої: 6, шоста: 6, шосту: 6, шостій: 6, шести: 6, шість: 6,
    сьомої: 7, сьома: 7, сьому: 7, сьомій: 7, семи: 7, сім: 7,
    восьмої: 8, восьма: 8, восьму: 8, восьмій: 8, восьми: 8, вісім: 8,
    "дев’ятої": 9, "дев'ятої": 9, "девʼятої": 9,
    "дев’ята": 9, "дев'ята": 9, "девʼята": 9,
    "дев’яту": 9, "дев'яту": 9, "девʼяту": 9,
    "дев’ятій": 9, "дев'ятій": 9, "девʼятій": 9,
    "дев’ять": 9, "дев'ять": 9, "девʼять": 9,
    десятої: 10, десята: 10, десяту: 10, десятій: 10,
    одинадцятої: 11, одинадцята: 11, одинадцяту: 11, одинадцятій: 11, одинадцять: 11,
    дванадцятої: 12, дванадцята: 12, дванадцяту: 12, дванадцятій: 12, дванадцять: 12,
    тринадцятої: 13, тринадцята: 13, тринадцяту: 13, тринадцятій: 13, тринадцять: 13,
    чотирнадцятої: 14, чотирнадцята: 14, чотирнадцяту: 14, чотирнадцятій: 14, чотирнадцять: 14,
    'п’ятнадцятої': 15, "п'ятнадцятої": 15, 'пятнадцятої': 15,
    'п’ятнадцята': 15, "п'ятнадцята": 15, 'пятнадцята': 15,
    'п’ятнадцяту': 15, "п'ятнадцяту": 15, 'пятнадцяту': 15,
    'п’ятнадцятій': 15, "п'ятнадцятій": 15, 'пятнадцятій': 15, 'п’ятнадцять': 15, "п'ятнадцять": 15,
    шістнадцятої: 16, шістнадцята: 16, шістнадцяту: 16, шістнадцятій: 16, шістнадцять: 16,
    сімнадцятої: 17, сімнадцята: 17, сімнадцяту: 17, сімнадцятій: 17, сімнадцять: 17,
    вісімнадцятої: 18, вісімнадцята: 18, вісімнадцяту: 18, вісімнадцятій: 18, вісімнадцять: 18,
    'дев’ятнадцятої': 19, "дев'ятнадцятої": 19, 'дев’ятнадцята': 19, "дев'ятнадцята": 19,
    'дев’ятнадцяту': 19, "дев'ятнадцяту": 19, 'дев’ятнадцятій': 19, "дев'ятнадцятій": 19, 'дев’ятнадцять': 19,
    двадцятої: 20, двадцята: 20, двадцяту: 20, двадцятій: 20, двадцять: 20,
    'двадцять першої': 21, 'двадцять перша': 21, 'двадцять першу': 21, 'двадцять першій': 21,
    'двадцять другої': 22, 'двадцять друга': 22, 'двадцять другу': 22, 'двадцять другій': 22,
    'двадцять третьої': 23, 'двадцять третя': 23, 'двадцять третю': 23, 'двадцять третій': 23
  },

   // Українська конструкція: "чверть на дев'яту"
parseQuarterTo(text) {
  const match = text.match(
    /(?<![\p{L}\p{N}])(?:чверть|чверт|чвер|четверть)\s+на\s+(першої|першу|другої|другу|третьої|третю|четвертої|четверту|п’ятої|п'ятої|пʼятої|п’яту|п'яту|пʼяту|шостої|шосту|сьомої|сьому|восьмої|восьму|дев’ятої|дев'ятої|девʼятої|дев’яту|дев'яту|девʼяту|десятої|десяту|одинадцятої|одинадцяту|дванадцятої|дванадцяту)(?![\p{L}\p{N}])/iu
  );

  if (!match) return null;

  // Нормалізуємо всі три варіанти апострофа
  const hourWord = match[1]
    .toLowerCase()
    .replace(/['ʼ]/g, '’');

  const targetHour = this.ukHours[hourWord];

  if (targetHour === undefined) return null;

  return {
    match: match[0],
      index: match.index,
    hour: (targetHour + 23) % 24,
    minute: 15
  };
},

  // Українські конструкції:
  // "за чверть дев'яту" = 08:45
  // "без чверті дев'яту" = 08:45
  // "чверть до восьмої" = 07:45
  // "за чверть до восьмої" = 07:45
  // Цифрові форми: "за чверть 9-та", "за чверть 9:00", "за чверть 9" = 08:45
  parseQuarterBefore(text) {
    const hourPattern =
      "(першої|першу|перша|першій|один|одна|другої|другу|друга|другій|два|дві|третьої|третю|третя|третій|три|четвертої|четверту|четверта|четвертій|чотири|п['’ʼ]ятої|п['’ʼ]яту|п['’ʼ]ята|п['’ʼ]ятій|п['’ʼ]ять|шостої|шосту|шоста|шостій|шість|сьомої|сьому|сьома|сьомій|сім|восьмої|восьму|восьма|восьмій|вісім|дев['’ʼ]ятої|дев['’ʼ]яту|дев['’ʼ]ята|дев['’ʼ]ятій|дев['’ʼ]ять|десятої|десяту|десята|десятій|десять|одинадцятої|одинадцяту|одинадцята|одинадцятій|одинадцять|дванадцятої|дванадцяту|дванадцята|дванадцятій|дванадцять)";

    const beforeMatch = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(?:без|за)\\s+(?:чверті|чверти|чверть)\\s+" +
        hourPattern +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    const toMatch = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(?:за\\s+)?(?:чверть|четверть)\\s+до\\s+" +
        hourPattern +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    const digitalMatch = text.match(
      /(?<![\p{L}\p{N}])за\s+чверть\s+(1[0-2]|[1-9])(?::00|-(?:та|тої|ої|й|а|я))?(?![\p{L}\p{N}]|:\d)/iu
    );

    const quarterBeforeDigit = text.match(
      /(?<![\p{L}\p{N}])(?:о|об|в|у)?\s*(?:чверть|четверть)\s+за\s+(1[0-2]|[1-9])(?::00|-(?:та|тої|ої|й|а|я))?(?![\p{L}\p{N}]|:\d)/iu
    );

    const quarterBeforeWord = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(?:о|об|в|у)?\\s*(?:чверть|четверть)\\s+за\\s+" +
        hourPattern +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    const withoutQuarterDigit = text.match(
      /(?<![\p{L}\p{N}])без\s+(?:чверті|чверти|чверть)\s+(1[0-2]|[1-9])(?![\p{L}\p{N}]|:\d)/iu
    );

    const match = beforeMatch || toMatch || digitalMatch || quarterBeforeDigit || quarterBeforeWord || withoutQuarterDigit;

    if (!match) return null;

    const hourToken = match[1].toLowerCase().replace(/['ʼ]/g, '’');
    const targetHour = /^\d+$/u.test(hourToken)
      ? Number(hourToken)
      : (this.ukHours[hourToken] ?? this.ukHours[hourToken.replace(/’/g, "'")]);

    if (!Number.isInteger(targetHour)) return null;

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute: 45
    };
  },

  // Українська конструкція: "чверть по восьмій" або "чверть по 12" = 08:15 / 12:15
  parseQuarterPast(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])(?:чверть|четверть)\s+по\s+(?:(першій|першої|другій|другої|третій|третьої|четвертій|четвертої|п’ятій|п'ятій|шостій|шостої|сьомій|сьомої|восьмій|восьмої|дев’ятій|дев'ятій|десятій|десятої|одинадцятій|одинадцятої|дванадцятій|дванадцятої)|(1[0-2]|[1-9])(?:-й|-та|-ій|-ої)?(?::00)?)(?![\p{L}\p{N}]|:\d)/iu
    );

    if (!match) return null;

    const hour = match[1]
      ? this.ukHours[match[1].toLowerCase()]
      : Number(match[2]);

    return {
      match: match[0],
      index: match.index,
      hour,
      minute: 15
    };
  },

  // Українська конструкція: "чверть сьомої" = 06:15
  parseQuarterGenitive(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])(?:чверть|четверть)\s+(першої|другої|третьої|четвертої|п’ятої|п'ятої|шостої|сьомої|восьмої|дев’ятої|дев'ятої|десятої|одинадцятої|дванадцятої)(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const targetHour = this.ukHours[match[1].toLowerCase()];

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute: 15
    };
  },

  // Українська конструкція: "половина восьмої" або "половина 9-ї" = 07:30 / 08:30
  parseHalfHour(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])половина\s+(?:(першої|першу|другої|другу|третьої|третю|четвертої|четверту|п’ятої|п'ятої|п’яту|п'яту|шостої|шосту|сьомої|сьому|восьмої|восьму|дев’ятої|дев'ятої|дев’яту|дев'яту|десятої|десяту|одинадцятої|одинадцяту|дванадцятої|дванадцяту)|(\d{1,2})-(?:ї|ої))(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const targetHour = match[1]
      ? this.ukHours[match[1].toLowerCase()]
      : Number(match[2]);

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute: 30
    };
  },

  // Українська конструкція: "п'ять хвилин на восьму" = 07:05
  parseMinutesOnHour(text) {
    const minuteWords = {};

    const addForms = (value, forms) => {
      for (const form of forms) {
        minuteWords[form.toLowerCase().replace(/’/g, "'")] = value;
      }
    };

    const units = {
      1: ["одна", "одну", "одні", "однієї"],
      2: ["дві", "двох"],
      3: ["три", "трьох"],
      4: ["чотири", "чотирьох"],
      5: ["п'ять", "п'яти"],
      6: ["шість", "шести"],
      7: ["сім", "семи"],
      8: ["вісім", "восьми"],
      9: ["дев'ять", "дев'яти"]
    };

    const tens = [
      { value: 20, forms: ["двадцять", "двадцяти"] },
      { value: 30, forms: ["тридцять", "тридцяти"] },
      { value: 40, forms: ["сорок", "сорока"] },
      { value: 50, forms: ["п'ятдесят", "п'ятдесяти"] }
    ];

    for (const [value, forms] of Object.entries(units)) {
      addForms(Number(value), forms);
    }

    const teens = [
      ["десять", "десяти"],
      ["одинадцять", "одинадцяти"],
      ["дванадцять", "дванадцяти"],
      ["тринадцять", "тринадцяти"],
      ["чотирнадцять", "чотирнадцяти"],
      ["п'ятнадцять", "п'ятнадцяти"],
      ["шістнадцять", "шістнадцяти"],
      ["сімнадцять", "сімнадцяти"],
      ["вісімнадцять", "вісімнадцяти"],
      ["дев'ятнадцять", "дев'ятнадцяти"]
    ];

    teens.forEach((forms, index) => addForms(index + 10, forms));

    for (const ten of tens) {
      addForms(ten.value, ten.forms);

      for (const [unit, forms] of Object.entries(units)) {
        for (const tenForm of ten.forms) {
          for (const unitForm of forms) {
            addForms(ten.value + Number(unit), [
              tenForm + " " + unitForm
            ]);
          }
        }
      }
    }

    Object.assign(minuteWords, {
      "нуль": 0,
      "ноль": 0,
      "нуль одна": 1,
      "нуль одну": 1,
      "нуль дві": 2,
      "нуль двох": 2,
      "нуль три": 3,
      "нуль чотири": 4,
      "нуль п'ять": 5,
      "нуль дев'ять": 9
    });

    const alternatives = Object.keys(minuteWords)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    const minutePattern =
      "(?:[0-9]|[1-5][0-9]|" + alternatives.join("|") + ")";

    const hourPattern =
      "(першої|першу|другої|другу|третьої|третю|четвертої|четверту|п’ятої|п'ятої|п’яту|п'яту|шостої|шосту|сьомої|сьому|восьмої|восьму|дев’ятої|дев'ятої|дев’яту|дев'яту|десятої|десяту|одинадцятої|одинадцяту|дванадцятої|дванадцяту)";

    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(" + minutePattern + ")" +
        "(?:\\s+хвилин(?:и|у)?|\\s+хвилина)?" +
        "\\s+на\\s+" + hourPattern +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) return null;

    const minuteText = match[1].toLowerCase().replace(/’/g, "'");
    const minute = minuteWords[minuteText] ?? Number(minuteText);
    const targetHour = this.ukHours[match[2].toLowerCase()];

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute
    };
  },

   // Українська конструкція: "за п'ять хвилин восьма" = 07:55
  parseMinutesBeforeHour(text) {
    const minuteWords = {};

    const addForms = (value, forms) => {
      for (const form of forms) {
        minuteWords[form.toLowerCase().replace(/’/g, "'")] = value;
      }
    };

    const units = {
      1: ["одна", "одну", "одні", "однієї"],
      2: ["дві", "двох"],
      3: ["три", "трьох"],
      4: ["чотири", "чотирьох"],
      5: ["п’ять", "п'ять", "п’яти", "п'яти"],
      6: ["шість", "шести"],
      7: ["сім", "семи"],
      8: ["вісім", "восьми"],
      9: ["дев'ять", "дев'яти"]
    };

    const tens = [
      { value: 20, forms: ["двадцять", "двадцяти"] },
      { value: 30, forms: ["тридцять", "тридцяти"] },
      { value: 40, forms: ["сорок", "сорока"] },
      { value: 50, forms: ["п'ятдесят", "п'ятдесяти"] }
    ];

    for (const [value, forms] of Object.entries(units)) {
      addForms(Number(value), forms);
    }

    const teens = [
      ["десять", "десяти"],
      ["одинадцять", "одинадцяти"],
      ["дванадцять", "дванадцяти"],
      ["тринадцять", "тринадцяти"],
      ["чотирнадцять", "чотирнадцяти"],
      ["п'ятнадцять", "п'ятнадцяти"],
      ["шістнадцять", "шістнадцяти"],
      ["сімнадцять", "сімнадцяти"],
      ["вісімнадцять", "вісімнадцяти"],
      ["дев'ятнадцять", "дев'ятнадцяти"]
    ];

    teens.forEach((forms, index) => addForms(index + 10, forms));

    for (const ten of tens) {
      addForms(ten.value, ten.forms);

      for (const [unit, forms] of Object.entries(units)) {
        for (const tenForm of ten.forms) {
          for (const unitForm of forms) {
            addForms(ten.value + Number(unit), [
              tenForm + " " + unitForm
            ]);
          }
        }
      }
    }

   const alternatives = Object.keys(minuteWords)
     .sort((a, b) => b.length - a.length)
     .map(word =>
       word
         .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
         .replace(/'/g, "['’ʼ]")
     );

    const minutePattern =
      "(?:[1-5][0-9]|[1-9]|" + alternatives.join("|") + ")";

    const hourPattern =
      "(першої|першу|перша|другої|другу|друга|третьої|третю|третя|четвертої|четверту|четверта|п’ятої|п'ятої|п’яту|п'яту|п’ята|п'ята|шостої|шосту|шоста|сьомої|сьому|сьома|восьмої|восьму|восьма|дев’ятої|дев'ятої|дев’яту|дев'яту|дев’ята|дев'ята|десятої|десяту|десята|одинадцятої|одинадцяту|одинадцята|дванадцятої|дванадцяту|дванадцята)";
    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])за\\s+(" + minutePattern + ")" +
        "(?:\\s+хвилин(?:и|у)?|\\s+хвилина)?" +
        "\\s+(" + hourPattern + ")" +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) return null;

    const minuteText = match[1].toLowerCase().replace(/’/g, "'");
    const minute = minuteWords[minuteText] ?? Number(minuteText);
    const targetHour = this.ukHours[match[2].toLowerCase()];

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute: 60 - minute
    };
  },

  // Українська конструкція: "п'ять хвилин по восьмій" = 08:05
  parseMinutesPastHour(text) {
    const minuteWords = {};

    const addForms = (value, forms) => {
      for (const form of forms) {
        minuteWords[form.toLowerCase().replace(/’/g, "'")] = value;
      }
    };

    const units = {
      1: ["одна", "одну", "одні", "однієї"],
      2: ["дві", "двох"],
      3: ["три", "трьох"],
      4: ["чотири", "чотирьох"],
      5: ["п'ять", "п'яти"],
      6: ["шість", "шести"],
      7: ["сім", "семи"],
      8: ["вісім", "восьми"],
      9: ["дев'ять", "дев'яти"]
    };

    const tens = [
      { value: 20, forms: ["двадцять", "двадцяти"] },
      { value: 30, forms: ["тридцять", "тридцяти"] },
      { value: 40, forms: ["сорок", "сорока"] },
      { value: 50, forms: ["п'ятдесят", "п'ятдесяти"] }
    ];

    for (const [value, forms] of Object.entries(units)) {
      addForms(Number(value), forms);
    }

    const teens = [
      ["десять", "десяти"],
      ["одинадцять", "одинадцяти"],
      ["дванадцять", "дванадцяти"],
      ["тринадцять", "тринадцяти"],
      ["чотирнадцять", "чотирнадцяти"],
      ["п'ятнадцять", "п'ятнадцяти"],
      ["шістнадцять", "шістнадцяти"],
      ["сімнадцять", "сімнадцяти"],
      ["вісімнадцять", "вісімнадцяти"],
      ["дев'ятнадцять", "дев'ятнадцяти"]
    ];

    teens.forEach((forms, index) => addForms(index + 10, forms));

    for (const ten of tens) {
      addForms(ten.value, ten.forms);

      for (const [unit, forms] of Object.entries(units)) {
        for (const tenForm of ten.forms) {
          for (const unitForm of forms) {
            addForms(ten.value + Number(unit), [
              tenForm + " " + unitForm
            ]);
          }
        }
      }
    }

    const alternatives = Object.keys(minuteWords)
      .sort((a, b) => b.length - a.length)
      .map(word =>
        word
          .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
          .replace(/'/g, "['’ʼ]")
      );

    const minutePattern =
      "(?:[1-5][0-9]|[1-9]|" + alternatives.join("|") + ")";

    const hourPattern =
      "(1[0-2]|[1-9]|першій|першої|другій|другої|третій|третьої|четвертій|четвертої|п['’ʼ]ятій|шостій|шостої|сьомій|сьомої|восьмій|восьмої|дев['’ʼ]ятій|десятій|десятої|одинадцятій|одинадцятої|дванадцятій|дванадцятої)";
    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(" + minutePattern + ")" +
        "(?:\\s+хвилин(?:и|у)?|\\s+хвилина)?" +
        "\\s+по\\s+(" + hourPattern + ")" +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) {
      return null;
    }

    const minuteText = match[1].toLowerCase().replace(/’/g, "'");
    const minute = minuteWords[minuteText] ?? Number(minuteText);
    const hourText = match[2].toLowerCase();
    const targetHour = /^\d+$/.test(hourText)
      ? Number(hourText)
      : this.ukHours[hourText];

    return {
      match: match[0],
      index: match.index,
      hour: targetHour,
      minute
    };
  },

  // Українська конструкція: "7 хвилин одинадцятої" = 10:07
  parseMinutesWithHourGenitive(text) {
    const minuteWords = {};

    const addForms = (value, forms) => {
      for (const form of forms) {
        minuteWords[form.toLowerCase().replace(/’/g, "'")] = value;
      }
    };

    const units = {
      1: ["одна", "одну", "одні", "однієї"],
      2: ["дві", "двох"],
      3: ["три", "трьох"],
      4: ["чотири", "чотирьох"],
      5: ["п'ять", "п'яти"],
      6: ["шість", "шести"],
      7: ["сім", "семи"],
      8: ["вісім", "восьми"],
      9: ["дев'ять", "дев'яти"]
    };

    const tens = [
      { value: 20, forms: ["двадцять", "двадцяти"] },
      { value: 30, forms: ["тридцять", "тридцяти"] },
      { value: 40, forms: ["сорок", "сорока"] },
      { value: 50, forms: ["п'ятдесят", "п'ятдесяти"] }
    ];

    for (const [value, forms] of Object.entries(units)) {
      addForms(Number(value), forms);
    }

    const teens = [
      ["десять", "десяти"],
      ["одинадцять", "одинадцяти"],
      ["дванадцять", "дванадцяти"],
      ["тринадцять", "тринадцяти"],
      ["чотирнадцять", "чотирнадцяти"],
      ["п'ятнадцять", "п'ятнадцяти"],
      ["шістнадцять", "шістнадцяти"],
      ["сімнадцять", "сімнадцяти"],
      ["вісімнадцять", "вісімнадцяти"],
      ["дев'ятнадцять", "дев'ятнадцяти"]
    ];

    teens.forEach((forms, index) => addForms(index + 10, forms));

    for (const ten of tens) {
      addForms(ten.value, ten.forms);

      for (const [unit, forms] of Object.entries(units)) {
        for (const tenForm of ten.forms) {
          for (const unitForm of forms) {
            addForms(ten.value + Number(unit), [
              tenForm + " " + unitForm
            ]);
          }
        }
      }
    }

    const alternatives = Object.keys(minuteWords)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    const minutePattern =
      "(?:[1-5][0-9]|[1-9]|" + alternatives.join("|") + ")";

    const hourPattern =
      "(першої|другої|третьої|четвертої|п’ятої|п'ятої|шостої|сьомої|восьмої|дев’ятої|дев'ятої|десятої|одинадцятої|дванадцятої)";

    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(" + minutePattern + ")" +
        "\\s+(?:хвилин(?:и|у)?|хвилина)" +
        "\\s+(" + hourPattern + ")" +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) return null;

    const minuteText = match[1].toLowerCase().replace(/’/g, "'");
    const minute = minuteWords[minuteText] ?? Number(minuteText);
    const targetHour = this.ukHours[match[2].toLowerCase()];

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute
    };
  },

  // Українська конструкція: "5 хвилин до восьмої" = 07:55
  parseMinutesToHour(text) {
    const minuteWords = {};

    const addForms = (value, forms) => {
      for (const form of forms) {
        minuteWords[form.toLowerCase().replace(/’/g, "'")] = value;
      }
    };

    const units = {
      1: ["одна", "одну", "одні", "однієї"],
      2: ["дві", "двох"],
      3: ["три", "трьох"],
      4: ["чотири", "чотирьох"],
      5: ["п'ять", "п'яти"],
      6: ["шість", "шести"],
      7: ["сім", "семи"],
      8: ["вісім", "восьми"],
      9: ["дев'ять", "дев'яти"]
    };

    const tens = [
      { value: 20, forms: ["двадцять", "двадцяти"] },
      { value: 30, forms: ["тридцять", "тридцяти"] },
      { value: 40, forms: ["сорок", "сорока"] },
      { value: 50, forms: ["п'ятдесят", "п'ятдесяти"] }
    ];

    for (const [value, forms] of Object.entries(units)) {
      addForms(Number(value), forms);
    }

    const teens = [
      ["десять", "десяти"],
      ["одинадцять", "одинадцяти"],
      ["дванадцять", "дванадцяти"],
      ["тринадцять", "тринадцяти"],
      ["чотирнадцять", "чотирнадцяти"],
      ["п'ятнадцять", "п'ятнадцяти"],
      ["шістнадцять", "шістнадцяти"],
      ["сімнадцять", "сімнадцяти"],
      ["вісімнадцять", "вісімнадцяти"],
      ["дев'ятнадцять", "дев'ятнадцяти"]
    ];

    teens.forEach((forms, index) => addForms(index + 10, forms));

    for (const ten of tens) {
      addForms(ten.value, ten.forms);

      for (const [unit, forms] of Object.entries(units)) {
        for (const tenForm of ten.forms) {
          for (const unitForm of forms) {
            addForms(ten.value + Number(unit), [
              tenForm + " " + unitForm
            ]);
          }
        }
      }
    }

    const minuteAlternatives = Object.keys(minuteWords)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    const hourAlternatives = Object.keys(this.ukHours)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    const minutePattern =
      "(?:[1-5][0-9]|[1-9]|" + minuteAlternatives.join("|") + ")";

    const hourPattern =
      "(?:" + hourAlternatives.join("|") + ")";

    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(" + minutePattern + ")" +
        "(?:\\s+хвилин(?:и|у)?|\\s+хвилина)?" +
        "\\s+до\\s+(" + hourPattern + ")" +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) return null;

    const minuteText = match[1].toLowerCase().replace(/’/g, "'");
    const minute = minuteWords[minuteText] ?? Number(minuteText);
    const targetHour = this.ukHours[match[2].toLowerCase()];

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute: 60 - minute
    };
  },

  // Українська конструкція: "без десяти хвилин восьмої" = 07:50
  parseMinutesWithoutHour(text) {
    const minuteWords = {};

    const addForms = (value, forms) => {
      for (const form of forms) {
        minuteWords[form.toLowerCase().replace(/’/g, "'")] = value;
      }
    };

    const units = {
      1: ["одна", "одну", "одні", "однієї"],
      2: ["дві", "двох"],
      3: ["три", "трьох"],
      4: ["чотири", "чотирьох"],
      5: ["п'ять", "п'яти"],
      6: ["шість", "шести"],
      7: ["сім", "семи"],
      8: ["вісім", "восьми"],
      9: ["дев'ять", "дев'яти"]
    };

    const tens = [
      { value: 20, forms: ["двадцять", "двадцяти"] },
      { value: 30, forms: ["тридцять", "тридцяти"] },
      { value: 40, forms: ["сорок", "сорока"] },
      { value: 50, forms: ["п'ятдесят", "п'ятдесяти"] }
    ];

    for (const [value, forms] of Object.entries(units)) {
      addForms(Number(value), forms);
    }

    const teens = [
      ["десять", "десяти"],
      ["одинадцять", "одинадцяти"],
      ["дванадцять", "дванадцяти"],
      ["тринадцять", "тринадцяти"],
      ["чотирнадцять", "чотирнадцяти"],
      ["п'ятнадцять", "п'ятнадцяти"],
      ["шістнадцять", "шістнадцяти"],
      ["сімнадцять", "сімнадцяти"],
      ["вісімнадцять", "вісімнадцяти"],
      ["дев'ятнадцять", "дев'ятнадцяти"]
    ];

    teens.forEach((forms, index) => addForms(index + 10, forms));

    for (const ten of tens) {
      addForms(ten.value, ten.forms);

      for (const [unit, forms] of Object.entries(units)) {
        for (const tenForm of ten.forms) {
          for (const unitForm of forms) {
            addForms(ten.value + Number(unit), [
              tenForm + " " + unitForm
            ]);
          }
        }
      }
    }

    const minuteAlternatives = Object.keys(minuteWords)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    const hourAlternatives = Object.keys(this.ukHours)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    const minutePattern =
      "(?:[1-5][0-9]|[1-9]|" + minuteAlternatives.join("|") + ")";

    const hourPattern =
      "(?:" + hourAlternatives.join("|") + ")";

    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])без\\s+(" + minutePattern + ")" +
        "(?:\\s+хвилин(?:и|у)?|\\s+хвилина)?" +
        "\\s+(" + hourPattern + ")" +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) return null;

    const minuteText = match[1].toLowerCase().replace(/’/g, "'");
    const minute = minuteWords[minuteText] ?? Number(minuteText);
    const targetHour = this.ukHours[match[2].toLowerCase()];

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute: 60 - minute
    };
  },

  // Українська конструкція: "без п'яти дев'ять" = 08:55
  parseFiveMinutesBeforeHour(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])без\s+(5|п’яти|п'яти|пяти|п’ятьох|п'ятьох)\s+(один|одна|два|дві|три|чотири|п’ять|п'ять|шість|сім|вісім|дев’ять|дев'ять|десять|одинадцять|дванадцять)(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const hours = {
      'один': 1,
      'одна': 1,
      'два': 2,
      'дві': 2,
      'три': 3,
      'чотири': 4,
      'п’ять': 5,
      "п'ять": 5,
      'шість': 6,
      'сім': 7,
      'вісім': 8,
      'дев’ять': 9,
      "дев'ять": 9,
      'десять': 10,
      'одинадцять': 11,
      'дванадцять': 12
    };

    const targetHour = hours[match[2].toLowerCase()];

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute: 55
    };
  },

  // Скорочена українська форма: "за 5:10" = 09:55
  parseShortColonTime(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])за\s+(5|10|15|20|25|30|35|40|45|50|55):([1-9]|1[0-2])(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    return {
      match: match[0],
      index: match.index,
      hour: (Number(match[2]) + 23) % 24,
      minute: 60 - Number(match[1])
    };
  },

  // Українська форма: "половина 11:00" = 10:30
  parseHalfDigitalTime(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])половина\s+(1[0-2]|[1-9])(?:-(?:ї|ої))?(?::00)?(?![\p{L}\p{N}]|:\d)/iu
    );

    if (!match) return null;

    return {
      match: match[0],
      index: match.index,
      hour: (Number(match[1]) + 23) % 24,
      minute: 30
    };
  },

  // Український цифровий час із порядковим закінченням: «о 7-й»
  // Період доби розпізнається окремо через parseDayPeriods().
  parseOrdinalTime(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])(?:о|об|на|в|у)\s*(1[0-2]|[1-9])-(?:й|го|ий|а|я|ої)(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    return {
      match: match[0],
      index: match.index,
      hour: Number(match[1]),
      minute: 0
    };
  },

  // Український час без хвилин:
  // «о 8», «о восьмій», «о восьмій годині».
  // Конструкція з «годин» дозволяється лише за наявності команди нагадування.
  parseHourOnlyTime(text) {
    if (typeof text !== 'string') return null;

    const hasReminderCommand = this.commands.some(command =>
      text.toLowerCase().includes(command.toLowerCase())
    );

    const hourAlternatives = Object.keys(this.ukHours)
      .sort((a, b) => b.length - a.length)
      .map(word =>
        word
          .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          .replace(/['’ʼ]/g, "['’ʼ]")
      );

    const hourPattern =
      `(?:\\d{1,2}|${hourAlternatives.join('|')})`;

    const regex = new RegExp(
      `(?<![\\p{L}\\p{N}])(?:о|об|на|в|у)\\s*(${hourPattern})` +
      `(?:\\s+(годин(?:і|у|а|и)?))?` +
      `(?![\\p{L}\\p{N}]|:\\d)`,
      'iu'
    );

    const match = regex.exec(text);
    if (!match) return null;

    // «в 8 годин» без команди нагадування — неоднозначно.
    if (/\s+годин(?![\p{L}])/iu.test(match[0]) && !hasReminderCommand) {
      return null;
    }

    const hourText = match[1].toLowerCase();
    const hour = /^\d+$/u.test(hourText)
      ? Number(hourText)
      : this.ukHours[hourText];

    if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
      return null;
    }

    return {
      match: match[0],
      index: match.index,
      hour,
      minute: 0
    };
  },
  
  // Український відносний час: "через 21:00 і 25 хвилин"
  parseDigitalHoursAndMinutes(text) {
    const units = {
      1: ['один', 'одна', 'одну'],
      2: ['два', 'дві'],
      3: ['три'],
      4: ['чотири'],
      5: ['п’ять', "п'ять"],
      6: ['шість'],
      7: ['сім'],
      8: ['вісім'],
      9: ['дев’ять', "дев'ять"]
    };

    const tens = {
      20: ['двадцять'],
      30: ['тридцять'],
      40: ['сорок'],
      50: ['п’ятдесят', "п'ятдесят"]
    };

    const amounts = {
      один: 1, одна: 1, одну: 1,
      два: 2, дві: 2,
      три: 3, чотири: 4,
      'п’ять': 5, "п'ять": 5,
      шість: 6, сім: 7,
      вісім: 8,
      'дев’ять': 9, "дев'ять": 9,
      десять: 10, одинадцять: 11,
      дванадцять: 12, тринадцять: 13,
      чотирнадцять: 14,
      'п’ятнадцять': 15, "п'ятнадцять": 15,
      шістнадцять: 16, сімнадцять: 17,
      вісімнадцять: 18,
      'дев’ятнадцять': 19, "дев'ятнадцять": 19
    };

    for (const [ten, words] of Object.entries(tens)) {
      for (const tenWord of words) {
        amounts[tenWord] = Number(ten);

        for (const [unit, forms] of Object.entries(units)) {
          for (const unitWord of forms) {
            amounts[`${tenWord} ${unitWord}`] =
              Number(ten) + Number(unit);
          }
        }
      }
    }

    const wordsPattern = Object.keys(amounts)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|");

    const minutesPattern = `(?:${wordsPattern}|\\d{1,2})`;

    const match = text.match(
      new RegExp(
        '(?<![\\p{L}\\p{N}])через\\s+(1[0-9]|2[0-3]|[1-9]):00\\s+і\\s+(' +
        minutesPattern +
        ")(?:\\s+хвилин(?:а|у|и)?)?(?![\\p{L}\\p{N}])",
        'iu'
      )
    );

    if (!match) return null;

    const hours = Number(match[1]);
    const minuteText = match[2].toLowerCase();

    const minutes = /^\d+$/.test(minuteText)
      ? Number(minuteText)
      : amounts[minuteText];

    if (!Number.isInteger(minutes) || minutes < 0 || minutes > 59) {
      return null;
    }

    return {
      match: match[0],
      index: match.index,
      hours,
      minutes
    };
  },

  // Український складений відносний час:
  // "через дві години і п'ять хвилин"
  parseHoursAndMinutes(text) {
    const units = {
      1: ['один', 'одна', 'одну', 'одне'],
      2: ['два', 'дві'],
      3: ['три'],
      4: ['чотири'],
      5: ['п’ять', "п'ять"],
      6: ['шість'],
      7: ['сім'],
      8: ['вісім'],
      9: ['дев’ять', "дев'ять"]
    };

    const amounts = {
      один: 1, одна: 1, одну: 1, одне: 1,
      два: 2, дві: 2,
      три: 3, чотири: 4,
      'п’ять': 5, "п'ять": 5,
      шість: 6, сім: 7,
      вісім: 8,
      'дев’ять': 9, "дев'ять": 9,
      десять: 10,
      одинадцять: 11,
      дванадцять: 12,
      тринадцять: 13,
      чотирнадцять: 14,
      'п’ятнадцять': 15, "п'ятнадцять": 15,
      шістнадцять: 16,
      сімнадцять: 17,
      вісімнадцять: 18,
      'дев’ятнадцять': 19, "дев'ятнадцять": 19,
      двадцять: 20,
      тридцять: 30,
      сорок: 40,
      'п’ятдесят': 50,
      "п'ятдесят": 50
    };

    const tens = {
      20: ['двадцять'],
      30: ['тридцять'],
      40: ['сорок'],
      50: ['п’ятдесят', "п'ятдесят"]
    };

    for (const [ten, words] of Object.entries(tens)) {
      for (const tenWord of words) {
        for (const [unit, forms] of Object.entries(units)) {
          for (const unitWord of forms) {
            amounts[`${tenWord} ${unitWord}`] =
              Number(ten) + Number(unit);
          }
        }
      }
    }

    const wordsPattern = Object.keys(amounts)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|');

    const match = text.match(
      new RegExp(
        '(?<![\\p{L}\\p{N}])(?:через\\s+)?(' +
        wordsPattern +
        '|\\d{1,2})\\s+годин(?:у|и)?\\s+(?:і\\s+)?(' +
        wordsPattern +
        '|\\d{1,2})(?:\\s+хвилин(?:у|и)?)?(?![\\p{L}\\p{N}])',
        'iu'
      )
    );

    if (!match) return null;

    const hoursText = match[1].toLowerCase();
    const minutesText = match[2].toLowerCase();

    const hours = /^\d+$/.test(hoursText)
      ? Number(hoursText)
      : amounts[hoursText];

    const minutes = /^\d+$/.test(minutesText)
      ? Number(minutesText)
      : amounts[minutesText];

    if (
      !Number.isInteger(hours) ||
      hours < 1 ||
      hours > 23 ||
      !Number.isInteger(minutes) ||
      minutes < 0 ||
      minutes > 59
    ) {
      return null;
    }

    return {
      match: match[0],
      index: match.index,
      hours,
      minutes
    };
  },

  // Українська цифрова конструкція: "за 5 хвилин 10" = 09:55
  // "без десяти хвилин 8" = 07:50
  parseMinutesBeforeDigitalHour(text) {
    const minuteWords = {};

    const addForms = (value, forms) => {
      for (const form of forms) {
        minuteWords[form.toLowerCase().replace(/’/g, "'")] = value;
      }
    };

    const units = {
      1: ["одна", "одну", "одні", "однієї"],
      2: ["дві", "двох"],
      3: ["три", "трьох"],
      4: ["чотири", "чотирьох"],
      5: ["п'ять", "п'яти"],
      6: ["шість", "шести"],
      7: ["сім", "семи"],
      8: ["вісім", "восьми"],
      9: ["дев'ять", "дев'яти"]
    };

    const tens = [
      { value: 20, forms: ["двадцять", "двадцяти"] },
      { value: 30, forms: ["тридцять", "тридцяти"] },
      { value: 40, forms: ["сорок", "сорока"] },
      { value: 50, forms: ["п'ятдесят", "п'ятдесяти"] }
    ];

    for (const [value, forms] of Object.entries(units)) {
      addForms(Number(value), forms);
    }

    const teens = [
      ["десять", "десяти"],
      ["одинадцять", "одинадцяти"],
      ["дванадцять", "дванадцяти"],
      ["тринадцять", "тринадцяти"],
      ["чотирнадцять", "чотирнадцяти"],
      ["п'ятнадцять", "п'ятнадцяти"],
      ["шістнадцять", "шістнадцяти"],
      ["сімнадцять", "сімнадцяти"],
      ["вісімнадцять", "вісімнадцяти"],
      ["дев'ятнадцять", "дев'ятнадцяти"]
    ];

    teens.forEach((forms, index) => addForms(index + 10, forms));

    for (const ten of tens) {
      addForms(ten.value, ten.forms);

      for (const [unit, forms] of Object.entries(units)) {
        for (const tenForm of ten.forms) {
          for (const unitForm of forms) {
            addForms(ten.value + Number(unit), [
              tenForm + " " + unitForm
            ]);
          }
        }
      }
    }

    const minuteAlternatives = Object.keys(minuteWords)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    const minutePattern =
      "(?:[1-5][0-9]|[1-9]|" + minuteAlternatives.join("|") + ")";

    const hourAlternatives = Object.keys(this.ukHours)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    const hourPattern =
      "(?:1[0-2]|[1-9]|" + hourAlternatives.join("|") + ")";

    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(?:за|без)\\s+(" + minutePattern + ")" +
        "(?:\\s+хвилин(?:и|у)?|\\s+хвилина)?" +
        "\\s+(" + hourPattern + ")" +
        "(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) return null;

    const minuteText = match[1].toLowerCase().replace(/’/g, "'");
    const minute = minuteWords[minuteText] ?? Number(minuteText);
    const hourText = match[2].toLowerCase().replace(/’/g, "'");
    const targetHour = this.ukHours[hourText] ?? Number(hourText);

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute: 60 - minute
    };
  },

  // Український відносний час:
  // "через годину сорок", "через одну годину 40"
  parseHourAndMinutes(text) {
    const amounts = {
      один: 1, одна: 1, одну: 1,
      два: 2, дві: 2,
      три: 3, чотири: 4,
      "п'ять": 5, "п’ять": 5,
      шість: 6, сім: 7, вісім: 8,
      "дев'ять": 9, "дев’ять": 9,
      десять: 10,
      одинадцять: 11,
      дванадцять: 12,
      тринадцять: 13,
      чотирнадцять: 14,
      "п'ятнадцять": 15, "п’ятнадцять": 15,
      шістнадцять: 16,
      сімнадцять: 17,
      вісімнадцять: 18,
      "дев'ятнадцять": 19, "дев’ятнадцять": 19,
      двадцять: 20,
      тридцять: 30,
      сорок: 40,
      "п'ятдесят": 50,
      "п’ятдесят": 50
    };

    const units = {
      1: ["один", "одна", "одну"],
      2: ["два", "дві"],
      3: ["три"],
      4: ["чотири"],
      5: ["п'ять", "п’ять"],
      6: ["шість"],
      7: ["сім"],
      8: ["вісім"],
      9: ["дев'ять", "дев’ять"]
    };

    for (const [ten, tenWord] of [
      [20, "двадцять"],
      [30, "тридцять"],
      [40, "сорок"],
      [50, "п'ятдесят"]
    ]) {
      for (const [unit, forms] of Object.entries(units)) {
        for (const form of forms) {
          amounts[`${tenWord} ${form}`] = ten + Number(unit);
        }
      }
    }

    const wordsPattern = Object.keys(amounts)
      .sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|");

    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])через\\s+(?:одну\\s+)?годину\\s+(" +
        wordsPattern +
        "|\\d{1,2})(?:\\s+хвилин(?:а|у|и)?)?(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) return null;

    const minutesText = match[1].toLowerCase();
    const minutes = /^\d+$/.test(minutesText)
      ? Number(minutesText)
      : amounts[minutesText];

    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 59) {
      return null;
    }

    return {
      match: match[0],
      index: match.index,
      hours: 1,
      minutes
    };
  },

  // Український цифровий час зі словесними хвилинами:
  // "о 7 п'ятнадцять", "о 8 годині двадцять п'ять хвилин"
  parseDigitalHourWithSpokenMinutes(text) {
    const minuteWords = {};

    const addForms = (value, forms) => {
      for (const form of forms) {
        minuteWords[form.toLowerCase().replace(/’/g, "'")] = value;
      }
    };

    const units = {
      1: ["одна", "одну", "однієї"],
      2: ["дві", "двох"],
      3: ["три", "трьох"],
      4: ["чотири", "чотирьох"],
      5: ["п'ять", "п'яти"],
      6: ["шість", "шести"],
      7: ["сім", "семи"],
      8: ["вісім", "восьми"],
      9: ["дев'ять", "дев'яти"]
    };

    const teens = [
      ["десять", "десяти"],
      ["одинадцять", "одинадцяти"],
      ["дванадцять", "дванадцяти"],
      ["тринадцять", "тринадцяти"],
      ["чотирнадцять", "чотирнадцяти"],
      ["п'ятнадцять", "п'ятнадцяти"],
      ["шістнадцять", "шістнадцяти"],
      ["сімнадцять", "сімнадцяти"],
      ["вісімнадцять", "вісімнадцяти"],
      ["дев'ятнадцять", "дев'ятнадцяти"]
    ];

    const tens = [
      { value: 20, forms: ["двадцять", "двадцяти"] },
      { value: 30, forms: ["тридцять", "тридцяти"] },
      { value: 40, forms: ["сорок", "сорока"] },
      { value: 50, forms: ["п'ятдесят", "п'ятдесяти"] }
    ];

    for (const [value, forms] of Object.entries(units)) {
      addForms(Number(value), forms);
    }

    teens.forEach((forms, index) => {
      addForms(index + 10, forms);
    });

    for (const ten of tens) {
      addForms(ten.value, ten.forms);

      for (const [unit, forms] of Object.entries(units)) {
        for (const tenForm of ten.forms) {
          for (const unitForm of forms) {
            addForms(
              ten.value + Number(unit),
              [tenForm + " " + unitForm]
            );
          }
        }
      }
    }

    Object.assign(minuteWords, {
      "нуль": 0,
      "нуль одна": 1,
      "нуль одну": 1,
      "нуль дві": 2,
      "нуль двох": 2,
      "нуль три": 3,
      "нуль чотири": 4,
      "нуль п'ять": 5,
      "нуль дев'ять": 9
    });

    const minuteAlternatives = Object.keys(minuteWords)
      .sort((a, b) => b.length - a.length)
      .map(word =>
        word
          .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
          .replace(/'/g, "['’]")
      );

    const minutePattern = minuteAlternatives.join("|");

    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(?:о|об|на|в|у)\\s*(\\d{1,2})" +
        "(?:\\s+годин(?:і|у|а|и)?)?\\s+(" +
        minutePattern +
        ")(?:\\s+хвилин(?:а|у|и)?)?(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) return null;

    const hour = Number(match[1]);
    const minuteText = match[2].toLowerCase().replace(/’/g, "'");
    const minute = minuteWords[minuteText] ?? Number(minuteText);

    if (
      !Number.isInteger(hour) ||
      hour < 0 ||
      hour > 23 ||
      !Number.isInteger(minute) ||
      minute < 0 ||
      minute > 59
    ) {
      return null;
    }

    return {
      match: match[0],
      index: match.index,
      hour,
      minute
    };
  },

  // Український час: "о восьмій двадцять п'ять" = 08:25
  // Також підтримує "о восьмій нуль п'ять" = 08:05
  parseHourWithSpokenMinutes(text) {
    const minuteWords = {};

    const addForms = (value, forms) => {
      for (const form of forms) {
        minuteWords[form.toLowerCase().replace(/’/g, "'")] = value;
      }
    };

    const units = {
      1: ["одна", "одну", "однієї"],
      2: ["дві", "двох"],
      3: ["три", "трьох"],
      4: ["чотири", "чотирьох"],
      5: ["п'ять", "п'яти"],
      6: ["шість", "шести"],
      7: ["сім", "семи"],
      8: ["вісім", "восьми"],
      9: ["дев'ять", "дев'яти"]
    };

    const teens = [
      ["десять", "десяти"],
      ["одинадцять", "одинадцяти"],
      ["дванадцять", "дванадцяти"],
      ["тринадцять", "тринадцяти"],
      ["чотирнадцять", "чотирнадцяти"],
      ["п'ятнадцять", "п'ятнадцяти"],
      ["шістнадцять", "шістнадцяти"],
      ["сімнадцять", "сімнадцяти"],
      ["вісімнадцять", "вісімнадцяти"],
      ["дев'ятнадцять", "дев'ятнадцяти"]
    ];

    const tens = [
      { value: 20, forms: ["двадцять", "двадцяти"] },
      { value: 30, forms: ["тридцять", "тридцяти"] },
      { value: 40, forms: ["сорок", "сорока"] },
      { value: 50, forms: ["п'ятдесят", "п'ятдесяти"] }
    ];

    // Окремі хвилини від 1 до 9
    for (const [value, forms] of Object.entries(units)) {
      addForms(Number(value), forms);
    }

    // Хвилини від 10 до 19
    teens.forEach((forms, index) => {
      addForms(index + 10, forms);
    });

    // Десятки та складені числа від 21 до 59
    for (const ten of tens) {
      addForms(ten.value, ten.forms);

      for (const [unit, forms] of Object.entries(units)) {
        for (const tenForm of ten.forms) {
          for (const unitForm of forms) {
            addForms(
              ten.value + Number(unit),
              [tenForm + " " + unitForm]
            );
          }
        }
      }
    }

    // Нульові хвилини та вимовлені цифри
    Object.assign(minuteWords, {
      "нуль": 0,
      "нуль одна": 1,
      "нуль одну": 1,
      "нуль дві": 2,
      "нуль двох": 2,
      "нуль три": 3,
      "нуль чотири": 4,
      "нуль п'ять": 5,
      "нуль дев'ять": 9
    });

    const hourAlternatives = Object.keys(this.ukHours)
      .sort((a, b) => b.length - a.length)
      .map(word =>
        word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      );

    const minuteAlternatives = Object.keys(minuteWords)
      .sort((a, b) => b.length - a.length)
      .map(word =>
        word
          .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
          .replace(/'/g, "['’]")
      );

    const match = text.match(
      new RegExp(
        "(?<![\\p{L}\\p{N}])(?:о\\s+)?(" +
        hourAlternatives.join("|") +
        ")\\s+(" +
        minuteAlternatives.join("|") +
        ")(?![\\p{L}\\p{N}])",
        "iu"
      )
    );

    if (!match) return null;

    const hour = this.ukHours[match[1].toLowerCase()];

    const minuteText = match[2]
      .toLowerCase()
      .replace(/’/g, "'");

    const minute = minuteWords[minuteText];

    if (
      !Number.isFinite(hour) ||
      !Number.isFinite(minute) ||
      minute < 0 ||
      minute > 59
    ) {
      return null;
    }

    return {
      match: match[0],
      index: match.index,
      hour,
      minute
    };
  },


  // Відносні календарні дні: мовні числівники та одиниці залишаються локальними.
  // Відносні календарні тижні: локальні числівники, одиниці та граматика.
  parseRelativeWeeks(text) {
    if (typeof text !== 'string') return null;

    const nextMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:наступного\s+тижня|на\s+наступному\s+тижні|наступний\s+тиждень)(?![\p{L}\p{N}])`, 'iu'));
    if (nextMatch) return { match: nextMatch[0], index: nextMatch.index, weeks: 1 };

    const fractionalMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:через|за))\s+((?:півтора|півтори|один\s+з\s+половиною|одна\s+з\s+половиною|два\s+з\s+половиною|дві\s+з\s+половиною))\s+(?:(?:тиждень|тижня|тижні|тижнів|неділю|неділі))(?![\p{L}\p{N}])`, 'iu'));
    if (fractionalMatch) {
      const phrase = fractionalMatch[1].toLocaleLowerCase('uk-UA');
      const oneAndHalf = /(?:півтора|півтори|полтора|полторы|anderthalb|anderthalbe|eineinhalb|one\s+and\s+a?\s*half|un\s+et\s+demi|une\s+et\s+demie|uno\s+e\s+mezzo|una\s+e\s+mezza|półtora|półtorej|uno\s+y\s+medio|una\s+y\s+media)/iu.test(phrase);
      return { match: fractionalMatch[0], index: fractionalMatch.index, weeks: oneAndHalf ? 1.5 : 2.5 };
    }

    const regex = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:через|за)\s+(один|одна|одну|два|дві|три|1|2|3)\s+(?:тиждень|тижня|тижні|тижнів|неділю|неділі)(?![\p{L}\p{N}])`, 'iu');
    const match = text.match(regex);
    if (!match) return null;
    const word = match[1].toLocaleLowerCase('uk-UA');
    const values = {'один': 1, 'одна': 1, 'одну': 1, 'два': 2, 'дві': 2, 'три': 3, '1': 1, '2': 2, '3': 3};
    const weeks = values[word];
    if (!Number.isInteger(weeks) || weeks < 1 || weeks > 3) return null;
    return { match: match[0],
      index: match.index, weeks };
  },

  parseRelativeDays(text) {
    if (typeof text !== 'string') return null;
    const numbers = Object.freeze({
      "один": 1,
      "одна": 1,
      "одну": 1,
      "одного": 1,
      "два": 2,
      "дві": 2,
      "двое": 2,
      "двоє": 2,
      "три": 3,
      "троє": 3,
      "трое": 3,
      "чотири": 4,
      "п’ять": 5,
      "п'ять": 5,
      "шість": 6,
      "сім": 7,
      "вісім": 8,
      "дев’ять": 9,
      "девять": 9,
      "десять": 10,
      "одинадцять": 11,
      "дванадцять": 12,
      "тринадцять": 13,
      "чотирнадцять": 14,
      "п’ятнадцять": 15,
      "п'ятнадцять": 15,
      "шістнадцять": 16,
      "сімнадцять": 17,
      "вісімнадцять": 18,
      "дев’ятнадцять": 19,
      "дев'ятнадцять": 19,
      "двадцять": 20,
      "двадцять один": 21,
      "двадцять два": 22,
      "двадцять три": 23,
      "двадцять чотири": 24,
      "двадцять п'ять": 25,
      "двадцять п’ять": 25,
      "двадцять шість": 26,
      "двадцять сім": 27,
      "двадцять вісім": 28,
      "двадцять дев’ять": 29,
      "тридцять": 30,
      "тридцять один": 31
    });
    const numberPattern = String.raw`(?:двадцять\s+дев’ять|двадцять\s+чотири|двадцять\s+п'ять|двадцять\s+п’ять|двадцять\s+шість|двадцять\s+вісім|дев’ятнадцять|дев'ятнадцять|двадцять\s+один|тридцять\s+один|чотирнадцять|вісімнадцять|двадцять\s+два|двадцять\s+три|двадцять\s+сім|п’ятнадцять|п'ятнадцять|шістнадцять|одинадцять|дванадцять|тринадцять|сімнадцять|двадцять|тридцять|дев’ять|одного|чотири|девять|десять|п’ять|п'ять|шість|вісім|один|одна|одну|двое|двоє|троє|трое|два|дві|три|сім|\d{1,2})`;
    const unitPattern = String.raw`(?:день|дня|дні|днів|доба|добу|доби|діб)`;
    const prefixPattern = String.raw`(?:через)`;
    const regex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(?:(${numberPattern})\s+)?(${unitPattern})(?![\p{L}\p{N}])`,
      'iu'
    );
    const match = text.match(regex);
    if (!match) return null;
    const numberText = (match[1] || '1').toLocaleLowerCase('uk-UA');
    const days = /^\d{1,2}$/u.test(numberText) ? Number(numberText) : numbers[numberText];
    if (!Number.isInteger(days) || days < 1 || days > 31) return null;
    return { match: match[0],
      index: match.index, days };
  },


  // Відносні календарні місяці: локальні прийменники, числівники та форми одиниць.
  parseRelativeMonths(text) {
    if (typeof text !== 'string') return null;
    const nextRegex = /(?<![\p{L}\p{N}])(?:наступного\s+місяця|наступний\s+місяць)(?![\p{L}\p{N}])/iu;
    const nextMatch = text.match(nextRegex);
    const numberPattern = String.raw`(?:один|одна|одну|два|дві|три|чотири|п’ять|п'ять|шість|сім|вісім|дев’ять|девять|десять|одинадцять|дванадцять|тринадцять|чотирнадцять|п’ятнадцять|п'ятнадцять|шістнадцять|сімнадцять|вісімнадцять|дев’ятнадцять|двадцять|тридцять|\d{1,2})`;
    const unitPattern = String.raw`(?:місяць|місяця|місяці|місяців)`;
    const prefixPattern = String.raw`(?:через)`;
    const relativeRegex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(${numberPattern})\s+${unitPattern}(?![\p{L}\p{N}])`,
      'iu'
    );
    const relativeMatch = text.match(relativeRegex);
    let match = nextMatch || relativeMatch;
    if (!match) return null;

    let months = 1;
    if (relativeMatch && match === relativeMatch) {
      const token = relativeMatch[1].toLocaleLowerCase('uk-UA');
      const values = {
        'один':1,'одна':1,'одну':1,'два':2,'дві':2,'три':3,'чотири':4,'п’ять':5,"п'ять":5,'шість':6,'сім':7,'вісім':8,'дев’ять':9,'девять':9,'десять':10,'одинадцять':11,'дванадцять':12
      };
      months = /^\d{1,2}$/u.test(token) ? Number(token) : values[token];
      if (!Number.isInteger(months) || months < 1 || months > 31) return null;
    }

    // Необов'язковий конкретний день у цільовому місяці.
    const tail = text.slice(match.index + match[0].length);
    const dayMatch = tail.match(/^\s+(?:(?:on\s+the|am|le|il|el|w\s+dniu)\s*)?(\d{1,2})(?:st|nd|rd|th|er|e|º|°|-го)?(?:\s+(?:числа|Tag|day|jour|giorno|día|dniu))?/iu);
    if (dayMatch) {
      const day = Number(dayMatch[1]);
      if (day < 1 || day > 31) return null;
      return { match: match[0] + dayMatch[0], index: match.index, months, day, mode: 'explicitDay' };
    }
    return { match: match[0], index: match.index, months, mode: nextMatch && match === nextMatch ? 'firstDay' : 'preserveDay' };
  },

  // Розпізнавання української частини доби. Саме слово не змінює годину
  // автоматично: перетворення виконується лише разом із знайденим часом.
  parseDayPeriod(text) {
    if (typeof text !== 'string') return null;
    const pattern = /(?<![\p{L}\p{N}])(?<period>до\s+обіду|після\s+обіду|після\s+обіда|пополудні|ранку|ранком|вранці|зранку|уранці|вдень|дня|днем|вечора|вечір|увечері|ввечері|вечором|ночі|вночі|уночі|в\s+ночі|опівночі|опівдні|обід|обідом|обіді)(?![\p{L}\p{N}])/iu.exec(text);
    if (!pattern) return null;
    const token = pattern.groups.period.toLocaleLowerCase('uk-UA');
    let period = 'day';
    if (/ранк|вранці|зранку|уранці/u.test(token)) period = 'morning';
    else if (/після\s+обіду|після\s+обіда|пополудні|вдень|дня|днем|опівдні|обід/u.test(token)) period = 'afternoon';
    else if (/вечер|вечір|вечор/u.test(token)) period = 'evening';
    else if (/ніч|ноч|опівночі/u.test(token)) period = 'night';
    else if (/до\s+обіду/u.test(token)) period = 'morning';
    return { match: pattern[0], index: pattern.index, period };
  },

  // Розпізнає всі українські маркери частини доби.
  // Повертає збіги з точними позиціями в початковому тексті.
  parseDayPeriods(text) {
    if (typeof text !== 'string') return [];

    const regex =
      /(?<![\p{L}\p{N}])(?:після\s+обіду|після\s+обіда|до\s+обіду|пополудні|опівночі|опівдні|уранці|зранку|вранці|увечері|ввечері|вечором|вечора|вечір|ранком|ранку|вдень|днем|ночі|вночі|уночі|в\s+ночі|обідом|обіді|обід)(?![\p{L}\p{N}])/giu;

    const results = [];

    for (const match of text.matchAll(regex)) {
      const token = match[0].toLocaleLowerCase('uk-UA');

      let category;
      let kind = 'period';

      if (['опівдні', 'обід', 'обідом', 'обіді'].includes(token)) {
        category = 'noon';
        kind = 'exact';
      } else if (token === 'опівночі') {
        category = 'midnight';
        kind = 'exact';
      } else if (/до\s+обіду/u.test(token)) {
        category = 'before_noon';
      } else if (/ранк|вранці|зранку|уранці/u.test(token)) {
        category = 'morning';
      } else if (/після\s+обіду|після\s+обіда|пополудні|вдень|дня|днем/u.test(token)) {
        category = 'afternoon';
      } else if (/вечер|вечір|вечор/u.test(token)) {
        category = 'evening';
      } else if (/ніч|ноч/u.test(token)) {
        category = 'night';
      }

      if (!category) continue;

      results.push({
        match: match[0],
        index: match.index,
        end: match.index + match[0].length,
        token,
        category,
        kind
      });
    }

    // «дня» розпізнається як період лише після конкретного часу:
    // «о восьмій дня», «о 8 дня», «о 18:00 дня».
    const clockTime = this.parseAbsoluteTime(text);

    const clockEnds = [];

    // Часи, які вже розпізнає основний парсер.
    if (clockTime) {
      clockEnds.push(clockTime.end);
    }

    // Окремо підтримуємо годину без хвилин:
    // цифрову («о 8») та словесну («о восьмій»).
    const hourAlternatives = Object.keys(this.ukHours)
      .sort((a, b) => b.length - a.length)
      .map(word =>
        word
          .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          .replace(/['’ʼ]/g, "['’ʼ]")
      );

    const hourPattern =
      `(?:\\d{1,2}|${hourAlternatives.join('|')})`;

    const spokenHourRegex = new RegExp(
      `(?<![\\p{L}\\p{N}])(?:о|об|на|в|у)\\s*${hourPattern}` +
      `(?:\\s+годин(?:і|у|а|и)?)?` +
      `(?![\\p{L}\\p{N}])`,
      'giu'
    );

    for (const match of text.matchAll(spokenHourRegex)) {
      clockEnds.push(match.index + match[0].length);
    }

    for (const match of text.matchAll(
      /(?<![\p{L}\p{N}])дня(?![\p{L}\p{N}])/giu
    )) {
      const hasClockImmediatelyBefore = clockEnds.some(end =>
        text.slice(end, match.index).trim() === ''
      );

      if (!hasClockImmediatelyBefore) continue;

      results.push({
        match: match[0],
        index: match.index,
        end: match.index + match[0].length,
        token: 'дня',
        category: 'afternoon',
        kind: 'period'
      });
    }
    // Повертаємо маркери в порядку їх появи в початковому тексті.
    results.sort((a, b) => a.index - b.index);

    return results;
  },

  // Перетворення години з урахуванням явно названої частини доби.
  applyDayPeriod(hour, period) {
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) return null;
    if (!period || period === 'day') return hour;
    if (period === 'morning') return hour === 12 ? 0 : hour;
    if (period === 'afternoon' || period === 'evening') {
      if (hour === 12) return 12;
      return hour < 12 ? hour + 12 : hour;
    }
    if (period === 'night') {
      if (hour === 12 || hour === 0) return 0;
      return hour >= 1 && hour <= 5 ? hour : hour;
    }
    return hour;
  },

  // Єдина точка входу для абсолютного українського часу.
  // Повертає базовий час без застосування періоду доби.
  parseAbsoluteTime(text) {
    if (typeof text !== 'string') return null;

  // Якщо це розпізнана відносна цифрова тривалість,
  // абсолютний парсер не повинен шукати час усередині неї.
  if (this.parseDigitalHoursAndMinutes(text)) return null;
    
    const methods = [
      'parseHalfTo', 'parseQuarterTo', 'parseQuarterBefore', 'parseQuarterPast',
      'parseQuarterGenitive', 'parseHalfHour', 'parseMinutesOnHour',
      'parseMinutesBeforeHour', 'parseMinutesPastHour', 'parseMinutesWithHourGenitive',
      'parseMinutesToHour', 'parseMinutesWithoutHour', 'parseFiveMinutesBeforeHour',
      'parseShortColonTime', 'parseHalfDigitalTime', 'parseOrdinalTime',
      'parseDigitalHoursAndMinutes', 'parseHoursAndMinutes',
      'parseMinutesBeforeDigitalHour', 'parseHourAndMinutes',
      'parseDigitalHourWithSpokenMinutes', 'parseHourWithSpokenMinutes',
      'parseHourOnlyTime'
    ];

    let best = null;

    const digital = /(?<![\p{L}\p{N}])(?:о|об|на|в|у)?\s*(\d{1,2}):(\d{2})(?![\p{L}\p{N}])/iu.exec(text);

    if (
      digital &&
      !/(?:^|\s)через\s*$/iu.test(text.slice(0, digital.index))
    ) {
      const hour = Number(digital[1]);
      const minute = Number(digital[2]);

      if (hour <= 23 && minute <= 59) {
        best = {
          match: digital[0],
          index: digital.index,
          hour,
          minute,
          method: 'digitalClock'
        };
      }
    }

    for (const method of methods) {
      const candidate = this[method]?.(text);

      if (
        !candidate ||
        typeof candidate.match !== 'string' ||
        !Number.isInteger(candidate.hour) ||
        !Number.isInteger(candidate.minute)
      ) continue;

      if (
        candidate.hour < 0 ||
        candidate.hour > 23 ||
        candidate.minute < 0 ||
        candidate.minute > 59
      ) continue;

      const candidateIndex = Number.isInteger(candidate.index)
        ? candidate.index
        : text.indexOf(candidate.match);

      if (candidateIndex < 0) continue;

      const bestIndex = best
        ? (Number.isInteger(best.index) ? best.index : text.indexOf(best.match))
        : Infinity;

      if (!best || candidateIndex < bestIndex) {
        best = {
          ...candidate,
          index: candidateIndex,
          method
        };
      }
    }

    if (!best) return null;

    const index = Number.isInteger(best.index)
      ? best.index
      : text.indexOf(best.match);

    if (index < 0) return null;

    const match = text.slice(index, index + best.match.length);
    const end = index + match.length;

    return {
      type: 'clockTime',
      match,
      index,
      end,
      value: {
        hour: best.hour,
        minute: best.minute
      },
      method: best.method
    };
  },

  /** Parse locale-specific relative year expressions. */
  parseRelativeYears(text) {
    if (typeof text !== 'string') return null;
    const nextYear = /(?<![\p{L}\p{N}])(?:наступного\s+року|наступний\s+рік)(?![\p{L}\p{N}])/iu.exec(text);
    if (nextYear) return { match: nextYear[0], index: nextYear.index, years: 1 };
    const halfYear = /(?<![\p{L}\p{N}])(?:через\s+пів\s+року|через\s+півроку)(?![\p{L}\p{N}])/iu.exec(text);
    if (halfYear) return { match: halfYear[0], index: halfYear.index, years: 0.5, months: 6 };
    const relativeYear = /(?<![\p{L}\p{N}])(?:через)\s+((?:\d{1,2}|(?:один|одна|одне|два|дві|три|чотири|п’ять|п'ять|шість|сім|вісім|дев’ять|дев'ять|десять|одинадцять|дванадцять)))\s+(?:рік|роки|років|року)(?![\p{L}\p{N}])/iu.exec(text);
    if (!relativeYear) return null;
    const token = relativeYear[1].toLocaleLowerCase('uk-UA');
    const values = { 'один': 1, 'одна': 1, 'одне': 1, 'два': 2, 'дві': 2, 'три': 3, 'чотири': 4, 'п’ять': 5, "п'ять": 5, 'шість': 6, 'сім': 7, 'вісім': 8, 'дев’ять': 9, "дев'ять": 9, 'десять': 10, 'одинадцять': 11, 'дванадцять': 12 };
    const years = /^\d{1,2}$/u.test(token) ? Number(token) : values[token];
    if (!Number.isInteger(years) || years < 1 || years > 99) return null;
    return { match: relativeYear[0], index: relativeYear.index, years };
  },
});
