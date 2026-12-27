import { parseWeekdayExpression } from '../shared/weekday-parser.js';
import { parseCalendarDateExpression } from '../shared/calendar-date-parser.js';

// Російська мова для голосового парсера.

export const ruLanguage = Object.freeze({

  locale: 'ru-RU',
  quantityUnits: Object.freeze([
    'литр', 'литра', 'литры', 'литров', 'килограмм', 'килограмма', 'килограммов', 'килограммы', 'грамм', 'грамма', 'граммов', 'миллилитр', 'миллилитра', 'миллилитры', 'пачка', 'пачки', 'пачек', 'штука', 'штуки', 'штук', 'упаковка', 'упаковки', 'упаковок', 'коробка', 'коробки', 'коробок', 'пакет', 'пакеты', 'пакетов', 'бутылка', 'бутылки', 'бутылок', 'банка', 'банки', 'банок'
  ]),

  // Локальні маркери часу для спільного quantity-guard.
  timeWords: Object.freeze([
    // Частини доби
    'утра',
    'утром',
    'вечера',
    'вечером',
    'ночи',
    'ночью',
    'дня',
    'днем',
    'днём',
    'полночь',
    'полуночи',

    // Одиниці часу
    'час',
    'часа',
    'часов',
    'ч',
    'минута',
    'минуты',
    'минут',
    'минуту',
    'мин',
    'секунда',
    'секунды',
    'секунд',
    'секунду',
    'сек'
  ]),

  timePrepositions: Object.freeze([
    'в',
    'во',
    'у',
    'о',
    'об',
    'к',
    'около',
    'через',
    'за',
    'без',
    'до',
    'после',
    'по',
    'на'
  ]),

  timeExpressions: Object.freeze([
    // Розмовні конструкції часу
    'пол',
    'половина',
    'половине',
    'половину',
    'половины',
    'четверть',
    'четверти',
    'три четверти',
    'без четверти',
    'за четверть',
    'полчаса',

    // Уточнювачі часу
    'примерно',
    'ровно'
  ]),

  // Календарні словники російської мови (перенесені з index.html без зміни форм).
  months: Object.freeze({
    'января': 0, 'январь': 0, 'янв.': 0, 'янв': 0,
    'февраля': 1, 'февраль': 1, 'февр.': 1, 'февр': 1,
    'марта': 2, 'март': 2, 'мар.': 2, 'мар': 2,
    'апреля': 3, 'апрель': 3, 'апр.': 3, 'апр': 3,
    'мая': 4, 'май': 4,
    'июня': 5, 'июнь': 5, 'июн.': 5, 'июн': 5,
    'июля': 6, 'июль': 6, 'июл.': 6, 'июл': 6,
    'августа': 7, 'август': 7, 'авг.': 7, 'авг': 7,
    'сентября': 8, 'сентябрь': 8, 'сент.': 8, 'сент': 8, 'сен.': 8, 'сен': 8,
    'октября': 9, 'октябрь': 9, 'окт.': 9, 'окт': 9,
    'ноября': 10, 'ноябрь': 10, 'нояб.': 10, 'нояб': 10, 'ноя.': 10, 'ноя': 10,
    'декабря': 11, 'декабрь': 11, 'дек.': 11, 'дек': 11
  }),

  dayWords: Object.freeze({
    'первого': 1, 'второго': 2, 'третьего': 3, 'четвертого': 4,
    'пятого': 5, 'шестого': 6, 'седьмого': 7, 'восьмого': 8,
    'девятого': 9, 'десятого': 10, 'одиннадцатого': 11,
    'двенадцатого': 12, 'тринадцатого': 13, 'четырнадцатого': 14,
    'пятнадцатого': 15, 'шестнадцатого': 16, 'семнадцатого': 17,
    'восемнадцатого': 18, 'девятнадцатого': 19, 'двадцатого': 20,
    'двадцать первого': 21, 'двадцать второго': 22, 'двадцать третьего': 23,
    'двадцать четвертого': 24, 'двадцать пятого': 25,
    'двадцать шестого': 26, 'двадцать седьмого': 27,
    'двадцать восьмого': 28, 'двадцать девятого': 29,
    'тридцатого': 30, 'тридцать первого': 31
  }),

  weekdays: Object.freeze({
    'понедельник': 1, 'понедельника': 1, 'понедельнику': 1,
    'вторник': 2, 'вторника': 2, 'вторнику': 2,
    'среда': 3, 'среды': 3, 'среду': 3, 'среде': 3,
    'четверг': 4, 'четверга': 4, 'четвергу': 4,
    'пятница': 5, 'пятницы': 5, 'пятницу': 5, 'пятнице': 5,
    'суббота': 6, 'субботы': 6, 'субботу': 6, 'субботе': 6,
    'воскресенье': 0, 'воскресенья': 0, 'воскресенью': 0
  }),

  weekdayModifiers: Object.freeze({
    next: Object.freeze(['следующий', 'следующего', 'следующая', 'следующей', 'следующее', 'следующую', 'следующие', 'следующих']),
    this: Object.freeze(['этот', 'эта', 'это', 'эту', 'этого', 'этой', 'эти', 'этих']),
    prepositions: Object.freeze(['в', 'во', 'на']),
  }),
  weekdayOrdinals: Object.freeze({'первый': 1, 'первого': 1, 'первую': 1, 'первая': 1, 'второй': 2, 'второго': 2, 'вторую': 2, 'вторая': 2, 'третий': 3, 'третьего': 3, 'третью': 3, 'третья': 3, 'четвертый': 4, 'четвёртый': 4, 'четвертого': 4, 'четвёртого': 4, 'четвертую': 4, 'четвёртую': 4}),

  parseCalendarDate(text) {
    return parseCalendarDateExpression(text, this);
  },

  parseWeekday(text) {
    return parseWeekdayExpression(text, this);
  },

  // Російські числівники годин для спільного механізму часу
  clockHours: Object.freeze({
    'один': 1, 'одна': 1,
    'первый': 1, 'первой': 1, 'первую': 1,

    'два': 2, 'две': 2, 'двух': 2,
    'второй': 2, 'вторую': 2, 'втором': 2,

    'три': 3, 'трёх': 3, 'трех': 3,
    'третий': 3, 'третью': 3,

    'четыре': 4, 'четырёх': 4, 'четырех': 4,
    'четвертый': 4, 'четвёртый': 4,
    'четвертую': 4, 'четвёртую': 4,

    'пять': 5, 'пятой': 5, 'пятую': 5,
    'шесть': 6, 'шестой': 6, 'шестую': 6,
    'семь': 7, 'седьмой': 7, 'седьмую': 7,
    'восемь': 8, 'восьмой': 8, 'восьмую': 8,
    'девять': 9, 'девятой': 9, 'девятую': 9,
    'десять': 10, 'десятой': 10, 'десятую': 10,

    'одиннадцать': 11,
    'одиннадцатой': 11,
    'одиннадцатую': 11,

    'двенадцать': 12,
    'двенадцатой': 12,
    'двенадцатую': 12,

    'тринадцать': 13,
    'тринадцатой': 13,
    'тринадцатую': 13,

    'четырнадцать': 14,
    'четырнадцатой': 14,
    'четырнадцатую': 14,

    'пятнадцать': 15,
    'пятнадцатой': 15,
    'пятнадцатую': 15,

    'шестнадцать': 16,
    'шестнадцатой': 16,
    'шестнадцатую': 16,

    'семнадцать': 17,
    'семнадцатой': 17,
    'семнадцатую': 17,

    'восемнадцать': 18,
    'восемнадцатой': 18,
    'восемнадцатую': 18,

    'девятнадцать': 19,
    'девятнадцатой': 19,
    'девятнадцатую': 19,

    'двадцать': 20,
    'двадцатой': 20,
    'двадцатую': 20,

    'двадцать один': 21,
    'двадцать одна': 21,
    'двадцать два': 22,
    'двадцать две': 22,
    'двадцать три': 23,

    'двадцать первой': 21,
    'двадцать первую': 21,
    'двадцать второй': 22,
    'двадцать вторую': 22,
    'двадцать третьей': 23,
    'двадцать третью': 23
  }),

  // Російські складені числа для відносних дат: 13–31
  relativeNumbers: Object.freeze({
    'тринадцать': 13,
    'четырнадцать': 14,
    'пятнадцать': 15,
    'шестнадцать': 16,
    'семнадцать': 17,
    'восемнадцать': 18,
    'девятнадцать': 19,
    'двадцать': 20,
    'двадцать один': 21,
    'двадцать два': 22,
    'двадцать три': 23,
    'двадцать четыре': 24,
    'двадцать пять': 25,
    'двадцать шесть': 26,
    'двадцать семь': 27,
    'двадцать восемь': 28,
    'двадцать девять': 29,
    'тридцать': 30,
    'тридцать один': 31
  }),

  // Російські числівники для відносного часу
  relativeAmounts: {
    'один': 1, 'одна': 1, 'одно': 1, 'одну': 1,
    'два': 2, 'две': 2, 'три': 3, 'четыре': 4,
    'пять': 5, 'шесть': 6, 'семь': 7, 'восемь': 8,
    'девять': 9, 'десять': 10,
    'одиннадцать': 11, 'двенадцать': 12,
    'тринадцать': 13, 'четырнадцать': 14,
    'пятнадцать': 15, 'шестнадцать': 16,
    'семнадцать': 17, 'восемнадцать': 18,
    'девятнадцать': 19,
    'двадцать': 20,
    'двадцать один': 21, 'двадцать два': 22,
    'двадцать три': 23, 'двадцать четыре': 24,
    'двадцать пять': 25, 'двадцать шесть': 26,
    'двадцать семь': 27, 'двадцать восемь': 28,
    'двадцать девять': 29,
    'тридцать': 30,
    'сорок': 40,
    'пятьдесят': 50,
    'шестьдесят': 60,
    'семьдесят': 70,
    'восемьдесят': 80,
    'девяносто': 90,
    'сто': 100
  },

  // Російські форми чисел для розпізнавання відносних днів
  relativeDayNumbersPattern:
    'один|одна|одну|одного|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|тринадцать|четырнадцать|пятнадцать|шестнадцать|семнадцать|восемнадцать|девятнадцать|двадцать|двадцать\\s+(?:один|два|три|четыре|пять|шесть|семь|восемь|девять)|тридцать|тридцать\\s+один',
  
  // Дробовий відносний час: "через полдня", "через полтора дня"
  parseFractionalDays(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])через\s+(полдня|(?:полтора|полутора|1[,.]5)\s+(?:дня|суток))(?!\s+недел(?:ю|и))(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const hours = match[1].toLowerCase() === 'полдня'
      ? 12
      : 36;

    return {
      match: match[0],
      index: match.index,
      hours
    };
  },

  // Російські дробові тижні: "через полтора недели"
  parseFractionalWeeks(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])через\s+(полтора|полторы|полутора|один\s+с\s+половиной|одна\s+с\s+половиной|два\s+с\s+половиной|две\s+с\s+половиной|1[,.]5|2[,.]5)\s+недел(?:ю|и)(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const phrase = match[1].toLowerCase();

    const weeks = /^(?:полтора|полторы|полутора|один\s+с\s+половиной|одна\s+с\s+половиной|1[,.]5)$/iu.test(phrase)
      ? 1.5
      : 2.5;

    return {
      match: match[0],
      index: match.index,
      weeks
    };
  },

  // Російський відносний час у форматі N:MM
  parseColonRelative(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])через\s+(\d{1,2}):([0-5]\d)(?:\s+минуту)?(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;
    const hours = Number(match[1]);
    const minutes = Number(match[2]);

    if (hours === 0 && minutes === 0) return null;
    
    return {
      match: match[0],
      index: match.index,
      hours,
      minutes
    };
  },

  // Російський час: "за пятнадцать минут до десяти"
  parseBeforeHour(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])за\s+(пять|пяти|5|десять|10|пятнадцать|15|двадцать|20|25|двадцать\s+пять|двадцати\s+пяти|четверть|четверти)\s+(?:минут\s+)?(?:до|в)\s+(?:(одного|одной|один|одна|двух|два|две|трех|трёх|три|четырех|четырёх|четыре|пяти|пять|шести|шесть|семи|семь|восьми|восемь|девяти|девять|десяти|десять|одиннадцати|одиннадцать|двенадцати|двенадцать)|(\d{1,2}))(?![\p{L}\p{N}:])/iu
    );

    if (!match) return null;

    const minutes = {
      'пять': 5, 'пяти': 5, '5': 5,
      'десять': 10, '10': 10,
      'пятнадцать': 15, '15': 15,
      'двадцать': 20, '20': 20,
      '25': 25,
      'двадцать пять': 25,
      'двадцати пяти': 25,
      'четверть': 15, 'четверти': 15
    };

    const hours = {
      'одного': 1, 'одной': 1, 'один': 1, 'одна': 1,
      'двух': 2, 'два': 2, 'две': 2,
      'трех': 3, 'трёх': 3, 'три': 3,
      'четырех': 4, 'четырёх': 4, 'четыре': 4,
      'пяти': 5, 'пять': 5, 'шести': 6, 'шесть': 6,
      'семи': 7, 'семь': 7, 'восьми': 8, 'восемь': 8,
      'девяти': 9, 'девять': 9, 'десяти': 10, 'десять': 10,
      'одиннадцати': 11, 'одиннадцать': 11,
      'двенадцать': 12, 'двенадцати': 12
    };

    const targetHour = match[2]
      ? hours[match[2].toLowerCase()]
      : Number(match[3]);

    if (!Number.isFinite(targetHour) || targetHour < 1 || targetHour > 23) {
      return null;
    }

    const resultHour = match[3]
      ? (targetHour > 12 ? targetHour - 1 : (targetHour + 11) % 12)
      : (targetHour + 11) % 12;

    return {
      match: match[0],
      index: match.index,
      hour: resultHour,
      minute: 60 - minutes[match[1].toLowerCase()]
    };
  },

  // Російський розмовний час: "без десяти минут восемь"
  parseMinutesBefore(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])без\s+(?:(четверти\s+)|(?:(пяти|пять|5|десяти|десять|10|пятнадцати|пятнадцать|15|двадцати|двадцать|20)\s+(?:минут\s+)?))(?:(?:и\s+)?(?:в\s+)?)?(один|одна|одного|одной|два|две|двух|три|трех|трёх|четыре|четырех|четырёх|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|час|часа|2[0-3]|1[0-9]|[1-9])(?::00)?(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const minutesBefore = {
      'пяти': 5, 'пять': 5, '5': 5,
      'десяти': 10, 'десять': 10, '10': 10,
      'пятнадцати': 15, 'пятнадцать': 15, '15': 15,
      'двадцати': 20, 'двадцать': 20, '20': 20
    };

    const hoursBefore = {
      'один': 1, 'одна': 1, 'одного': 1, 'одной': 1,
      'два': 2, 'две': 2, 'двух': 2,
      'три': 3, 'трех': 3, 'трёх': 3,
      'четыре': 4, 'четырех': 4, 'четырёх': 4,
      'пять': 5, 'шесть': 6, 'семь': 7,
      'восемь': 8, 'девять': 9, 'десять': 10,
      'одиннадцать': 11, 'двенадцать': 12,
      'час': 1, 'часа': 2
    };

    const targetText = match[3].toLowerCase();
    const targetHour = hoursBefore[targetText] ?? Number(targetText);

    return {
      match: match[0],
      index: match.index,
      hour: /^\d+$/u.test(targetText) && targetHour > 12
        ? targetHour - 1
        : (targetHour + 11) % 12,
      minute: match[1]
        ? 45
        : 60 - minutesBefore[match[2].toLowerCase()]
    };
  },

  // Російський відносний час: від 1 до 120 хвилин
  parseRelativeMinutes(text) {
    const numbers = this.relativeAmounts;

    const units =
      'один|одна|одну|два|две|три|четыре|пять|шесть|семь|восемь|девять';

    const teens =
      'десять|одиннадцать|двенадцать|тринадцать|четырнадцать|пятнадцать|шестнадцать|семнадцать|восемнадцать|девятнадцать';

    const tens =
      'двадцать|тридцать|сорок|пятьдесят|шестьдесят|семьдесят|восемьдесят|девяносто';

    const hundredPattern =
      String.raw`сто(?:\s+(?:${units}|${teens}|двадцать(?:\s+(?:${units}))?))?`;

    const numberPattern =
      String.raw`(?:\d{1,3}|${hundredPattern}|(?:${tens})(?:\s+(?:${units}))?|${units}|${teens}|${Object.keys(numbers).filter(n => n.includes(' ')).join('|')})`;

    const match = text.match(
      new RegExp(
        String.raw`(?<![\p{L}\p{N}])через\s+(${numberPattern})\s+минут(?:у|ы)?(?![\p{L}\p{N}])`,
        'iu'
      )
    );

    if (!match) return null;

    const word = match[1].toLowerCase().replace(/\s+/g, ' ');

    const parts = word.split(' ');

    const minutes = /^\d+$/.test(word)
      ? Number(word)
      : parts[0] === 'сто'
        ? 100 + parts.slice(1).reduce(
            (sum, part) => sum + (numbers[part] || 0),
            0
          )
        : parts.reduce(
            (sum, part) => sum + (numbers[part] || 0),
            0
          );

    if (!Number.isFinite(minutes) || minutes < 1 || minutes > 120) {
      return null;
    }

    return {
      match: match[0],
      index: match.index,
      hours: Math.floor(minutes / 60),
      minutes: minutes % 60,
      totalMinutes: minutes
    };
  },

  // Російський складений відносний час: години + хвилини або окремі години
  parseHoursMinutes(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])через\s+(?:(\d+|один|одна|одну|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|тринадцать|четырнадцать|пятнадцать|шестнадцать|семнадцать|восемнадцать|девятнадцать|двадцать|двадцать\s+один|двадцать\s+два|двадцать\s+три|двадцать\s+четыре|двадцать\s+пять|тридцать)\s+)?час(?:а|ов)?(?:\s+и)?(?:\s+(?:в\s+)?(\d+|один|одна|одну|две?|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|тринадцать|четырнадцать|пятнадцать|шестнадцать|семнадцать|восемнадцать|девятнадцать|двадцать|двадцать\s+один|двадцать\s+два|двадцать\s+три|двадцать\s+четыре|двадцать\s+пять|тридцать пять|тридцать|сорок пять|сорок|пятьдесят пять|пятьдесят)\s+минут(?:у|ы)?)?(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const russianNumbers = {
      'один': 1, 'одна': 1, 'одну': 1,
      'два': 2, 'две': 2, 'три': 3,
      'четыре': 4, 'пять': 5, 'шесть': 6,
      'семь': 7, 'восемь': 8, 'девять': 9,
      'десять': 10, 'одиннадцать': 11,
      'двенадцать': 12, 'тринадцать': 13,
      'четырнадцать': 14, 'пятнадцать': 15,
      'шестнадцать': 16, 'семнадцать': 17,
      'восемнадцать': 18, 'девятнадцать': 19,
      'двадцать': 20, 'двадцать один': 21,
      'двадцать два': 22, 'двадцать три': 23,
      'двадцать четыре': 24, 'двадцать пять': 25,
      'тридцать': 30, 'тридцать пять': 35,
      'сорок': 40, 'сорок пять': 45,
      'пятьдесят': 50, 'пятьдесят пять': 55
    };

    const hourWord = (match[1] || '1')
      .toLowerCase()
      .replace(/\s+/g, ' ');

    const minuteWord = (match[2] || '0')
      .toLowerCase()
      .replace(/\s+/g, ' ');

    const hours = /^\d+$/.test(hourWord)
      ? Number(hourWord)
      : russianNumbers[hourWord];

    const minutes = /^\d+$/.test(minuteWord)
      ? Number(minuteWord)
      : russianNumbers[minuteWord];

    if (
      hours === undefined ||
      minutes === undefined ||
      hours < 1 ||
      hours > 24 ||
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

// Російський дробовий відносний час: "через полчаса", "через полтора часа"
parseFractionalHours(text) {
  const match = text.match(
    /(?<![\p{L}\p{N}])через\s+(полчаса|полтора|полторы|полутора|два\s+с\s+половиной|три\s+с\s+половиной|1[,.]5|2[,.]5|3[,.]5)(?!\s+час(?:а|ов)?\s+и\s+(?:\d+|один|одна|одно|одну|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|пятнадцать|двадцать|тридцать|сорок|пятьдесят)\s+минут(?:у|ы)?)(?:\s+час(?:а|ов)?)?(?!\s+недел(?:ю|и))(?!\s+и\s+(?:\d+|один|одна|одно|одну|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|пятнадцать|двадцать|тридцать|сорок|пятьдесят)\s+минут(?:у|ы)?)(?![\p{L}\p{N}])/iu
  );

  if (!match) return null;

  const value = match[1].toLowerCase();

  const hours = {
    'полчаса': 0.5,
    'полтора': 1.5,
    'полторы': 1.5,
    'полутора': 1.5,
    'два с половиной': 2.5,
    'три с половиной': 3.5
  }[value] ?? Number(value.replace(',', '.'));

  return {
    match: match[0],
      index: match.index,
    hours
  };
},
  
  // Російський розмовний і цифровий час
  parseClockTime(text) {
    const russianMinuteUnits = {
      'одна': 1, 'одну': 1, 'одной': 1,
      'две': 2, 'двух': 2,
      'три': 3, 'трех': 3, 'трёх': 3,
      'четыре': 4, 'четырех': 4, 'четырёх': 4,
      'пять': 5, 'пяти': 5,
      'шесть': 6, 'шести': 6,
      'семь': 7, 'семи': 7,
      'восемь': 8, 'восьми': 8,
      'девять': 9, 'девяти': 9
    };

    const russianMinuteTens = {
      'десять': 10, 'десяти': 10,
      'двадцать': 20, 'двадцати': 20,
      'тридцать': 30, 'тридцати': 30,
      'сорок': 40, 'сорока': 40,
      'пятьдесят': 50, 'пятидесяти': 50
    };

    const russianMinuteTeens = {
      'одиннадцать': 11, 'одиннадцати': 11,
      'двенадцать': 12, 'двенадцати': 12,
      'тринадцать': 13, 'тринадцати': 13,
      'четырнадцать': 14, 'четырнадцати': 14,
      'пятнадцать': 15, 'пятнадцати': 15,
      'шестнадцать': 16, 'шестнадцати': 16,
      'семнадцать': 17, 'семнадцати': 17,
      'восемнадцать': 18, 'восемнадцати': 18,
      'девятнадцать': 19, 'девятнадцати': 19
    };

    const unitWords = Object.keys(russianMinuteUnits)
      .sort((a, b) => b.length - a.length)
      .join('|');

    const tensWords = Object.keys(russianMinuteTens)
      .sort((a, b) => b.length - a.length)
      .join('|');

    const teenWords = Object.keys(russianMinuteTeens)
      .sort((a, b) => b.length - a.length)
      .join('|');

    const minuteNumberPattern =
      `(?:(?:${tensWords})\\s+(?:${unitWords})|${teenWords}|\\d{1,2}|${tensWords}|${unitWords})`;

    function parseRussianMinutes(value) {
      const normalized = value.toLowerCase().trim();

      if (/^\d{1,2}$/u.test(normalized)) {
        return Number(normalized);
      }

      if (russianMinuteTeens[normalized] !== undefined) {
        return russianMinuteTeens[normalized];
      }

      const parts = normalized.split(/\s+/u);

      if (parts.length === 1) {
        return russianMinuteUnits[parts[0]] ??
          russianMinuteTens[parts[0]] ??
          NaN;
      }

      const tens = russianMinuteTens[parts[0]];
      const units = russianMinuteUnits[parts[1]];

      if (tens === undefined || units === undefined) {
        return NaN;
      }

      return tens + units;
    }

    // 1. Російський 24-годинний час
    const russian24HourMatch = text.match(
      new RegExp(
        `(?<![\\p{L}\\p{N}])` +
        `(двадцать(?:\\s+(?:один|одна|два|две|три))?)\\s+` +
        `час(?:а|ов)?\\s+` +
        `(${minuteNumberPattern})\\s+минут(?:а|ы|у)?` +
        `(?![\\p{L}\\p{N}])`,
        'iu'
      )
    );

    if (russian24HourMatch) {
      const russian24Hours = {
        'двадцать': 20,
        'двадцать один': 21,
        'двадцать одна': 21,
        'двадцать два': 22,
        'двадцать две': 22,
        'двадцать три': 23
      };

      const hourValue =
        russian24Hours[russian24HourMatch[1].toLowerCase()];

      const minuteValue =
        parseRussianMinutes(russian24HourMatch[2]);

      if (
        Number.isFinite(hourValue) &&
        Number.isFinite(minuteValue) &&
        minuteValue >= 0 &&
        minuteValue <= 59
      ) {
       return {
         match: russian24HourMatch[0],
         index: russian24HourMatch.index,
         hour: hourValue,
         minute: minuteValue
       };
      }
    }

    // Таблиця порядкових годин
    const russianOrdinalHours = {
      'первого': 1, 'первова': 1,
      'второго': 2, 'второва': 2,
      'третьего': 3, 'третьева': 3,
      'четвертого': 4, 'четвёртого': 4, 'четвертова': 4,
      'пятого': 5, 'пятова': 5,
      'шестого': 6, 'шестова': 6,
      'седьмого': 7, 'седьмова': 7,
      'восьмого': 8, 'восьмова': 8,
      'девятого': 9, 'девятова': 9,
      'десятого': 10, 'десятова': 10,
      'одиннадцатого': 11, 'одинацотова': 11,
      'двенадцатого': 12, 'двенадцатова': 12
    };

    // 2. Початок години: "в начале восьмого" = 07:00
    const russianBeginningHourMatch = text.match(
      /(?<![\p{L}\p{N}])в\s*начале\s+(первого|второго|третьего|четвертого|четвёртого|пятого|шестого|седьмого|восьмого|девятого|десятого|одиннадцатого|двенадцатого)(?![\p{L}\p{N}])/iu
    );

    if (russianBeginningHourMatch) {
      const targetHour =
        russianOrdinalHours[russianBeginningHourMatch[1].toLowerCase()];

      if (targetHour !== undefined) {
        return {
          match: russianBeginningHourMatch[0],
          index: russianBeginningHourMatch.index,
          hour: targetHour - 1,
          minute: 0
        };
      }
    }

    // 3. Кінець години: "в конце седьмого" = 06:50
    const russianEndingHourMatch = text.match(
      /(?<![\p{L}\p{N}])в\s*конце\s+(первого|второго|третьего|четвертого|четвёртого|пятого|шестого|седьмого|восьмого|девятого|десятого|одиннадцатого|двенадцатого)(?![\p{L}\p{N}])/iu
    );

    if (russianEndingHourMatch) {
      const targetHour =
        russianOrdinalHours[russianEndingHourMatch[1].toLowerCase()];

      if (targetHour !== undefined) {
        return {
          match: russianEndingHourMatch[0],
          index: russianEndingHourMatch.index,
          hour: targetHour - 1,
          minute: 50
        };
      }
    }

    // Конструкція «без N минут порядкова година».
    const russianBeforeOrdinalMatch = text.match(
      /(?<![\p{L}\p{N}])без\s+(двадцати\s+пяти|двадцать\s+пять|25|пяти|пять|5|десяти|десять|10|пятнадцати|пятнадцать|15|двадцати|двадцать|20)\s+(?:минут\s+)?(первого|второго|третьего|четвертого|четвёртого|пятого|шестого|седьмого|восьмого|девятого|десятого|одиннадцатого|двенадцатого)(?![\p{L}\p{N}])/iu
    );

    if (russianBeforeOrdinalMatch) {
      const minutes = parseRussianMinutes(russianBeforeOrdinalMatch[1]);
      const targetHour =
        russianOrdinalHours[russianBeforeOrdinalMatch[2].toLowerCase()];

      if (minutes >= 1 && minutes <= 59 && targetHour !== undefined) {
        return {
          match: russianBeforeOrdinalMatch[0],
          index: russianBeforeOrdinalMatch.index,
          hour: (targetHour + 11) % 12,
          minute: 60 - minutes
        };
      }
    }

    // 4. Інші російські розмовні конструкції часу
    const russianClockMatch = text.match(
      new RegExp(
        `(?<![\\p{L}\\p{N}])` +
        `(?:без\\s+четверти\\s+` +
        `(2[0-3]|1[0-9]|[1-9]|один|одна|одного|одной|два|две|двух|три|трех|трёх|четыре|четырех|четырёх|пять|пяти|шесть|шести|семь|семи|восемь|восьми|девять|девяти|десять|десяти|одиннадцать|одиннадцати|двенадцать|двенадцати|тринадцать|тринадцати|четырнадцать|четырнадцати|пятнадцать|пятнадцати|шестнадцать|шестнадцати|семнадцать|семнадцати|восемнадцать|восемнадцати|девятнадцать|девятнадцати)(?::00)?` +
        `|` +
        `без\\s+(${minuteNumberPattern})\\s+(?:минут(?:а|ы|у)?\\s+)?` +
        `(2[0-3]|1[0-9]|[1-9]|один|одна|одного|одной|два|две|двух|три|трех|трёх|четыре|четырех|четырёх|пять|пяти|шесть|шести|семь|семи|восемь|восьми|девять|девяти|десять|десяти|одиннадцать|одиннадцати|двенадцать|двенадцати|тринадцать|тринадцати|четырнадцать|четырнадцати|пятнадцать|пятнадцати|шестнадцать|шестнадцати|семнадцать|семнадцати|восемнадцать|восемнадцати|девятнадцать|девятнадцати)(?::00)?` +
        `|` +
        `(${minuteNumberPattern})\\s+(?:минут(?:а|ы|у)?\\s+)?` +
        `(первого|первова|второго|второва|третьего|третьева|четвертого|четвёртого|четвертова|пятого|пятова|шестого|шестова|седьмого|седьмова|восьмого|восьмова|девятого|девятова|десятого|десятова|одиннадцатого|одинацотова|двенадцатого|двенадцатова)` +
        `(?:\\s+минут(?:а|ы|у)?)?)` +
        `(?![\\p{L}\\p{N}])`,
        'iu'
      )
    );

    if (
      russianClockMatch &&
      !/за\s+$/iu.test(text.slice(0, russianClockMatch.index))
    ) {
      const russianHours = {
        'один': 1, 'одна': 1, 'одного': 1, 'одной': 1,
        'два': 2, 'две': 2, 'двух': 2,
        'три': 3, 'трех': 3, 'трёх': 3,
        'четыре': 4, 'четырех': 4, 'четырёх': 4,
        'пять': 5, 'пяти': 5,
        'шесть': 6, 'шести': 6,
        'семь': 7, 'семи': 7,
        'восемь': 8, 'восьми': 8,
        'девять': 9, 'девяти': 9,
        'десять': 10, 'десяти': 10,
        'одиннадцать': 11, 'одиннадцати': 11,
        'двенадцать': 12, 'двенадцати': 12,
        'тринадцать': 13, 'тринадцати': 13,
        'четырнадцать': 14, 'четырнадцати': 14,
        'пятнадцать': 15, 'пятнадцати': 15,
        'шестнадцать': 16, 'шестнадцати': 16,
        'семнадцать': 17, 'семнадцати': 17,
        'восемнадцать': 18, 'восемнадцати': 18,
        'девятнадцать': 19, 'девятнадцати': 19
      };

      // Без четверти
      if (russianClockMatch[1]) {
        const targetHour =
          russianHours[russianClockMatch[1].toLowerCase()] ??
          Number(russianClockMatch[1]);

        return {
          match: russianClockMatch[0],
          index: russianClockMatch.index,
          hour: targetHour > 12
            ? targetHour - 1
            : (targetHour + 11) % 12,
          minute: 45
        };
      }

      // Без N минут
      if (russianClockMatch[2]) {
        const targetHour =
          russianHours[russianClockMatch[3].toLowerCase()] ??
          Number(russianClockMatch[3]);

        const minutes = parseRussianMinutes(russianClockMatch[2]);

        if (minutes >= 1 && minutes <= 59) {
          return {
            match: russianClockMatch[0],
            index: russianClockMatch.index,
            hour: targetHour > 12
              ? targetHour - 1
              : (targetHour + 11) % 12,
            minute: 60 - minutes
          };
        }
      }

      // N минут такого-то часа
      if (russianClockMatch[4]) {
        const minutes = parseRussianMinutes(russianClockMatch[4]);
        const targetHour =
          russianOrdinalHours[russianClockMatch[5].toLowerCase()];

        if (
          minutes >= 1 &&
          minutes <= 59 &&
          targetHour !== undefined
        ) {
          return {
            match: russianClockMatch[0],
            index: russianClockMatch.index,
            hour: (targetHour + 11) % 12,
            minute: minutes
          };
        }
      }
    }

    return null;
  },

  parseMidnightTime(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])(?:0{1,2}\s*:\s*30|0{1,2}\s+30|0{1,2}\s+час(?:а|ов)?\s+30\s+минут(?:ы|а)?)(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    return {
      match: match[0],
      index: match.index,
      hour: 0,
      minute: 30
    };
  },

  parseZeroHourTime(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])0\s+час(?:ов|а)?\s+(\d{1,2})\s+минут(?:а|ы|у)?(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const minutes = Number(match[1]);

    if (minutes < 0 || minutes > 59) return null;

    return {
      match: match[0],
      index: match.index,
      hour: 0,
      minute: minutes
    };
  },

  parseQuarterTo(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])за\s+четверть(?:\s+часа)?\s+до\s+(десяти|десять|одного|двух|трех|трёх|четырех|четырёх|пяти|шести|семи|восьми|девяти|одиннадцати|двенадцати|10|[1-9]|1[0-2])(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const russianQuarterHours = {
      'одного': 1,
      'двух': 2,
      'трех': 3, 'трёх': 3,
      'четырех': 4, 'четырёх': 4,
      'пяти': 5,
      'шести': 6,
      'семи': 7,
      'восьми': 8,
      'девяти': 9,
      'десять': 10,
      'десяти': 10,
      'одиннадцати': 11,
      'двенадцати': 12
    };

    const targetHour =
      russianQuarterHours[match[1].toLowerCase()] ??
      Number(match[1]);

    return {
      match: match[0],
      index: match.index,
      hour: (targetHour + 23) % 24,
      minute: 45
    };
  },

  parseBeforeMidnight(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])за\s+(пять|пяти|5|десять|10|пятнадцать|15|двадцать|20)\s+(?:минут\s+)?до\s+полуночи(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    const minutes = {
      'пять': 5, 'пяти': 5, '5': 5,
      'десять': 10, '10': 10,
      'пятнадцать': 15, '15': 15,
      'двадцать': 20, '20': 20
    };

    return {
      match: match[0],
      index: match.index,
      hour: 23,
      minute: 60 - minutes[match[1].toLowerCase()]
    };
  },



  // Російські розмовні форми: «полвосьмого», «четверть одиннадцатого» тощо.
  parseHalfQuarter(text) {
    const quarterBefore = text.match(
      /(?<![\p{L}\p{N}])(?:в\s+|во\s+)?четверть\s+за\s+(1[0-2]|[1-9]|час|одного|одного|один|одна|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать)(?![\p{L}\p{N}]|:\d)/iu
    );

    if (quarterBefore) {
      const words = {
        час: 1, одного: 1, один: 1, одна: 1, два: 2, две: 2, три: 3,
        четыре: 4, пять: 5, шесть: 6, семь: 7, восемь: 8, девять: 9,
        десять: 10, одиннадцать: 11, двенадцать: 12
      };
      const token = quarterBefore[1].toLowerCase();
      const target = /^\d+$/u.test(token) ? Number(token) : words[token];

      if (Number.isInteger(target) && target >= 1 && target <= 12) {
        return {
          match: quarterBefore[0],
          index: quarterBefore.index,
          hour: (target + 11) % 12,
          minute: 45
        };
      }
    }

    const match = text.match(
      /(?<![\p{L}\p{N}])(?:(без)\s+)?(?:в\s+)?(пол|половина|половине|половину|половины|четверть|четверти|три\s+четверти)[\s-]*(первого|первова|второго|второва|третьего|третьева|четвертого|четвёртого|четвертова|пятого|пятова|шестого|шестова|седьмого|седьмова|восьмого|восьмова|девятого|девятова|десятого|десятова|одиннадцатого|одинацотова|двенадцатого|двенадцатова|1[0-2]|[1-9])(?![\p{L}\p{N}])/iu
    );
    if (!match) return null;
    const ordinals = {
      'первого':1,'первова':1,'второго':2,'второва':2,'третьего':3,'третьева':3,
      'четвертого':4,'четвёртого':4,'четвертова':4,'пятого':5,'пятова':5,
      'шестого':6,'шестова':6,'седьмого':7,'седьмова':7,'восьмого':8,'восьмова':8,
      'девятого':9,'девятова':9,'десятого':10,'десятова':10,
      'одиннадцатого':11,'одинацотова':11,'двенадцатого':12,'двенадцатова':12
    };
    const prefix = match[1]?.toLowerCase();
    const form = match[2].toLowerCase();
    const target = ordinals[match[3].toLowerCase()] ?? Number(match[3]);
    const half = /^(?:пол|половина|половине|половину|половины)$/iu.test(form);
    const quarter = /^(?:четверть|четверти)$/iu.test(form);
    const threeQuarter = /^три\s+четверти$/iu.test(form);
    if (prefix === 'без' && !quarter) return null;
    return { match: match[0], index: match.index, hour: (target + 11) % 12,
      minute: prefix === 'без' || threeQuarter ? 45 : half ? 30 : 15 };
  },

  parseDayPeriods(text) {
    if (typeof text !== 'string') return [];

    const regex = /(?<![\p{L}\p{N}])(?:после\s+обеда|полуночью|полуночи|полночь|полдень|утром|утра|вечером|вечера|ночью|ночи|днём|днем|дня)(?![\p{L}\p{N}])/giu;

    const results = [];
    let match;

    while ((match = regex.exec(text)) !== null) {
      const word = match[0].toLocaleLowerCase('ru-RU');
      const index = match.index;
      const end = index + match[0].length;

      let category;
      let kind = 'period';

      if (/^(?:полдень)$/u.test(word)) {
        category = 'noon';
        kind = 'exact';
      } else if (/^(?:полночь|полуночи|полуночью)$/u.test(word)) {
        category = 'midnight';
        kind = 'exact';
      } else if (/^(?:утром|утра)$/u.test(word)) {
        category = 'morning';
      } else if (/^(?:днём|днем|дня|после обеда)$/u.test(word)) {
        category = 'afternoon';
      } else if (/^(?:вечером|вечера)$/u.test(word)) {
        category = 'evening';
      } else {
        category = 'night';
      }

      // Родительный падеж без конкретного времени неоднозначен.
      if (/^(?:утра|дня|вечера|ночи)$/u.test(word)) {
        const before = text.slice(0, index);

        const hasClockContext =
          /(?<![\p{L}\p{N}])(?:в|во|к|около)\s*(?:\d{1,2}(?::[0-5]\d)?|один|одна|одного|одной|два|две|двух|три|трех|трёх|четыре|четырех|четырёх|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать)\s*$/iu.test(before) ||

          /(?<![\p{L}\p{N}])без\s+(?:четверти|двадцати\s+пяти|двадцать\s+пять|25|пяти|пять|5|десяти|десять|10|пятнадцати|пятнадцать|15|двадцати|двадцать|20)\s+(?:минут\s+)?(?:один|одна|одного|одной|два|две|двух|три|трех|трёх|четыре|четырех|четырёх|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|\d{1,2})\s*$/iu.test(before) ||

          /(?<![\p{L}\p{N}])(?:двадцати\s+пяти|двадцать\s+пять|25|пяти|пять|5|десяти|десять|10|пятнадцати|пятнадцать|15|двадцати|двадцать|20)\s+(?:минут\s+)?(?:первого|второго|третьего|четвертого|четвёртого|пятого|шестого|седьмого|восьмого|девятого|десятого|одиннадцатого|двенадцатого)\s*$/iu.test(before) ||

          /(?<![\p{L}\p{N}])(?:пол|половина|половине|половину|четверть|четверти|три\s+четверти)[\s-]*(?:первого|второго|третьего|четвертого|четвёртого|пятого|шестого|седьмого|восьмого|девятого|десятого|одиннадцатого|двенадцатого)\s*$/iu.test(before);

        if (!hasClockContext) continue;
      }

      results.push({
        match: match[0],
        index,
        end,
        token: word,
        category,
        kind
      });
    }

    return results;
  },
  
  parseDayPeriod(text) {
    const match = /(?<![\p{L}])(?:утра|утром|вечера|вечером|ночи|ночью|дня|днем|днём)(?![\p{L}])/iu.exec(text);
    if (!match) return null;
    const word = match[0].toLocaleLowerCase('ru-RU');
    const period = /^(?:утра|утром)$/u.test(word) ? 'morning'
      : /^(?:дня|днем|днём)$/u.test(word) ? 'afternoon'
      : /^(?:вечера|вечером)$/u.test(word) ? 'evening' : 'night';
    return { match: match[0], index: match.index, period };
  },

  applyDayPeriod(hour, period) {
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) return null;
    if (period === 'afternoon' || period === 'evening') return hour >= 1 && hour <= 11 ? hour + 12 : hour;
    if (period === 'morning') return hour === 12 ? 0 : hour;
    if (period === 'night') return hour === 12 ? 0 : hour;
    return hour;
  },

  // Єдина точка входу для російського абсолютного часу.
  parseAbsoluteTime(text) {
    if (typeof text !== 'string') return null;
    const methods = ['parseBeforeMidnight', 'parseQuarterTo', 'parseMidnightTime',
      'parseZeroHourTime', 'parseHalfQuarter', 'parseBeforeHour', 'parseMinutesBefore', 'parseClockTime'];
    let best = null;
    // Російська форма «за пять минут девятого» — окрема граматика до порядкової години.
    const ordinalTo = /(?<![\p{L}\p{N}])за\s+(25|двадцать\s+пять|двадцати\s+пяти|5|10|15|20|пять|десять|десят|пятнадцать|двадцать)\s+(?:минут(?:а|ы)?\s+)?(первого|первый|первую|второго|второй|вторую|третьего|третий|третью|четвертого|четвёртого|четвертый|четвертую|пятого|пятый|пятую|шестого|шестой|шестую|седьмого|седьмой|седьмую|восьмого|восьмой|восьмую|девятого|девятый|девятую|десятого|десятый|десятую|одиннадцатого|одиннадцатый|одиннадцатую|двенадцатого|двенадцатый|двенадцатую)(?![\p{L}\p{N}])/iu.exec(text);
    if (ordinalTo) {
      const hourWords = { первого:1, первый:1, первую:1, второго:2, второй:2, вторую:2,
        третьего:3, третий:3, третью:3, четвертого:4, четвёртого:4, четвертый:4, четвертую:4,
        пятого:5, пятый:5, пятую:5, шестого:6, шестой:6, шестую:6, седьмого:7, седьмой:7,
        седьмую:7, восьмого:8, восьмой:8, восьмую:8, девятого:9, девятый:9, девятую:9,
        десятого:10, десятый:10, десятую:10, одиннадцатого:11, одиннадцатый:11,
        одиннадцатую:11, двенадцатого:12, двенадцатый:12, двенадцатую:12 };
     const minutes = {
       '5': 5, 'пять': 5,
       '10': 10, 'десять': 10, 'десят': 10,
       '15': 15, 'пятнадцать': 15,
       '20': 20, 'двадцать': 20,
       '25': 25, 'двадцать пять': 25, 'двадцати пяти': 25
     }[ordinalTo[1].toLowerCase()];
      const target = hourWords[ordinalTo[2].toLowerCase()];
      if (target && minutes) best = { match: ordinalTo[0], index: ordinalTo.index,
        end: ordinalTo.index + ordinalTo[0].length, hour: (target + 11) % 12,
        minute: 60 - minutes, method: 'parseOrdinalMinutesTo' };
    }
    for (const method of methods) {
      const result = this[method](text);
      if (!result || typeof result.match !== 'string') continue;
      const index = Number.isInteger(result.index) ? result.index : text.indexOf(result.match);
      if (index < 0) continue;
      const hour = result.hour;
      const minute = result.minute;
      if (!Number.isInteger(hour) || hour < 0 || hour > 23 || !Number.isInteger(minute) || minute < 0 || minute > 59) continue;
      if (!best || index < best.index || (index === best.index && result.match.length > best.match.length)) {
        best = { match: result.match, index, end: index + result.match.length, hour, minute, method };
      }
    }

    // Окрема година з маркером періоду доби: «в 7 утра».
    // Повертаємо тільки базовий час, маркер обробляє parseDayPeriods().
    if (!best) {
      const hourWithPeriod = /(?<![\p{L}\p{N}])(?:в|во|к|около)\s*(\d{1,2})(?=\s+(?:утра|утром|дня|днем|днём|после\s+обеда|вечера|вечером|ночи|ночью))(?![\p{L}\p{N}])/iu.exec(text);

      if (hourWithPeriod) {
        const hour = Number(hourWithPeriod[1]);

        if (hour >= 1 && hour <= 23) {
          best = {
            match: hourWithPeriod[0],
            index: hourWithPeriod.index,
            end: hourWithPeriod.index + hourWithPeriod[0].length,
            hour,
            minute: 0,
            method: 'hourWithDayPeriod'
          };
        }
      }
    }
    
    // Цифровий час із/без прийменника; не приймаємо нульову годину поза окремим правилом вище.
    if (!best) {
      const digital = /(?<![\p{L}\p{N}])(?:(?:о|об|в|во|у)\s*)?(\d{1,2})(?:\s*[:.]\s*([0-5]\d))?(?![\p{L}\p{N}])/iu.exec(text);
      if (digital && (digital[2] !== undefined || digital[3] !== undefined)) {
        const hour = Number(digital[1]);
        if (hour <= 23) best = { match: digital[0], index: digital.index, end: digital.index + digital[0].length, hour, minute: Number(digital[2] || 0), method: 'digital' };
      }
    }
    if (!best) return null;
   
    return {
       type: 'clockTime',
       match: best.match,
       index: best.index,
       end: best.end,
       value: {
         hour: best.hour,
        minute: best.minute
       },
       method: best.method
     };
  },

  // Відносні календарні дні: мовні числівники та одиниці залишаються локальними.
  // Відносні календарні тижні: локальні числівники, одиниці та граматика.
  parseRelativeWeeks(text) {
    if (typeof text !== 'string') return null;

    const nextMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:на\s+следующей\s+неделе|следующую\s+неделю|на\s+следующей\s+неделе)(?![\p{L}\p{N}])`, 'iu'));
    if (nextMatch) return { match: nextMatch[0], index: nextMatch.index, weeks: 1 };

    const fractionalMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:через|за))\s+((?:полтора|полторы|один\s+с\s+половиной|два\s+с\s+половиной))\s+(?:(?:неделю|недели|недель|неделя))(?![\p{L}\p{N}])`, 'iu'));
    if (fractionalMatch) {
      const phrase = fractionalMatch[1].toLocaleLowerCase('ru-RU');
      const oneAndHalf = /(?:півтора|півтори|полтора|полторы|anderthalb|anderthalbe|eineinhalb|one\s+and\s+a?\s*half|un\s+et\s+demi|une\s+et\s+demie|uno\s+e\s+mezzo|una\s+e\s+mezza|półtora|półtorej|uno\s+y\s+medio|una\s+y\s+media)/iu.test(phrase);
      return { match: fractionalMatch[0], index: fractionalMatch.index, weeks: oneAndHalf ? 1.5 : 2.5 };
    }

    const regex = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:через|за)\s+(один|одна|одну|два|две|три|1|2|3)\s+(?:неделю|недели|недель|неделя)(?![\p{L}\p{N}])`, 'iu');
    const match = text.match(regex);
    if (!match) return null;
    const word = match[1].toLocaleLowerCase('ru-RU');
    const values = {'один': 1, 'одна': 1, 'одну': 1, 'два': 2, 'две': 2, 'три': 3, '1': 1, '2': 2, '3': 3};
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
      "две": 2,
      "три": 3,
      "четыре": 4,
      "пять": 5,
      "шесть": 6,
      "семь": 7,
      "восемь": 8,
      "девять": 9,
      "десять": 10,
      "одиннадцать": 11,
      "двенадцать": 12,
      "тринадцать": 13,
      "четырнадцать": 14,
      "пятнадцать": 15,
      "шестнадцать": 16,
      "семнадцать": 17,
      "восемнадцать": 18,
      "девятнадцать": 19,
      "двадцать": 20,
      "двадцать один": 21,
      "двадцать два": 22,
      "двадцать три": 23,
      "двадцать четыре": 24,
      "двадцать пять": 25,
      "двадцать шесть": 26,
      "двадцать семь": 27,
      "двадцать восемь": 28,
      "двадцать девять": 29,
      "тридцать": 30,
      "тридцать один": 31
    });
    const numberPattern = String.raw`(?:двадцать\s+четыре|двадцать\s+восемь|двадцать\s+девять|двадцать\s+шесть|двадцать\s+один|двадцать\s+пять|двадцать\s+семь|тридцать\s+один|четырнадцать|восемнадцать|девятнадцать|двадцать\s+два|двадцать\s+три|одиннадцать|шестнадцать|двенадцать|тринадцать|пятнадцать|семнадцать|двадцать|тридцать|одного|четыре|восемь|девять|десять|шесть|один|одна|одну|пять|семь|два|две|три|\d{1,2})`;
    const unitPattern = String.raw`(?:день|дня|дней|сутки|суток)`;
    const prefixPattern = String.raw`(?:через)`;
    const regex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(?:(${numberPattern})\s+)?(${unitPattern})(?![\p{L}\p{N}])`,
      'iu'
    );
    const match = text.match(regex);
    if (!match) return null;
    const numberText = (match[1] || '1').toLocaleLowerCase('ru-RU');
    const days = /^\d{1,2}$/u.test(numberText) ? Number(numberText) : numbers[numberText];
    if (!Number.isInteger(days) || days < 1 || days > 31) return null;
    return { match: match[0],
      index: match.index, days };
  },


  // Відносні календарні місяці: локальні прийменники, числівники та форми одиниць.
  parseRelativeMonths(text) {
    if (typeof text !== 'string') return null;
    const nextRegex = /(?<![\p{L}\p{N}])(?:следующ(?:ем\s+месяце|его\s+месяца)|на\s+следующий\s+месяц)(?![\p{L}\p{N}])/iu;
    const nextMatch = text.match(nextRegex);
    const numberPattern = String.raw`(?:один|одна|одно|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|тринадцать|четырнадцать|пятнадцать|шестнадцать|семнадцать|восемнадцать|девятнадцать|двадцать|тридцать|\d{1,2})`;
    const unitPattern = String.raw`(?:месяц|месяца|месяцев)`;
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
      const token = relativeMatch[1].toLocaleLowerCase('ru-RU');
      const values = {
        'один':1,'одна':1,'одно':1,'одну':1,'два':2,'две':2,'три':3,'четыре':4,'пять':5,'шесть':6,'семь':7,'восемь':8,'девять':9,'десять':10,'одиннадцать':11,'двенадцать':12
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

  /** Parse locale-specific relative year expressions. */
  parseRelativeYears(text) {
    if (typeof text !== 'string') return null;
    const nextYear = /(?<![\p{L}\p{N}])(?:в\s+следующем\s+году|на\s+следующий\s+год)(?![\p{L}\p{N}])/iu.exec(text);
    if (nextYear) return { match: nextYear[0], index: nextYear.index, years: 1 };
    const halfYear = /(?<![\p{L}\p{N}])(?:через\s+полгода|через\s+пол\s+года)(?![\p{L}\p{N}])/iu.exec(text);
    if (halfYear) return { match: halfYear[0], index: halfYear.index, years: 0.5, months: 6 };
    const relativeYear = /(?<![\p{L}\p{N}])(?:через)\s+((?:\d{1,2}|(?:один|одна|одно|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать)))\s+(?:год|года|лет)(?![\p{L}\p{N}])/iu.exec(text);
    if (!relativeYear) return null;
    const token = relativeYear[1].toLocaleLowerCase('ru-RU');
    const values = { 'один': 1, 'одна': 1, 'одно': 1, 'два': 2, 'две': 2, 'три': 3, 'четыре': 4, 'пять': 5, 'шесть': 6, 'семь': 7, 'восемь': 8, 'девять': 9, 'десять': 10, 'одиннадцать': 11, 'двенадцать': 12 };
    const years = /^\d{1,2}$/u.test(token) ? Number(token) : values[token];
    if (!Number.isInteger(years) || years < 1 || years > 99) return null;
    return { match: relativeYear[0], index: relativeYear.index, years };
  },
});
