import { parseWeekdayExpression } from '../shared/weekday-parser.js';
import { parseCalendarDateExpression } from '../shared/calendar-date-parser.js';

// it-IT calendar dictionaries extracted from the existing index.html.
// This module contains dictionaries only; parsing rules remain in index.html for now.

export const itLanguage = Object.freeze({
  locale: 'it-IT',
  quantityUnits: Object.freeze([
    'litro', 'litri', 'chilogrammo', 'chilogrammi', 'grammo', 'grammi', 'millilitro', 'confezione', 'confezioni', 'pezzo', 'pezzi', 'scatola', 'scatole', 'bottiglia', 'bottiglie'
  ]),
  months: Object.freeze({
    'gennaio': 0,
    'gen': 0,
    'febbraio': 1,
    'feb': 1,
    'marzo': 2,
    'mar': 2,
    'aprile': 3,
    'apr': 3,
    'maggio': 4,
    'mag': 4,
    'giugno': 5,
    'giu': 5,
    'luglio': 6,
    'lug': 6,
    'agosto': 7,
    'ago': 7,
    'settembre': 8,
    'set': 8,
    'ottobre': 9,
    'ott': 9,
    'novembre': 10,
    'nov': 10,
    'dicembre': 11,
    'dic': 11,
  }),
  dayWords: Object.freeze({
    'primo': 1,
    'secondo': 2,
    'terzo': 3,
    'quarto': 4,
    'quinto': 5,
    'sesto': 6,
    'settimo': 7,
    'ottavo': 8,
    'nono': 9,
    'decimo': 10,
    'undicesimo': 11,
    'dodicesimo': 12,
    'tredicesimo': 13,
    'quattordicesimo': 14,
    'quindicesimo': 15,
    'quindici': 15,
    'sedicesimo': 16,
    'diciassettesimo': 17,
    'diciottesimo': 18,
    'diciannovesimo': 19,
    'ventesimo': 20,
    'ventunesimo': 21,
    'ventuno': 21,
    'ventiduesimo': 22,
    'ventitreesimo': 23,
    'ventiquattresimo': 24,
    'venticinquesimo': 25,
    'ventiseiesimo': 26,
    'ventisettesimo': 27,
    'ventottesimo': 28,
    'ventinovesimo': 29,
    'trentesimo': 30,
    'trentunesimo': 31,
    'un': 1,
    'una': 1,
    'due': 2,
    'tre': 3,
    'quattro': 4,
    'cinque': 5,
    'sei': 6,
    'sette': 7,
    'otto': 8,
    'nove': 9,
    'dieci': 10,
    'undici': 11,
    'dodici': 12,
    'tredici': 13,
    'quattordici': 14,
    'sedici': 16,
    'diciassette': 17,
    'diciotto': 18,
    'diciannove': 19,
    'venti': 20,
    'ventidue': 22,
    'ventitré': 23,
    'ventiquattro': 24,
    'venticinque': 25,
    'ventisei': 26,
    'ventisette': 27,
    'ventotto': 28,
    'ventinove': 29,
    'trenta': 30,
    'trentuno': 31,
  }),
  weekdays: Object.freeze({
    'lunedì': 1,
    'martedì': 2,
    'mercoledì': 3,
    'giovedì': 4,
    'venerdì': 5,
    'sabato': 6,
    'domenica': 0,
  }),

  weekdayModifiers: Object.freeze({
    next: Object.freeze(['prossimo', 'prossima', 'prossimi', 'prossime']),
    this: Object.freeze(['questo', 'questa', 'questi', 'queste']),
    prepositions: Object.freeze(['di', 'il']),
  }),
  weekdayOrdinals: Object.freeze({'primo': 1, 'prima': 1, 'secondo': 2, 'seconda': 2, 'terzo': 3, 'terza': 3, 'quarto': 4, 'quarta': 4}),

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

    const nextMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:la\s+settimana\s+prossima|settimana\s+prossima)(?![\p{L}\p{N}])`, 'iu'));
    if (nextMatch) return { match: nextMatch[0], index: nextMatch.index, weeks: 1 };

    const fractionalMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:tra|fra|dopo))\s+((?:uno\s+e\s+mezzo|una\s+e\s+mezza|due\s+e\s+mezzo|due\s+e\s+mezza))\s+(?:(?:settimana|settimane))(?![\p{L}\p{N}])`, 'iu'));
    if (fractionalMatch) {
      const phrase = fractionalMatch[1].toLocaleLowerCase('it-IT');
      const oneAndHalf = /(?:півтора|півтори|полтора|полторы|anderthalb|anderthalbe|eineinhalb|one\s+and\s+a?\s*half|un\s+et\s+demi|une\s+et\s+demie|uno\s+e\s+mezzo|una\s+e\s+mezza|półtora|półtorej|uno\s+y\s+medio|una\s+y\s+media)/iu.test(phrase);
      return { match: fractionalMatch[0], index: fractionalMatch.index, weeks: oneAndHalf ? 1.5 : 2.5 };
    }

    const regex = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:tra|fra|dopo)\s+(una|uno|due|tre|un|1|2|3)\s+(?:settimana|settimane)(?![\p{L}\p{N}])`, 'iu');
    const match = text.match(regex);
    if (!match) return null;
    const word = match[1].toLocaleLowerCase('it-IT');
    const values = {'una': 1, 'un': 1, 'uno': 1, 'due': 2, 'tre': 3, '1': 1, '2': 2, '3': 3};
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
      "due": 2,
      "tre": 3,
      "quattro": 4,
      "cinque": 5,
      "sei": 6,
      "sette": 7,
      "otto": 8,
      "nove": 9,
      "dieci": 10,
      "undici": 11,
      "dodici": 12,
      "tredici": 13,
      "quattordici": 14,
      "quindici": 15,
      "sedici": 16,
      "diciassette": 17,
      "diciotto": 18,
      "diciannove": 19,
      "venti": 20,
      "ventuno": 21,
      "ventidue": 22,
      "ventitré": 23,
      "ventitre": 23,
      "ventiquattro": 24,
      "venticinque": 25,
      "ventisei": 26,
      "ventisette": 27,
      "ventotto": 28,
      "ventinove": 29,
      "trenta": 30,
      "trentuno": 31
    });
    const numberPattern = String.raw`(?:ventiquattro|quattordici|diciassette|venticinque|diciannove|ventisette|ventinove|quindici|diciotto|ventidue|ventitré|ventitre|ventisei|ventotto|trentuno|quattro|tredici|ventuno|cinque|undici|dodici|sedici|trenta|sette|dieci|venti|otto|nove|uno|una|due|tre|sei|un|\d{1,2})`;
    const unitPattern = String.raw`(?:giorno|giorni)`;
    const prefixPattern = String.raw`(?:tra|fra)`;
    const regex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(?:(${numberPattern})\s+)?(${unitPattern})(?![\p{L}\p{N}])`,
      'iu'
    );
    const match = text.match(regex);
    if (!match) return null;
    const numberText = (match[1] || '1').toLocaleLowerCase('it-IT');
    const days = /^\d{1,2}$/u.test(numberText) ? Number(numberText) : numbers[numberText];
    if (!Number.isInteger(days) || days < 1 || days > 31) return null;
    return { match: match[0],
      index: match.index, days };
  },


  // Відносні календарні місяці: локальні прийменники, числівники та форми одиниць.
  parseRelativeMonths(text) {
    if (typeof text !== 'string') return null;
    const nextRegex = /(?<![\p{L}\p{N}])(?:il\s+prossimo\s+mese|nel\s+prossimo\s+mese|prossimo\s+mese)(?![\p{L}\p{N}])/iu;
    const nextMatch = text.match(nextRegex);
    const numberPattern = String.raw`(?:un|uno|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici|\d{1,2})`;
    const unitPattern = String.raw`(?:mese|mesi)`;
    const prefixPattern = String.raw`(?:tra|fra|in)`;
    const relativeRegex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(${numberPattern})\s+${unitPattern}(?![\p{L}\p{N}])`,
      'iu'
    );
    const relativeMatch = text.match(relativeRegex);
    let match = nextMatch || relativeMatch;
    if (!match) return null;

    let months = 1;
    if (relativeMatch && match === relativeMatch) {
      const token = relativeMatch[1].toLocaleLowerCase('it-IT');
      const values = {
        'un':1,'uno':1,'una':1,'due':2,'tre':3,'quattro':4,'cinque':5,'sei':6,'sette':7,'otto':8,'nove':9,'dieci':10,'undici':11,'dodici':12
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

  // Italian absolute clock time: digital, spoken and colloquial forms.
  clockHours: Object.freeze({
    uno: 1, un: 1, una: 1, due: 2, tre: 3, quattro: 4, cinque: 5,
    sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10, undici: 11,
    dodici: 12, tredici: 13, quattordici: 14, quindici: 15, sedici: 16,
    diciassette: 17, diciotto: 18, diciannove: 19, venti: 20,
    ventuno: 21, ventidue: 22, ventitré: 23, ventitre: 23
  }),

  parseDayPeriod(text) {
    if (typeof text !== 'string') return null;
    const match = /(?<![\p{L}\p{N}])(?<period>di\s+mattina|del\s+mattino|di\s+pomeriggio|del\s+pomeriggio|di\s+sera|di\s+notte|la\s+mattina|il\s+pomeriggio|la\s+sera|la\s+notte|mattina|mattino|pomeriggio|sera|notte)(?![\p{L}\p{N}])/iu.exec(text);
    if (!match) return null;
    const token = match.groups.period.toLocaleLowerCase('it-IT').replace(/\s+/gu, ' ');
    const period = /mattin/u.test(token) ? 'morning' : /pomerigg/u.test(token) ? 'afternoon' : /sera/u.test(token) ? 'evening' : 'night';
    return { match: match[0], index: match.index, period, token };
  },

  // Italian day periods: detect all markers in the original text.
  parseDayPeriods(text) {
    if (typeof text !== 'string') return [];

    const regex =
      /(?<![\p{L}\p{N}])(?<period>di\s+mattina|del\s+mattino|la\s+mattina|mattina|mattino|di\s+pomeriggio|nel\s+pomeriggio|del\s+pomeriggio|il\s+pomeriggio|pomeriggio|di\s+sera|la\s+sera|sera|di\s+notte|la\s+notte|notte|mezzogiorno|mezzanotte)(?![\p{L}\p{N}])/giu;

    const results = [];

    for (const match of text.matchAll(regex)) {
      const token = match.groups.period
        .toLocaleLowerCase('it-IT')
        .replace(/\s+/gu, ' ');

      let category;
      let kind = 'period';

      if (token === 'mezzogiorno') {
        category = 'noon';
        kind = 'exact';
      } else if (token === 'mezzanotte') {
        category = 'midnight';
        kind = 'exact';
      } else if (/mattin/u.test(token)) {
        category = 'morning';
      } else if (/pomeriggio/u.test(token)) {
        category = 'afternoon';
      } else if (/sera/u.test(token)) {
        category = 'evening';
      } else if (/notte/u.test(token)) {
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

  parseAbsoluteTime(text) {
    if (typeof text !== 'string') return null;
    const candidates = [];
    const add = (m, hour, minute, method) => {
      if (!m || !Number.isInteger(hour) || !Number.isInteger(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return;
      let index = m.index, match = m[0];
      const prefix = text.slice(0, index).match(/\b(?:alle|all[’']|a|verso)\s*$/iu);
      if (prefix) { index -= prefix[0].length; match = prefix[0] + match; }
      candidates.push({ match, index, hour, minute, method });
    };
    const getNumber = token => /^\d+$/u.test(token) ? Number(token) : this.clockHours[token.toLocaleLowerCase('it-IT')];
    const hourWords = Object.keys(this.clockHours).sort((a,b) => b.length-a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const minuteValues = {
      zero: 0, uno: 1, un: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9,
      dieci: 10, undici: 11, dodici: 12, tredici: 13, quattordici: 14, quindici: 15, sedici: 16,
      diciassette: 17, diciotto: 18, diciannove: 19, venti: 20, trenta: 30, quaranta: 40, cinquanta: 50
    };
    const italianUnits = { 1: 'uno', 2: 'due', 3: 'tre', 4: 'quattro', 5: 'cinque', 6: 'sei', 7: 'sette', 8: 'otto', 9: 'nove' };
    for (const [tens, tensWord] of [[20, 'venti'], [30, 'trenta'], [40, 'quaranta'], [50, 'cinquanta']]) {
      for (const [unit, unitWord] of Object.entries(italianUnits)) {
        const value = tens + Number(unit);
        const stem = (unit === '1' || unit === '8') ? tensWord.slice(0, -1) : tensWord;
        const compound = unit === '3' ? `${stem}tré` : `${stem}${unitWord}`;
        minuteValues[compound] = value;
        if (unit === '3') minuteValues[`${stem}tre`] = value;
      }
    }
    const minuteWords = Object.keys(minuteValues).sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + '|\\d{1,2}';

    const digital = /(?<![\p{L}\p{N}])(?:alle\s+|all[’']\s*)?(\d{1,2})\s*(?::|\.|h)\s*(\d{1,2})(?![\p{L}\p{N}]|:\d)/iu.exec(text);
    if (digital) {
      const hour = Number(digital[1]), minute = Number(digital[2]);
      if (hour > 23 || minute > 59) return null;
      add(digital, hour, minute, 'italianDigital');
    }
    else if (/(?<![\p{L}\p{N}])(?:alle\s+|all[’']\s*)?\d{1,2}\s*(?::|\.|h)\s*\d{1,2}/iu.test(text)) return null;

    const spoken = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:alle\s+|all[’']\s*)?(?<hour>${hourWords}|\d{1,2})\s+ore(?:\s+(?<minutes>${minuteWords}))?|(?:alle\s+|all[’']\s*)?(?<bare>${hourWords}|\d{1,2})(?:\s+e\s+(?<half>mezza|mezzo|un\s+quarto|quarto|${minuteWords}))?)(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (spoken) {
      const token = spoken.groups.hour || spoken.groups.bare;
      const base = getNumber(token);
      let minute = spoken.groups.minutes ? ( /^\d+$/u.test(spoken.groups.minutes) ? Number(spoken.groups.minutes) : minuteValues[spoken.groups.minutes.toLocaleLowerCase('it-IT')] ) : 0;
      if (spoken.groups.half) {
        const form = spoken.groups.half.toLocaleLowerCase('it-IT');
        minute = /mezz/u.test(form) ? 30 : /quart/u.test(form) ? 15 : ( /^\d+$/u.test(form) ? Number(form) : minuteValues[form] );
      }
      if (Number.isInteger(base) && Number.isInteger(minute)) add(spoken, base, minute, 'italianSpokenHour');
    }

    const meno = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:alle\s+|all[’']\s*)?(?<hour>${hourWords}|\d{1,2})\s+meno\s+(?<amount>un\s+quarto|quarto|${minuteWords})(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (meno) {
      const base = getNumber(meno.groups.hour);
      const amountToken = meno.groups.amount.toLocaleLowerCase('it-IT');
      const amount = /quart/u.test(amountToken) ? 15 : (/^\d+$/u.test(amountToken) ? Number(amountToken) : minuteValues[amountToken]);
      if (Number.isInteger(base) && Number.isInteger(amount) && amount > 0 && amount < 60) {
        add(meno, (base + 23) % 24, 60 - amount, 'italianMeno');
      }
    }

    const conversational = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?<past>${minuteWords})\s+(?:e\s+)?(?:passat[oi]\s+)?(?:le\s+)?(?<pastHour>${hourWords})|(?<to>un\s+quarto|quarto|dieci|cinque|venti|venticinque)\s+(?:alle|all[’'])\s+(?<toHour>${hourWords}))(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (conversational) {
      if (conversational.groups.past) {
        const pastToken = conversational.groups.past.toLocaleLowerCase('it-IT');
        const amount = /^\d+$/u.test(pastToken) ? Number(pastToken) : minuteValues[pastToken];
        add(conversational, getNumber(conversational.groups.pastHour), amount, 'italianPastHour');
      } else {
        const amountToken = conversational.groups.to.toLocaleLowerCase('it-IT');
        const amount = amountToken.includes('quarto') ? 15 : minuteValues[amountToken];
        add(conversational, (getNumber(conversational.groups.toHour) + 23) % 24, 60 - amount, 'italianToHour');
      }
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
    const nextYear = /(?<![\p{L}\p{N}])(?:l['’]anno\s+prossimo|il\s+prossimo\s+anno)(?![\p{L}\p{N}])/iu.exec(text);
    if (nextYear) return { match: nextYear[0], index: nextYear.index, years: 1 };
    const relativeYear = /(?<![\p{L}\p{N}])(?:(?:tra|fra))\s+((?:\d{1,2}|(?:un|uno|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)))\s+(?:anno|anni)(?![\p{L}\p{N}])/iu.exec(text);
    if (!relativeYear) return null;
    const token = relativeYear[1].toLocaleLowerCase('it-IT');
    const values = { 'un': 1, 'uno': 1, 'una': 1, 'due': 2, 'tre': 3, 'quattro': 4, 'cinque': 5, 'sei': 6, 'sette': 7, 'otto': 8, 'nove': 9, 'dieci': 10, 'undici': 11, 'dodici': 12 };
    const years = /^\d{1,2}$/u.test(token) ? Number(token) : values[token];
    if (!Number.isInteger(years) || years < 1 || years > 99) return null;
    return { match: relativeYear[0], index: relativeYear.index, years };
  },
});
