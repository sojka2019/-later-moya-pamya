import { parseWeekdayExpression } from '../shared/weekday-parser.js';
import { parseCalendarDateExpression } from '../shared/calendar-date-parser.js';

// de-DE calendar dictionaries extracted from the existing index.html.
// This module contains dictionaries only; parsing rules remain in index.html for now.

export const deLanguage = Object.freeze({
  locale: 'de-DE',
  quantityUnits: Object.freeze([
    'liter', 'liters', 'kilogramm', 'kilogramme', 'gramm', 'milliliter', 'packung', 'packungen', 'stück', 'stücke', 'karton', 'kartons', 'flasche', 'flaschen', 'dose', 'dosen'
  ]),

  // Lokale Zeitmarker für den gemeinsamen quantity-guard.
  timeWords: Object.freeze([
    // Частини доби
    'morgens',
    'am Morgen',
    'vormittags',
    'am Vormittag',
    'mittags',
    'am Mittag',
    'nachmittags',
    'am Nachmittag',
    'abends',
    'am Abend',
    'nachts',
    'in der Nacht',

    // Спеціальні позначення часу
    'mittag',
    'mitternacht',

    // Одиниці часу
    'Uhr',
    'Stunde',
    'Stunden',
    'Minute',
    'Minuten',

    // Розмовні позначення часу
    'halb',
    'Viertel'
  ]),

  timePrepositions: Object.freeze([
    'um',
    'gegen',
    'nach',
    'vor'
  ]),
  
  months: Object.freeze({
    'januar': 0,
    'februar': 1,
    'märz': 2,
    'mär': 2,
    'maerz': 2,
    'april': 3,
    'mai': 4,
    'juni': 5,
    'juli': 6,
    'august': 7,
    'september': 8,
    'oktober': 9,
    'november': 10,
    'dezember': 11,
  }),
  dayWords: Object.freeze({
    'ersten': 1,
    'zweiten': 2,
    'dritten': 3,
    'vierten': 4,
    'fünften': 5,
    'sechsten': 6,
    'siebten': 7,
    'achten': 8,
    'neunten': 9,
    'zehnten': 10,
    'elften': 11,
    'zwölften': 12,
    'dreizehnten': 13,
    'vierzehnten': 14,
    'fünfzehnten': 15,
    'sechzehnten': 16,
    'siebzehnten': 17,
    'achtzehnten': 18,
    'neunzehnten': 19,
    'zwanzigsten': 20,
    'einundzwanzigsten': 21,
    'zweiundzwanzigsten': 22,
    'dreiundzwanzigsten': 23,
    'vierundzwanzigsten': 24,
    'fünfundzwanzigsten': 25,
    'sechsundzwanzigsten': 26,
    'siebenundzwanzigsten': 27,
    'achtundzwanzigsten': 28,
    'neunundzwanzigsten': 29,
    'dreißigsten': 30,
    'einunddreißigsten': 31,
  }),
  weekdays: Object.freeze({
    'montag': 1,
    'dienstag': 2,
    'mittwoch': 3,
    'donnerstag': 4,
    'freitag': 5,
    'samstag': 6,
    'sonntag': 0,
  }),

  weekdayModifiers: Object.freeze({
    next: Object.freeze(['nächste', 'nächsten', 'nächster', 'nächstes']),
    this: Object.freeze(['diese', 'diesen', 'dieser', 'dieses', 'diesem']),
    prepositions: Object.freeze(['am', 'an', 'auf']),
  }),
  weekdayOrdinals: Object.freeze({'ersten': 1, 'erste': 1, 'erstes': 1, 'zweiten': 2, 'zweite': 2, 'zweiter': 2, 'dritten': 3, 'dritte': 3, 'dritter': 3, 'vierten': 4, 'vierte': 4, 'vierter': 4}),

  parseCalendarDate(text) {
    return parseCalendarDateExpression(text, this);
  },

  parseWeekday(text) {
    return parseWeekdayExpression(text, this);
  },

  // Відносні календарні дні: мовні числівники та одиниці залишаються локальними.
  // Відносні календарні тижні: локальні числівники, одиниці та граматика.
  parseRelativeWeeks(text) {
    if (typeof text !== 'string') return null;

    const nextMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:in\s+der\s+)?nächsten\s+Woche|nächste\s+Woche|kommende\s+Woche|in\s+der\s+kommenden\s+Woche)(?![\p{L}\p{N}])`, 'iu'));
    if (nextMatch) return { match: nextMatch[0], index: nextMatch.index, weeks: 1 };

    const fractionalMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:in|nach))\s+((?:anderthalb|anderthalbe|eineinhalb|zweieinhalb))\s+(?:(?:Woche|Wochen))(?![\p{L}\p{N}])`, 'iu'));
    if (fractionalMatch) {
      const phrase = fractionalMatch[1].toLocaleLowerCase('de-DE');
      const oneAndHalf = /(?:півтора|півтори|полтора|полторы|anderthalb|anderthalbe|eineinhalb|one\s+and\s+a?\s*half|un\s+et\s+demi|une\s+et\s+demie|uno\s+e\s+mezzo|una\s+e\s+mezza|półtora|półtorej|uno\s+y\s+medio|una\s+y\s+media)/iu.test(phrase);
      return { match: fractionalMatch[0], index: fractionalMatch.index, weeks: oneAndHalf ? 1.5 : 2.5 };
    }

    const regex = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:in|nach)\s+(einer|einen|eine|zwei|drei|ein|1|2|3)\s+(?:Woche|Wochen)(?![\p{L}\p{N}])`, 'iu');
    const match = text.match(regex);
    if (!match) return null;
    const word = match[1].toLocaleLowerCase('de-DE');
    const values = {'eine': 1, 'ein': 1, 'einer': 1, 'einen': 1, 'zwei': 2, 'drei': 3, '1': 1, '2': 2, '3': 3};
    const weeks = values[word];
    if (!Number.isInteger(weeks) || weeks < 1 || weeks > 3) return null;
    return { match: match[0],
      index: match.index, weeks };
  },

  parseRelativeDays(text) {
    if (typeof text !== 'string') return null;
    const numbers = Object.freeze({
      "ein": 1,
      "eine": 1,
      "einen": 1,
      "einem": 1,
      "einer": 1,
      "eins": 1,
      "zwei": 2,
      "drei": 3,
      "vier": 4,
      "fünf": 5,
      "sechs": 6,
      "sieben": 7,
      "acht": 8,
      "neun": 9,
      "zehn": 10,
      "elf": 11,
      "zwölf": 12,
      "dreizehn": 13,
      "vierzehn": 14,
      "fünfzehn": 15,
      "sechzehn": 16,
      "siebzehn": 17,
      "achtzehn": 18,
      "neunzehn": 19,
      "zwanzig": 20,
      "einundzwanzig": 21,
      "zweiundzwanzig": 22,
      "dreiundzwanzig": 23,
      "vierundzwanzig": 24,
      "fünfundzwanzig": 25,
      "sechsundzwanzig": 26,
      "siebenundzwanzig": 27,
      "achtundzwanzig": 28,
      "neunundzwanzig": 29,
      "dreißig": 30,
      "einunddreißig": 31
    });
    const numberPattern = String.raw`(?:siebenundzwanzig|sechsundzwanzig|zweiundzwanzig|dreiundzwanzig|vierundzwanzig|fünfundzwanzig|achtundzwanzig|neunundzwanzig|einundzwanzig|einunddreißig|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwanzig|dreißig|sieben|einen|einem|einer|sechs|zwölf|eine|eins|zwei|drei|vier|fünf|acht|neun|zehn|ein|elf|\d{1,2})`;
    const unitPattern = String.raw`(?:Tag|Tage|Tagen)`;
    const prefixPattern = String.raw`(?:in)`;
    const regex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(?:(${numberPattern})\s+)?(${unitPattern})(?![\p{L}\p{N}])`,
      'iu'
    );
    const match = text.match(regex);
    if (!match) return null;
    const numberText = (match[1] || '1').toLocaleLowerCase('de-DE');
    const days = /^\d{1,2}$/u.test(numberText) ? Number(numberText) : numbers[numberText];
    if (!Number.isInteger(days) || days < 1 || days > 31) return null;
    return { match: match[0],
      index: match.index, days };
  },


  // Відносні календарні місяці: локальні прийменники, числівники та форми одиниць.
  parseRelativeMonths(text) {
    if (typeof text !== 'string') return null;
    const nextRegex = /(?<![\p{L}\p{N}])(?:im\s+nächsten\s+Monat|im\s+kommenden\s+Monat|nächsten\s+Monat|kommenden\s+Monat)(?![\p{L}\p{N}])/iu;
    const nextMatch = text.match(nextRegex);
    const numberPattern = String.raw`(?:ein|eine|einen|einem|einer|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|\d{1,2})`;
    const unitPattern = String.raw`(?:Monat|Monate|Monaten)`;
    const prefixPattern = String.raw`(?:in)`;
    const relativeRegex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(${numberPattern})\s+${unitPattern}(?![\p{L}\p{N}])`,
      'iu'
    );
    const relativeMatch = text.match(relativeRegex);
    let match = nextMatch || relativeMatch;
    if (!match) return null;

    let months = 1;
    if (relativeMatch && match === relativeMatch) {
      const token = relativeMatch[1].toLocaleLowerCase('de-DE');
      const values = {
        'ein':1,'eine':1,'einen':1,'einem':1,'einer':1,'eins':1,'zwei':2,'drei':3,'vier':4,'fünf':5,'sechs':6,'sieben':7,'acht':8,'neun':9,'zehn':10,'elf':11,'zwölf':12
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

  // Deutsche Tageszeiten: die Umrechnung erfolgt nur zusammen mit einer Uhrzeit.
  parseDayPeriod(text) {
    if (typeof text !== 'string') return null;
    const match = /(?<![\p{L}\p{N}])(?<period>morgens|am\s+Morgen|vormittags|am\s+Vormittag|mittags|am\s+Mittag|nachmittags|am\s+Nachmittag|abends|am\s+Abend|nachts|in\s+der\s+Nacht)(?![\p{L}\p{N}])/iu.exec(text);
    if (!match) return null;
    const token = match.groups.period.toLocaleLowerCase('de-DE');
    let period = 'day';
    if (/morgen|vormittag/u.test(token)) period = 'morning';
    else if (/mittag|nachmittag/u.test(token)) period = 'afternoon';
    else if (/abend/u.test(token)) period = 'evening';
    else if (/nacht/u.test(token)) period = 'night';
    return { match: match[0], index: match.index, period };
  },

  // Deutsche Tageszeiten: alle Marker im ursprünglichen Text erkennen.
  parseDayPeriods(text) {
    if (typeof text !== 'string') return [];

    const regex =
      /(?<![\p{L}\p{N}])(?<period>am\s+Morgen|vormittags|morgens|am\s+Vormittag|am\s+Mittag|mittags|am\s+Nachmittag|nachmittags|am\s+Abend|abends|in\s+der\s+Nacht|nachts)(?![\p{L}\p{N}])/giu;

    const results = [];

    for (const match of text.matchAll(regex)) {
      const token = match.groups.period.toLocaleLowerCase('de-DE');

      let category;
      let kind = 'period';

      if (/morgen|vormittag/u.test(token)) {
        category = 'morning';
      } else if (/nachmittag/u.test(token)) {
        category = 'afternoon';
      } else if (token === 'mittags' || token === 'am mittag') {
        category = 'noon';
        kind = 'exact';
      } else if (/abend/u.test(token)) {
        category = 'evening';
      } else if (/nacht/u.test(token)) {
        category = 'night';
      } else {
        continue;
      }

      results.push({
        match: match[0],
        index: match.index,
        end: match.index + match[0].length,
        token,
        category,
        kind
      });
    }

    // Повертаємо маркери в порядку їх появи в початковому тексті.
    results.sort((a, b) => a.index - b.index);

    return results;
  },

  applyDayPeriod(hour, period) {
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) return null;
    if (!period || period === 'day') return hour;
    if (period === 'morning') return hour === 12 ? 0 : hour;
    if (period === 'afternoon' || period === 'evening') return hour === 12 ? 12 : (hour < 12 ? hour + 12 : hour);
    if (period === 'night') return hour === 12 ? 0 : hour;
    return hour;
  },

  // Deutsche absolute Uhrzeit: nach, vor, halb, Viertel sowie digitale Formen.
  parseAbsoluteTime(text) {
    if (typeof text !== 'string') return null;
    const numbers = {
      null: 0, eins: 1, ein: 1, eine: 1, zwei: 2, drei: 3, vier: 4,
      fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10,
      elf: 11, zwölf: 12, dreizehn: 13, vierzehn: 14, fünfzehn: 15,
      sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19,
      zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50
    };
    const units = { ein: 1, zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9 };
    for (const [tens, word] of [[20, 'zwanzig'], [30, 'dreißig'], [40, 'vierzig'], [50, 'fünfzig']]) {
      for (const [unitWord, unit] of Object.entries(units)) numbers[`${unitWord}und${word}`] = tens + unit;
    }
    const getNumber = token => /^\d+$/u.test(token) ? Number(token) : numbers[token.toLocaleLowerCase('de-DE')];
    const minutePattern = Object.keys(numbers).filter(k => numbers[k] >= 1 && numbers[k] <= 59).sort((a,b) => b.length-a.length).join('|');
    const hourPattern = 'zwölf|elf|zehn|neun|acht|sieben|sechs|fünf|vier|drei|zwei|eins|ein|\\d{1,2}';
    const candidates = [];
    const add = (m, hour, minute, method) => {
      if (!m || !Number.isInteger(hour) || !Number.isInteger(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return;
      let index = m.index;
      let match = m[0];
      const prefix = text.slice(0, index).match(/(?:um|gegen)\s*$/iu);
      if (prefix) { index -= prefix[0].length; match = prefix[0] + match; }
      candidates.push({ match, index, hour, minute, method });
    };

    const digital = /(?<![\p{L}\p{N}])(?:um\s+)?(\d{1,2}):(\d{2})(?:\s*Uhr)?(?![\p{L}\p{N}])/iu.exec(text);
    if (digital) add(digital, Number(digital[1]), Number(digital[2]), 'digitalClock');

    const hourOnly = /(?<![\p{L}\p{N}])(?:um\s+)?(\d{1,2}|eins|ein|eine|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwanzig|einundzwanzig|zweiundzwanzig|dreiundzwanzig)(?:\s+Uhr)?(?![\p{L}\p{N}])/iu.exec(text);
    if (hourOnly) {
      const hour = getNumber(hourOnly[1]);
      if (Number.isInteger(hour) && hour >= 0 && hour <= 23) add(hourOnly, hour, 0, 'spokenHour');
    }

    const uhrMinutes = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:um\s+)?(?<hour>\d{1,2}|eins|ein|eine|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwanzig|einundzwanzig|zweiundzwanzig|dreiundzwanzig)\s+Uhr\s+(?<minute>${minutePattern}|\d{1,2})(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (uhrMinutes) {
      const hour = getNumber(uhrMinutes.groups.hour);
      const minute = getNumber(uhrMinutes.groups.minute);
      if (Number.isInteger(hour) && Number.isInteger(minute)) add(uhrMinutes, hour, minute, 'germanUhrMinutes');
    }

    const spoken = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?<a>${minutePattern}|\d{1,2})\s+nach\s+(?<b>${hourPattern})|(?<c>${minutePattern}|\d{1,2})\s+vor\s+(?<d>${hourPattern})|halb\s+(?<e>${hourPattern})|viertel\s+(?<dir>nach|vor)\s+(?<f>${hourPattern}))(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (spoken) {
      let hour, minute;
      if (spoken.groups.a) { hour = getNumber(spoken.groups.b); minute = getNumber(spoken.groups.a); }
      else if (spoken.groups.c) { hour = getNumber(spoken.groups.d) - 1; minute = 60 - getNumber(spoken.groups.c); }
      else if (spoken.groups.e) { hour = getNumber(spoken.groups.e) - 1; minute = 30; }
      else { hour = getNumber(spoken.groups.f) - (spoken.groups.dir === 'vor' ? 1 : 0); minute = spoken.groups.dir === 'vor' ? 45 : 15; }
      if (hour < 0) hour = 23;
      add(spoken, hour, minute, 'germanConversational');
    }

    const halfDigital = /(?<![\p{L}\p{N}])(?<n>\d{1,2}|[a-zäöüß]+(?:und[a-zäöüß]+)?)\s+(?:uhr\s+)?(?<dir>nach|vor)\s+(?<h>\d{1,2}):30(?:\s*uhr)?(?![\p{L}\p{N}])/iu.exec(text);
    if (halfDigital) {
      const n = getNumber(halfDigital.groups.n), h = Number(halfDigital.groups.h);
      if (Number.isFinite(n) && n >= 1 && n <= 29 && h >= 1 && h <= 12) add(halfDigital, h, halfDigital.groups.dir === 'nach' ? 30+n : 30-n, 'germanHalfDigital');
    }
    if (!candidates.length) return null;
    candidates.sort((a,b) => a.index-b.index || b.match.length-a.match.length);
    const best = candidates[0];

    return {
      type: 'clockTime',
      match: best.match,
      index: best.index,
      end: best.index + best.match.length,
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
    const nextYear = /(?<![\p{L}\p{N}])(?:(?:im\s+)?nächsten\s+Jahr|(?:im\s+)?kommenden\s+Jahr|nächstes\s+Jahr)(?![\p{L}\p{N}])/iu.exec(text);
    if (nextYear) return { match: nextYear[0], index: nextYear.index, years: 1 };
    const halfYear = /(?<![\p{L}\p{N}])(?:in\s+einem\s+halben\s+Jahr|in\s+einem\s+halbem\s+Jahr)(?![\p{L}\p{N}])/iu.exec(text);
    if (halfYear) return { match: halfYear[0], index: halfYear.index, years: 0.5, months: 6 };
    const relativeYear = /(?<![\p{L}\p{N}])(?:in)\s+((?:\d{1,2}|(?:ein|eine|einen|einem|einer|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf)))\s+(?:Jahr|Jahre|Jahren)(?![\p{L}\p{N}])/iu.exec(text);
    if (!relativeYear) return null;
    const token = relativeYear[1].toLocaleLowerCase('de-DE');
    const values = { 'ein': 1, 'eine': 1, 'einen': 1, 'einem': 1, 'einer': 1, 'eins': 1, 'zwei': 2, 'drei': 3, 'vier': 4, 'fünf': 5, 'sechs': 6, 'sieben': 7, 'acht': 8, 'neun': 9, 'zehn': 10, 'elf': 11, 'zwölf': 12 };
    const years = /^\d{1,2}$/u.test(token) ? Number(token) : values[token];
    if (!Number.isInteger(years) || years < 1 || years > 99) return null;
    return { match: relativeYear[0], index: relativeYear.index, years };
  },
});
