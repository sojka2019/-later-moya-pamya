// Російська мова для голосового парсера.

export const ruLanguage = Object.freeze({

  locale: 'ru-RU',

  // Дробовий відносний час: "через полтора дня"
  parseFractionalDays(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])через\s+(полтора|полутора|1[,.]5)\s+дня(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    return {
      match: match[0],
      hours: 36
    };
  },

   // Російський відносний час у форматі N:MM
  parseColonRelative(text) {
    const match = text.match(
      /(?<![\p{L}\p{N}])через\s+(\d{1,2}):([0-5]\d)(?:\s+минуту)?(?![\p{L}\p{N}])/iu
    );

    if (!match) return null;

    return {
      match: match[0],
      hours: Number(match[1]),
      minutes: Number(match[2])
    };
  }

});
