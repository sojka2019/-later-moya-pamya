import { parseWeekdayExpression } from '../shared/weekday-parser.js';
import { parseCalendarDateExpression } from '../shared/calendar-date-parser.js';

// fr-FR calendar dictionaries extracted from the existing index.html.
// This module contains dictionaries only; parsing rules remain in index.html for now.

export const frLanguage = Object.freeze({
  locale: 'fr-FR',
  quantityUnits: Object.freeze([
    'litre', 'litres', 'kilogramme', 'kilogrammes', 'gramme', 'grammes', 'millilitre', 'paquet', 'paquets', 'pièce', 'pièces', 'boîte', 'boîtes', 'bouteille', 'bouteilles'
  ]),
  months: Object.freeze({
    'janvier': 0,
    'janv': 0,
    'février': 1,
    'févr': 1,
    'fevrier': 1,
    'fevr': 1,
    'mars': 2,
    'avril': 3,
    'avr': 3,
    'mai': 4,
    'juin': 5,
    'juillet': 6,
    'juil': 6,
    'août': 7,
    'aout': 7,
    'septembre': 8,
    'sept': 8,
    'octobre': 9,
    'oct': 9,
    'novembre': 10,
    'nov': 10,
    'décembre': 11,
    'déc': 11,
    'decembre': 11,
    'dec': 11,
  }),
  dayWords: Object.freeze({
    'premier': 1,
    'première': 1,
    'deuxième': 2,
    'troisième': 3,
    'quatrième': 4,
    'cinquième': 5,
    'sixième': 6,
    'septième': 7,
    'huitième': 8,
    'neuvième': 9,
    'dixième': 10,
    'onzième': 11,
    'douzième': 12,
    'treizième': 13,
    'quatorzième': 14,
    'quinzième': 15,
    'quinze': 15,
    'seizième': 16,
    'dix-septième': 17,
    'dix-huitième': 18,
    'dix-neuvième': 19,
    'vingtième': 20,
    'vingt et unième': 21,
    'vingt et un': 21,
    'vingt-deuxième': 22,
    'vingt-deux': 22,
    'vingt-troisième': 23,
    'vingt-quatrième': 24,
    'vingt-cinquième': 25,
    'vingt-sixième': 26,
    'vingt-septième': 27,
    'vingt-huitième': 28,
    'vingt-neuvième': 29,
    'trentième': 30,
    'trente et unième': 31,
    'vingt deux': 22,
    'vingt quatre': 24,
    'vingt cinq': 25,
    'vingt six': 26,
    'vingt sept': 27,
    'vingt huit': 28,
    'vingt neuf': 29,
    'vingt et deux': 22,
    'vingt et trois': 23,
    'un': 1,
    'deux': 2,
    'trois': 3,
    'quatre': 4,
    'cinq': 5,
    'six': 6,
    'sept': 7,
    'huit': 8,
    'neuf': 9,
    'dix': 10,
    'onze': 11,
    'douze': 12,
    'treize': 13,
    'quatorze': 14,
    'seize': 16,
    'dix-sept': 17,
    'dix-huit': 18,
    'dix-neuf': 19,
    'vingt': 20,
    'vingt-trois': 23,
    'vingt-quatre': 24,
    'vingt-cinq': 25,
    'vingt-six': 26,
    'vingt-sept': 27,
    'vingt-huit': 28,
    'vingt-neuf': 29,
    'trente': 30,
    'trente et un': 31,
  }),
  weekdays: Object.freeze({
    'lundi': 1,
    'mardi': 2,
    'mercredi': 3,
    'jeudi': 4,
    'vendredi': 5,
    'samedi': 6,
    'dimanche': 0,
  }),

  weekdayModifiers: Object.freeze({
    next: Object.freeze(['prochain', 'prochaine', 'prochains', 'prochaines']),
    this: Object.freeze(['ce', 'cet', 'cette']),
    prepositions: Object.freeze(['le']),
  }),
  weekdayOrdinals: Object.freeze({'premier': 1, 'première': 1, 'deuxième': 2, 'second': 2, 'seconde': 2, 'troisième': 3, 'quatrième': 4}),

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

    const nextMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:la\s+semaine\s+prochaine|semaine\s+prochaine)(?![\p{L}\p{N}])`, 'iu'));
    if (nextMatch) return { match: nextMatch[0], index: nextMatch.index, weeks: 1 };

    const fractionalMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:dans|après))\s+((?:un\s+et\s+demi|une\s+et\s+demie|deux\s+et\s+demi))\s+(?:(?:semaine|semaines))(?![\p{L}\p{N}])`, 'iu'));
    if (fractionalMatch) {
      const phrase = fractionalMatch[1].toLocaleLowerCase('fr-FR');
      const oneAndHalf = /(?:півтора|півтори|полтора|полторы|anderthalb|anderthalbe|eineinhalb|one\s+and\s+a?\s*half|un\s+et\s+demi|une\s+et\s+demie|uno\s+e\s+mezzo|una\s+e\s+mezza|półtora|półtorej|uno\s+y\s+medio|una\s+y\s+media)/iu.test(phrase);
      return { match: fractionalMatch[0], index: fractionalMatch.index, weeks: oneAndHalf ? 1.5 : 2.5 };
    }

    const regex = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:dans|après)\s+(trois|deux|une|un|1|2|3)\s+(?:semaine|semaines)(?![\p{L}\p{N}])`, 'iu');
    const match = text.match(regex);
    if (!match) return null;
    const word = match[1].toLocaleLowerCase('fr-FR');
    const values = {'une': 1, 'un': 1, 'deux': 2, 'trois': 3, '1': 1, '2': 2, '3': 3};
    const weeks = values[word];
    if (!Number.isInteger(weeks) || weeks < 1 || weeks > 3) return null;
    return { match: match[0],
      index: match.index, weeks };
  },

  parseRelativeDays(text) {
    if (typeof text !== 'string') return null;
    const numbers = Object.freeze({
      "un": 1,
      "une": 1,
      "deux": 2,
      "trois": 3,
      "quatre": 4,
      "cinq": 5,
      "six": 6,
      "sept": 7,
      "huit": 8,
      "neuf": 9,
      "dix": 10,
      "onze": 11,
      "douze": 12,
      "treize": 13,
      "quatorze": 14,
      "quinze": 15,
      "seize": 16,
      "dix-sept": 17,
      "dix sept": 17,
      "dix-huit": 18,
      "dix huit": 18,
      "dix-neuf": 19,
      "dix neuf": 19,
      "vingt": 20,
      "vingt et un": 21,
      "vingt-et-un": 21,
      "vingt-deux": 22,
      "vingt deux": 22,
      "vingt-trois": 23,
      "vingt trois": 23,
      "vingt-quatre": 24,
      "vingt quatre": 24,
      "vingt-cinq": 25,
      "vingt cinq": 25,
      "vingt-six": 26,
      "vingt six": 26,
      "vingt-sept": 27,
      "vingt sept": 27,
      "vingt-huit": 28,
      "vingt huit": 28,
      "vingt-neuf": 29,
      "vingt neuf": 29,
      "trente": 30,
      "trente et un": 31,
      "trente-et-un": 31
    });
    const numberPattern = String.raw`(?:vingt-quatre|vingt\s+quatre|trente\s+et\s+un|trente-et-un|vingt\s+et\s+un|vingt-et-un|vingt-trois|vingt\s+trois|vingt-deux|vingt\s+deux|vingt-cinq|vingt\s+cinq|vingt-sept|vingt\s+sept|vingt-huit|vingt\s+huit|vingt-neuf|vingt\s+neuf|vingt-six|vingt\s+six|quatorze|dix-sept|dix\s+sept|dix-huit|dix\s+huit|dix-neuf|dix\s+neuf|quatre|treize|quinze|trente|trois|douze|seize|vingt|deux|cinq|sept|huit|neuf|onze|une|six|dix|un|\d{1,2})`;
    const unitPattern = String.raw`(?:jour|jours)`;
    const prefixPattern = String.raw`(?:dans)`;
    const regex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(?:(${numberPattern})\s+)?(${unitPattern})(?![\p{L}\p{N}])`,
      'iu'
    );
    const match = text.match(regex);
    if (!match) return null;
    const numberText = (match[1] || '1').toLocaleLowerCase('fr-FR');
    const days = /^\d{1,2}$/u.test(numberText) ? Number(numberText) : numbers[numberText];
    if (!Number.isInteger(days) || days < 1 || days > 31) return null;
    return { match: match[0],
      index: match.index, days };
  },


  // Відносні календарні місяці: локальні прийменники, числівники та форми одиниць.
  parseRelativeMonths(text) {
    if (typeof text !== 'string') return null;
    const nextRegex = /(?<![\p{L}\p{N}])(?:le\s+mois\s+prochain|mois\s+prochain)(?![\p{L}\p{N}])/iu;
    const nextMatch = text.match(nextRegex);
    const numberPattern = String.raw`(?:un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|\d{1,2})`;
    const unitPattern = String.raw`(?:mois)`;
    const prefixPattern = String.raw`(?:dans)`;
    const relativeRegex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(${numberPattern})\s+${unitPattern}(?![\p{L}\p{N}])`,
      'iu'
    );
    const relativeMatch = text.match(relativeRegex);
    let match = nextMatch || relativeMatch;
    if (!match) return null;

    let months = 1;
    if (relativeMatch && match === relativeMatch) {
      const token = relativeMatch[1].toLocaleLowerCase('fr-FR');
      const values = {
        'un':1,'une':1,'deux':2,'trois':3,'quatre':4,'cinq':5,'six':6,'sept':7,'huit':8,'neuf':9,'dix':10,'onze':11,'douze':12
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

  clockHours: Object.freeze({
    un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5,
    six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11,
    douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16,
    'dix-sept': 17, 'dix-huit': 18, 'dix-neuf': 19, vingt: 20,
    'vingt et un': 21, 'vingt et une': 21, 'vingt-et-un': 21,
    'vingt-et-une': 21, 'vingt-un': 21, 'vingt une': 21,
    'vingt-deux': 22, 'vingt-trois': 23
  }),

  parseDayPeriod(text) {
    if (typeof text !== 'string') return null;
    const match = /(?<![\p{L}\p{N}])(?<period>dans\s+la\s+matinée|du\s+matin|le\s+matin|matin|avant\s+midi|avant-midi|après\s+le\s+déjeuner|l[’']après-midi|après-midi|du\s+soir|de\s+soir|le\s+soir|soir|de\s+nuit|la\s+nuit|nuit|midi|minuit)(?![\p{L}\p{N}])/iu.exec(text);
    if (!match) return null;
    const token = match.groups.period.toLocaleLowerCase('fr-FR').replace(/\s+/gu, ' ');
    let period = 'day';
    if (/matin|avant/u.test(token)) period = 'morning';
    else if (/après-midi|déjeuner/u.test(token)) period = 'afternoon';
    else if (/soir/u.test(token)) period = 'evening';
    else if (/nuit|minuit/u.test(token)) period = 'night';
    return { match: match[0], index: match.index, period, token };
  },

    // French day periods: detect all markers in the original text.
  parseDayPeriods(text) {
    if (typeof text !== 'string') return [];

    const regex =
      /(?<![\p{L}\p{N}])(?<period>dans\s+la\s+matinée|après\s+le\s+déjeuner|l[’']après-midi|après-midi|avant\s+midi|du\s+matin|le\s+matin|matin|du\s+soir|de\s+soir|le\s+soir|soir|de\s+nuit|la\s+nuit|nuit|midi|minuit)(?![\p{L}\p{N}])/giu;

    const results = [];

    for (const match of text.matchAll(regex)) {
      const token = match.groups.period
        .toLocaleLowerCase('fr-FR')
        .replace(/\s+/gu, ' ');

      let category;
      let kind = 'period';

      if (token === 'midi') {
        category = 'noon';
        kind = 'exact';
      } else if (token === 'minuit') {
        category = 'midnight';
        kind = 'exact';
      } else if (/matin|avant/u.test(token)) {
        category = 'morning';
      } else if (/après-midi|déjeuner/u.test(token)) {
        category = 'afternoon';
      } else if (/soir/u.test(token)) {
        category = 'evening';
      } else if (/nuit/u.test(token)) {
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
    if (period === 'morning') return hour === 12 ? 0 : hour;
    if (period === 'afternoon' || period === 'evening') return hour === 12 ? 12 : (hour < 12 ? hour + 12 : hour);
    if (period === 'night') return hour === 12 ? 0 : hour;
    return hour;
  },

  // French absolute time: 14h30, 7:15, huit heures et quart/demie, etc.
  parseAbsoluteTime(text) {
    if (typeof text !== 'string') return null;
    const candidates = [];
    const add = (m, hour, minute, method) => {
      if (!m || !Number.isInteger(hour) || !Number.isInteger(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return;
      let index = m.index;
      let match = m[0];
      const prefix = text.slice(0, index).match(/(?:à|vers|autour\s+de)\s*$/iu);
      if (prefix) { index -= prefix[0].length; match = prefix[0] + match; }
      candidates.push({ match, index, hour, minute, method });
    };
    const getHour = token => /^\d+$/u.test(token) ? Number(token) : this.clockHours[token.toLocaleLowerCase('fr-FR')];
    const hourWords = Object.keys(this.clockHours).sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');

    const digital = /(?<![\p{L}\p{N}])(?:à\s*)?(\d{1,2})\s*h\s*(\d{1,2})?(?![\p{L}\p{N}])/iu.exec(text);
    if (digital) {
      const hour = Number(digital[1]), minute = Number(digital[2] || 0);
      if (hour > 23 || minute > 59) return null;
      add(digital, hour, minute, 'frenchDigitalH');
    }

    const colon = /(?<![\p{L}\p{N}])(?:à\s*)?(\d{1,2})\s*:\s*(\d{2})(?![\p{L}\p{N}])/iu.exec(text);
    if (colon) {
      const hour = Number(colon[1]), minute = Number(colon[2]);
      if (hour > 23 || minute > 59) return null;
      add(colon, hour, minute, 'digitalClock');
    } else if (/(?<![\p{L}\p{N}])(?:à\s*)?\d{1,2}\s*:\s*\d{2}(?![\p{L}\p{N}])/iu.test(text)) return null;

    const minuteValues = {
      zéro: 0, zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9,
      dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16,
      'dix-sept': 17, 'dix sept': 17, 'dix-huit': 18, 'dix huit': 18, 'dix-neuf': 19, 'dix neuf': 19,
      vingt: 20, 'vingt et un': 21, 'vingt-et-un': 21, 'vingt et une': 21, 'vingt-et-une': 21,
      trente: 30, 'trente et un': 31, 'trente-et-un': 31, 'trente et une': 31, 'trente-et-une': 31,
      quarante: 40, 'quarante et un': 41, 'quarante-et-un': 41, 'quarante et une': 41, 'quarante-et-une': 41,
      cinquante: 50, 'cinquante et un': 51, 'cinquante-et-un': 51, 'cinquante et une': 51, 'cinquante-et-une': 51,
      'et demie': 30, 'et demi': 30, 'et quart': 15
    };
    const frenchUnits = { 2: 'deux', 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 7: 'sept', 8: 'huit', 9: 'neuf' };
    for (const [unit, word] of Object.entries(frenchUnits)) {
      minuteValues[`vingt-${word}`] = 20 + Number(unit);
      minuteValues[`vingt ${word}`] = 20 + Number(unit);
    }
    for (const [tens, tensWord] of [[30, 'trente'], [40, 'quarante'], [50, 'cinquante']]) {
      for (const [unit, word] of Object.entries({ 2: 'deux', 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 7: 'sept', 8: 'huit', 9: 'neuf' })) {
        minuteValues[`${tensWord}-${word}`] = tens + Number(unit);
        minuteValues[`${tensWord} ${word}`] = tens + Number(unit);
      }
    }
    const minutePattern = Object.keys(minuteValues).sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const spoken = new RegExp(String.raw`(?<![\p{L}\p{N}])(?<hour>${hourWords}|\d{1,2})\s+heures?(?:\s+(?<form>et\s+demie?|et\s+quart|moins\s+le\s+quart|moins\s+(?:${minutePattern}|\d{1,2})|(?:${minutePattern}|\d{1,2})))?(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (spoken) {
      const base = getHour(spoken.groups.hour);
      const form = (spoken.groups.form || '').toLocaleLowerCase('fr-FR').replace(/\s+/gu, ' ');
      let hour = base, minute = 0;
      if (form === 'moins le quart') { hour = (base + 23) % 24; minute = 45; }
      else if (form.startsWith('moins ')) {
        const amountToken = form.slice(6);
        const amount = /^\d+$/u.test(amountToken) ? Number(amountToken) : minuteValues[amountToken];
        if (Number.isInteger(amount) && amount > 0) { hour = (base + 23) % 24; minute = 60 - amount; }
      } else if (form) minute = /^\d+$/u.test(form) ? Number(form) : minuteValues[form];
      if (Number.isInteger(base) && Number.isInteger(minute)) add(spoken, hour, minute, 'frenchSpokenHour');
    }

    if (!candidates.length) return null;
    candidates.sort((a, b) => a.index - b.index || b.match.length - a.match.length);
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
    const nextYear = /(?<![\p{L}\p{N}])(?:l['’]année\s+prochaine|l['’]an\s+prochain|année\s+prochaine)(?![\p{L}\p{N}])/iu.exec(text);
    if (nextYear) return { match: nextYear[0], index: nextYear.index, years: 1 };
    const relativeYear = /(?<![\p{L}\p{N}])(?:dans)\s+((?:\d{1,2}|(?:un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze)))\s+(?:an|ans|année|années)(?![\p{L}\p{N}])/iu.exec(text);
    if (!relativeYear) return null;
    const token = relativeYear[1].toLocaleLowerCase('fr-FR');
    const values = { 'un': 1, 'une': 1, 'deux': 2, 'trois': 3, 'quatre': 4, 'cinq': 5, 'six': 6, 'sept': 7, 'huit': 8, 'neuf': 9, 'dix': 10, 'onze': 11, 'douze': 12 };
    const years = /^\d{1,2}$/u.test(token) ? Number(token) : values[token];
    if (!Number.isInteger(years) || years < 1 || years > 99) return null;
    return { match: relativeYear[0], index: relativeYear.index, years };
  },
});
