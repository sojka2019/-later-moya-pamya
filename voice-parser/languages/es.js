import { parseWeekdayExpression } from '../shared/weekday-parser.js';
import { parseCalendarDateExpression } from '../shared/calendar-date-parser.js';

// es-ES calendar dictionaries extracted from the existing index.html.
// This module contains dictionaries only; parsing rules remain in index.html for now.

export const esLanguage = Object.freeze({
  locale: 'es-ES',
  quantityUnits: Object.freeze([
    'litro', 'litros', 'kilogramo', 'kilogramos', 'gramo', 'gramos', 'mililitro', 'paquete', 'paquetes', 'pieza', 'piezas', 'caja', 'cajas', 'botella', 'botellas', 'lata', 'latas'
  ]),
  months: Object.freeze({
    'enero': 0,
    'ene': 0,
    'febrero': 1,
    'feb': 1,
    'marzo': 2,
    'mar': 2,
    'abril': 3,
    'abr': 3,
    'mayo': 4,
    'junio': 5,
    'jun': 5,
    'julio': 6,
    'jul': 6,
    'agosto': 7,
    'ago': 7,
    'septiembre': 8,
    'sep': 8,
    'octubre': 9,
    'oct': 9,
    'noviembre': 10,
    'nov': 10,
    'diciembre': 11,
    'dic': 11,
  }),
  dayWords: Object.freeze({
    'primero': 1,
    'uno': 1,
    'una': 1,
    'dos': 2,
    'tres': 3,
    'cuatro': 4,
    'cinco': 5,
    'seis': 6,
    'siete': 7,
    'ocho': 8,
    'nueve': 9,
    'diez': 10,
    'once': 11,
    'doce': 12,
    'trece': 13,
    'catorce': 14,
    'quince': 15,
    'dieciséis': 16,
    'diecisiete': 17,
    'dieciocho': 18,
    'diecinueve': 19,
    'veinte': 20,
    'veintiuno': 21,
    'veintidós': 22,
    'veintitrés': 23,
    'veinticuatro': 24,
    'veinticinco': 25,
    'veintiséis': 26,
    'veintisiete': 27,
    'veintiocho': 28,
    'veintinueve': 29,
    'treinta': 30,
    'treinta y uno': 31,
  }),
  weekdays: Object.freeze({
    'lunes': 1,
    'martes': 2,
    'miércoles': 3,
    'jueves': 4,
    'viernes': 5,
    'sábado': 6,
    'domingo': 0,
  }),

  weekdayModifiers: Object.freeze({
    next: Object.freeze(['próximo', 'próxima', 'próximos', 'próximas', 'siguiente', 'siguientes']),
    this: Object.freeze(['este', 'esta', 'estos', 'estas']),
    prepositions: Object.freeze(['el']),
  }),
  weekdayOrdinals: Object.freeze({'primer': 1, 'primero': 1, 'primera': 1, 'segundo': 2, 'segunda': 2, 'tercero': 3, 'tercera': 3, 'cuarto': 4, 'cuarta': 4}),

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

    const nextMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:la\s+próxima\s+semana|la\s+proxima\s+semana|próxima\s+semana|proxima\s+semana)(?![\p{L}\p{N}])`, 'iu'));
    if (nextMatch) return { match: nextMatch[0], index: nextMatch.index, weeks: 1 };

    const fractionalMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:en|dentro\s+de))\s+((?:uno\s+y\s+medio|una\s+y\s+media|dos\s+y\s+medio|dos\s+y\s+media))\s+(?:(?:semana|semanas))(?![\p{L}\p{N}])`, 'iu'));
    if (fractionalMatch) {
      const phrase = fractionalMatch[1].toLocaleLowerCase('es-ES');
      const oneAndHalf = /(?:півтора|півтори|полтора|полторы|anderthalb|anderthalbe|eineinhalb|one\s+and\s+a?\s*half|un\s+et\s+demi|une\s+et\s+demie|uno\s+e\s+mezzo|una\s+e\s+mezza|półtora|półtorej|uno\s+y\s+medio|una\s+y\s+media)/iu.test(phrase);
      return { match: fractionalMatch[0], index: fractionalMatch.index, weeks: oneAndHalf ? 1.5 : 2.5 };
    }

    const regex = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:en|dentro\s+de)\s+(tres|una|uno|dos|un|1|2|3)\s+(?:semana|semanas)(?![\p{L}\p{N}])`, 'iu');
    const match = text.match(regex);
    if (!match) return null;
    const word = match[1].toLocaleLowerCase('es-ES');
    const values = {'una': 1, 'un': 1, 'uno': 1, 'dos': 2, 'tres': 3, '1': 1, '2': 2, '3': 3};
    const weeks = values[word];
    if (!Number.isInteger(weeks) || weeks < 1 || weeks > 3) return null;
    return { match: match[0],
      index: match.index, weeks };
  },

  parseRelativeDays(text) {
    if (typeof text !== 'string') return null;
    const numbers = Object.freeze({
      "un": 1,
      "uno": 1,
      "una": 1,
      "dos": 2,
      "tres": 3,
      "cuatro": 4,
      "cinco": 5,
      "seis": 6,
      "siete": 7,
      "ocho": 8,
      "nueve": 9,
      "diez": 10,
      "once": 11,
      "doce": 12,
      "trece": 13,
      "catorce": 14,
      "quince": 15,
      "dieciséis": 16,
      "dieciseis": 16,
      "diecisiete": 17,
      "dieciocho": 18,
      "diecinueve": 19,
      "veinte": 20,
      "veintiuno": 21,
      "veintidós": 22,
      "veintidos": 22,
      "veintitrés": 23,
      "veintitres": 23,
      "veinticuatro": 24,
      "veinticinco": 25,
      "veintiséis": 26,
      "veintiseis": 26,
      "veintisiete": 27,
      "veintiocho": 28,
      "veintinueve": 29,
      "treinta": 30,
      "treinta y uno": 31
    });
    const numberPattern = String.raw`(?:treinta\s+y\s+uno|veinticuatro|veinticinco|veintisiete|veintinueve|diecisiete|diecinueve|veintitrés|veintitres|veintiséis|veintiseis|veintiocho|dieciséis|dieciseis|dieciocho|veintiuno|veintidós|veintidos|catorce|treinta|cuatro|quince|veinte|cinco|siete|nueve|trece|tres|seis|ocho|diez|once|doce|uno|una|dos|un|\d{1,2})`;
    const unitPattern = String.raw`(?:día|días|dia|dias)`;
    const prefixPattern = String.raw`(?:dentro\s+de|en)`;
    const regex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(?:(${numberPattern})\s+)?(${unitPattern})(?![\p{L}\p{N}])`,
      'iu'
    );
    const match = text.match(regex);
    if (!match) return null;
    const numberText = (match[1] || '1').toLocaleLowerCase('es-ES');
    const days = /^\d{1,2}$/u.test(numberText) ? Number(numberText) : numbers[numberText];
    if (!Number.isInteger(days) || days < 1 || days > 31) return null;
    return { match: match[0],
      index: match.index, days };
  },


  // Відносні календарні місяці: локальні прийменники, числівники та форми одиниць.
  parseRelativeMonths(text) {
    if (typeof text !== 'string') return null;
    const nextRegex = /(?<![\p{L}\p{N}])(?:el\s+próximo\s+mes|el\s+proximo\s+mes|próximo\s+mes|proximo\s+mes)(?![\p{L}\p{N}])/iu;
    const nextMatch = text.match(nextRegex);
    const numberPattern = String.raw`(?:un|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|\d{1,2})`;
    const unitPattern = String.raw`(?:mes|meses)`;
    const prefixPattern = String.raw`(?:en|dentro de)`;
    const relativeRegex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(${numberPattern})\s+${unitPattern}(?![\p{L}\p{N}])`,
      'iu'
    );
    const relativeMatch = text.match(relativeRegex);
    let match = nextMatch || relativeMatch;
    if (!match) return null;

    let months = 1;
    if (relativeMatch && match === relativeMatch) {
      const token = relativeMatch[1].toLocaleLowerCase('es-ES');
      const values = {
        'un':1,'uno':1,'una':1,'dos':2,'tres':3,'cuatro':4,'cinco':5,'seis':6,'siete':7,'ocho':8,'nueve':9,'diez':10,'once':11,'doce':12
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

  // Spanish absolute clock time: digital, spoken hours and colloquial expressions.
  clockHours: Object.freeze({
    una: 1, un: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5,
    seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11,
    doce: 12, trece: 13, catorce: 14, quince: 15, dieciséis: 16,
    dieciseis: 16, diecisiete: 17, dieciocho: 18, diecinueve: 19,
    veinte: 20, veintiuno: 21, veintiuna: 21, veintidós: 22,
    veintidos: 22, veintitrés: 23, veintitres: 23
  }),

  parseDayPeriod(text) {
    if (typeof text !== 'string') return null;
    const match = /(?<![\p{L}\p{N}])(?<period>antes\s+del\s+mediodía|antes\s+del\s+mediodia|por\s+la\s+mañana|de\s+la\s+mañana|por\s+la\s+tarde|de\s+la\s+tarde|por\s+la\s+noche|de\s+la\s+noche|después\s+del\s+almuerzo|despues\s+del\s+almuerzo|de\s+mañana|de\s+tarde|de\s+noche|mañana|tarde|noche)(?![\p{L}\p{N}])/iu.exec(text);
    if (!match) return null;
    const token = match.groups.period.toLocaleLowerCase('es-ES').replace(/\s+/gu, ' ');
    const period = /mañana|antes\s+del\s+mediodía|antes\s+del\s+mediodia/u.test(token) ? 'morning'
      : /tarde|después\s+del\s+almuerzo|despues\s+del\s+almuerzo/u.test(token) ? 'afternoon' : 'night';
    return { match: match[0], index: match.index, period, token };
  },

  parseDayPeriods(text) {
    if (typeof text !== 'string') return [];

    const regex = /(?<![\p{L}\p{N}])(?<token>antes\s+del\s+mediodía|antes\s+del\s+mediodia|después\s+del\s+almuerzo|despues\s+del\s+almuerzo|por\s+la\s+mañana|de\s+la\s+mañana|por\s+la\s+tarde|de\s+la\s+tarde|por\s+la\s+noche|de\s+la\s+noche|de\s+noche|mediodía|mediodia|medianoche)(?![\p{L}\p{N}])/giu;

    const results = [];

    for (const match of text.matchAll(regex)) {
      const token = match.groups.token
        .toLocaleLowerCase('es-ES')
        .replace(/\s+/gu, ' ');

      let category;
      let kind = 'period';

      if (/^mediod[ií]a$/u.test(token)) {
        category = 'noon';
        kind = 'exact';
      } else if (token === 'medianoche') {
        category = 'midnight';
        kind = 'exact';
      } else if (/mañana|antes\s+del\s+mediod[ií]a/u.test(token)) {
        category = 'morning';
      } else if (/tarde|despu[eé]s\s+del\s+almuerzo/u.test(token)) {
        category = 'afternoon';
      } else if (/noche/u.test(token)) {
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

    results.sort((a, b) => a.index - b.index);

    return results;
  },

  applyDayPeriod(hour, period) {
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) return null;
    if (period === 'morning') return hour;
    if (period === 'afternoon') return hour === 12 ? 12 : (hour < 12 ? hour + 12 : hour);
    if (period === 'night') return hour === 12 ? 0 : (hour < 12 ? hour + 12 : hour);
    return hour;
  },

  parseAbsoluteTime(text) {
    if (typeof text !== 'string') return null;
    const candidates = [];
    const add = (m, hour, minute, method) => {
      if (!m || !Number.isInteger(hour) || !Number.isInteger(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return;
      let index = m.index, match = m[0];
      const prefix = text.slice(0, index).match(/(?<![\p{L}\p{N}])(?:a\s+las|a\s+la|a|sobre\s+las)\s*$/iu);
      if (prefix) { index -= prefix[0].length; match = prefix[0] + match; }
      candidates.push({ match, index, hour, minute, method });
    };
    const getHour = token => /^\d+$/u.test(token) ? Number(token) : this.clockHours[token.toLocaleLowerCase('es-ES')];
    const hourWords = Object.keys(this.clockHours).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
    const minuteValues = {
      cero: 0, uno: 1, una: 1, un: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9,
      diez: 10, once: 11, doce: 12, trece: 13, catorce: 14, quince: 15, dieciséis: 16, dieciseis: 16,
      diecisiete: 17, dieciocho: 18, diecinueve: 19, veinte: 20, veintiuno: 21, veintiún: 21, veintiun: 21,
      veintidós: 22, veintidos: 22, veintitrés: 23, veintitres: 23, veinticuatro: 24, veinticinco: 25,
      veintiséis: 26, veintiseis: 26, veintisiete: 27, veintiocho: 28, veintinueve: 29,
      treinta: 30, cuarenta: 40, cincuenta: 50
    };
    const spanishUnits = { 1: ['uno', 'una', 'un'], 2: ['dos'], 3: ['tres'], 4: ['cuatro'], 5: ['cinco'], 6: ['seis'], 7: ['siete'], 8: ['ocho'], 9: ['nueve'] };
    for (const [tens, tensWord] of [[30, 'treinta'], [40, 'cuarenta'], [50, 'cincuenta']]) {
      for (const [unit, forms] of Object.entries(spanishUnits)) {
        for (const form of forms) minuteValues[`${tensWord} y ${form}`] = tens + Number(unit);
      }
    }
    const minuteWords = Object.keys(minuteValues).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|') + '|\\d{1,2}';

    const digital = /(?<![\p{L}\p{N}])(?:(?:a\s+las|a\s+la)\s*)?(\d{1,2})\s*(?::|\.|h)\s*(\d{1,2})(?![\p{L}\p{N}]|:\d)/iu.exec(text);
    if (digital) {
      const hour = Number(digital[1]), minute = Number(digital[2]);
      if (hour > 23 || minute > 59) return null;
      add(digital, hour, minute, 'spanishDigital');
    } else if (/(?<![\p{L}\p{N}])(?:(?:a\s+las|a\s+la)\s*)?\d{1,2}\s*(?::|\.|h)\s*\d{1,2}/iu.test(text)) return null;

    const spoken = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:a\s+las|a\s+la)\s+)?(?<hour>${hourWords}|\d{1,2})(?:\s+horas?)?(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (spoken) {
      const h = getHour(spoken.groups.hour);
      if (Number.isInteger(h)) {
        let minute = 0, match = spoken[0], method = 'spanishSpokenHour';
        const tail = text.slice(spoken.index + spoken[0].length);
        const half = /^\s+y\s+media(?![\p{L}\p{N}])/iu.exec(tail);
        const quarter = /^\s+y\s+cuarto(?![\p{L}\p{N}])/iu.exec(tail);
        const minutes = new RegExp(String.raw`^\s+y\s+(?<minute>${minuteWords})(?![\p{L}\p{N}])`, 'iu').exec(tail);
        const minusQuarter = /^\s+menos\s+cuarto(?![\p{L}\p{N}])/iu.exec(tail);
        const minusMinutes = new RegExp(String.raw`^\s+menos\s+(?<minute>cuarto|${minuteWords})(?![\p{L}\p{N}])`, 'iu').exec(tail);
        if (half) { minute = 30; match += half[0]; method = 'spanishHalfPast'; }
        else if (quarter) { minute = 15; match += quarter[0]; method = 'spanishQuarterPast'; }
        else if (minutes) {
          const token = minutes.groups.minute.toLocaleLowerCase('es-ES');
          minute = /^\d+$/u.test(token) ? Number(token) : minuteValues[token];
          match += minutes[0];
          method = 'spanishMinutesPast';
        }
        else if (minusQuarter || minusMinutes) {
          const token = (minusMinutes?.groups.minute || 'cuarto').toLocaleLowerCase('es-ES');
          const amount = token === 'cuarto' ? 15 : (/^\d+$/u.test(token) ? Number(token) : minuteValues[token]);
          minute = 60 - amount;
          match += (minusMinutes || minusQuarter)[0];
          method = 'spanishMinutesTo';
        }
        const adjustedHour = (minusQuarter || minusMinutes) ? (h + 23) % 24 : h;
        add({0:match,index:spoken.index}, adjustedHour, minute, method);
      }
    }

    if (!candidates.length) return null;

    candidates.sort((a, b) =>
      a.index - b.index || b.match.length - a.match.length
    );

    const best = candidates[0];
    const end = best.index + best.match.length;

    return {
      type: 'clockTime',
      match: text.slice(best.index, end),
      index: best.index,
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
    const nextYear = /(?<![\p{L}\p{N}])(?:el\s+próximo\s+año|el\s+proximo\s+año|el\s+año\s+que\s+viene|el\s+ano\s+que\s+viene)(?![\p{L}\p{N}])/iu.exec(text);
    if (nextYear) return { match: nextYear[0], index: nextYear.index, years: 1 };
    const halfYear = /(?<![\p{L}\p{N}])(?:(?:en|dentro\s+de)\s+medio\s+año|(?:en|dentro\s+de)\s+medio\s+ano)(?![\p{L}\p{N}])/iu.exec(text);
    if (halfYear) return { match: halfYear[0], index: halfYear.index, years: 0.5, months: 6 };
    const relativeYear = /(?<![\p{L}\p{N}])(?:(?:en|dentro\s+de))\s+((?:\d{1,2}|(?:un|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)))\s+(?:año|años)(?![\p{L}\p{N}])/iu.exec(text);
    if (!relativeYear) return null;
    const token = relativeYear[1].toLocaleLowerCase('es-ES');
    const values = { 'un': 1, 'uno': 1, 'una': 1, 'dos': 2, 'tres': 3, 'cuatro': 4, 'cinco': 5, 'seis': 6, 'siete': 7, 'ocho': 8, 'nueve': 9, 'diez': 10, 'once': 11, 'doce': 12 };
    const years = /^\d{1,2}$/u.test(token) ? Number(token) : values[token];
    if (!Number.isInteger(years) || years < 1 || years > 99) return null;
    return { match: relativeYear[0], index: relativeYear.index, years };
  },
});
