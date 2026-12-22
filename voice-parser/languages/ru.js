// Російська мова для голосового парсера.

export const ruLanguage = Object.freeze({

  locale: 'ru-RU',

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
      hour: resultHour,
      minute: 60 - minutes[match[1].toLowerCase()]
    };
  },

  // Російський розмовний час: "без десяти минут восемь"
  parseMinutesBefore(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])без\s+(?:(четверти\s+)|(?:(пяти|пять|5|десяти|десять|10|пятнадцати|пятнадцать|15|двадцати|двадцать|20)\s+(?:минут\s+)?))(?:(?:и\s+)?(?:в\s+)?)?(один|одна|одного|одной|два|две|двух|три|трех|трёх|четыре|четырех|четырёх|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|час|часа|2[0-3]|1[0-9]|[1-9])(?::00)?(?:\s+(утра|утром|вечера|вечером|ночи|ночью|дня|днем|днём))?(?![\p{L}\p{N}])/iu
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
          hour: targetHour - 1,
          minute: 50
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
      hour: 23,
      minute: 60 - minutes[match[1].toLowerCase()]
    };
  },

});
