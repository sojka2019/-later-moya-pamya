// Українська мова для голосового парсера.
// Перший етап: словники та мовні конструкції.

export const ukLanguage = Object.freeze({

  locale: 'uk-UA',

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
      hour: (halfHours[match[1].toLowerCase()] + 11) % 12,
      minute: 30
    };
  },

  // Українські назви годин для розмовного часу
  ukHours: {
    першої: 1, перша: 1, першу: 1, першій: 1,
    другої: 2, друга: 2, другу: 2, другій: 2,
    третьої: 3, третя: 3, третю: 3, третій: 3,
    четвертої: 4, четверта: 4, четверту: 4, четвертій: 4,
    "п’ятої": 5, "п'ятої": 5, "пʼятої": 5,
    "п’ята": 5, "п'ята": 5, "пʼята": 5,
    "п’яту": 5, "п'яту": 5, "пʼяту": 5,
    "п’ятій": 5, "п'ятій": 5, "пʼятій": 5,
    шостої: 6, шоста: 6, шосту: 6, шостій: 6, шести: 6,
    сьомої: 7, сьома: 7, сьому: 7, сьомій: 7, семи: 7,
    восьмої: 8, восьма: 8, восьму: 8, восьмій: 8, восьми: 8, вісім: 8,
    "дев’ятої": 9, "дев'ятої": 9, "девʼятої": 9,
    "дев’ята": 9, "дев'ята": 9, "девʼята": 9,
    "дев’яту": 9, "дев'яту": 9, "девʼяту": 9,
    "дев’ятій": 9, "дев'ятій": 9, "девʼятій": 9,
    десятої: 10, десята: 10, десяту: 10, десятій: 10,
    одинадцятої: 11, одинадцята: 11, одинадцяту: 11, одинадцятій: 11,
    дванадцятої: 12, дванадцята: 12, дванадцяту: 12, дванадцятій: 12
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
      "(першої|першу|перша|першій|другої|другу|друга|другій|третьої|третю|третя|третій|четвертої|четверту|четверта|четвертій|п’ятої|п'ятої|пʼятої|п’яту|п'яту|пʼяту|п’ята|п'ята|пʼята|п’ятій|п'ятій|пʼятій|шостої|шосту|шоста|шостій|сьомої|сьому|сьома|сьомій|восьмої|восьму|восьма|восьмій|дев’ятої|дев'ятої|девʼятої|дев’яту|дев'яту|девʼяту|дев’ята|дев'ята|девʼята|дев’ятій|дев'ятій|девʼятій|десятої|десяту|десята|десятій|одинадцятої|одинадцяту|одинадцята|одинадцятій|дванадцятої|дванадцяту|дванадцята|дванадцятій)";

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

    const match = beforeMatch || toMatch || digitalMatch;

    if (!match) return null;

    const targetHour = digitalMatch && match === digitalMatch
      ? Number(match[1])
      : this.ukHours[match[1].toLowerCase()];

    return {
      match: match[0],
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
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    const minutePattern =
      "(?:[1-5][0-9]|[1-9]|" + alternatives.join("|") + ")";

    const hourPattern =
      "(1[0-2]|[1-9]|першій|першої|другій|другої|третій|третьої|четвертій|четвертої|п’ятій|п'ятій|шостій|шостої|сьомій|сьомої|восьмій|восьмої|дев’ятій|дев'ятій|десятій|десятої|одинадцятій|одинадцятої|дванадцятій|дванадцятої)";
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
      console.log("UK parseMinutesPastHour: збіг не знайдено", {
        text,
        minutePattern,
        hourPattern
      });
      return null;
    }

    console.log("UK parseMinutesPastHour: знайдено", match);

    const minuteText = match[1].toLowerCase().replace(/’/g, "'");
    const minute = minuteWords[minuteText] ?? Number(minuteText);
    const hourText = match[2].toLowerCase();
    const targetHour = /^\d+$/.test(hourText)
      ? Number(hourText)
      : this.ukHours[hourText];

    return {
      match: match[0],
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
      hour: (Number(match[1]) + 23) % 24,
      minute: 30
    };
  },

  // Український цифровий час із порядковим закінченням: "о 7-й ранку"
  parseOrdinalTime(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])(?:о|об|на|в|у)\s*(1[0-2]|[1-9])-(?:й|го|ий|а|я|ої)\s*(ранку|вранці|зранку|увечері|ввечері|вечора|дня|ночі)(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    return {
      match: match[0],
      hour: Number(match[1]),
      minute: 0,
      period: match[2].toLowerCase()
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
        wordsPattern +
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
      hour,
      minute
    };
  },
});
