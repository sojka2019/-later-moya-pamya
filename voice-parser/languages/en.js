import { parseWeekdayExpression } from '../shared/weekday-parser.js';
import { parseCalendarDateExpression } from '../shared/calendar-date-parser.js';

// en-US calendar dictionaries extracted from the existing index.html.
// This module contains dictionaries only; parsing rules remain in index.html for now.

export const enLanguage = Object.freeze({
  locale: 'en-US',
  quantityUnits: Object.freeze([
    'liter', 'liters', 'litre', 'litres', 'kilogram', 'kilograms', 'gram', 'grams', 'milliliter', 'milliliters', 'pack', 'packs', 'package', 'packages', 'piece', 'pieces', 'box', 'boxes', 'bottle', 'bottles', 'can', 'cans'
  ]),

  // Local time markers for the shared quantity-guard.
  timeWords: Object.freeze([
    // Частини доби
    'morning',
    'in the morning',
    'afternoon',
    'in the afternoon',
    'evening',
    'in the evening',
    'night',
    'at night',

    // Спеціальні позначення часу
    'noon',
    'midday',
    'midnight',

    // Одиниці часу
    'hour',
    'hours',
    'minute',
    'minutes',
    'second',
    'seconds',

    // Розмовні позначення часу
    "o'clock",
    'half',
    'quarter'
  ]),

  timePrepositions: Object.freeze([
    'at',
    'around',
    'about',
    'past',
    'to'
  ]),
  
  months: Object.freeze({
    'january': 0,
    'jan': 0,
    'february': 1,
    'feb': 1,
    'march': 2,
    'mar': 2,
    'april': 3,
    'apr': 3,
    'may': 4,
    'june': 5,
    'jun': 5,
    'july': 6,
    'jul': 6,
    'august': 7,
    'aug': 7,
    'september': 8,
    'sep': 8,
    'sept': 8,
    'october': 9,
    'oct': 9,
    'november': 10,
    'nov': 10,
    'december': 11,
    'dec': 11,
  }),
  dayWords: Object.freeze({
    'first': 1,
    'second': 2,
    'third': 3,
    'fourth': 4,
    'fifth': 5,
    'sixth': 6,
    'seventh': 7,
    'eighth': 8,
    'ninth': 9,
    'tenth': 10,
    'eleventh': 11,
    'twelfth': 12,
    'thirteenth': 13,
    'fourteenth': 14,
    'fifteenth': 15,
    'sixteenth': 16,
    'seventeenth': 17,
    'eighteenth': 18,
    'nineteenth': 19,
    'twentieth': 20,
    'twenty-first': 21,
    'twenty first': 21,
    'twenty-second': 22,
    'twenty second': 22,
    'twenty-third': 23,
    'twenty third': 23,
    'twenty-fourth': 24,
    'twenty fourth': 24,
    'twenty-fifth': 25,
    'twenty fifth': 25,
    'twenty-sixth': 26,
    'twenty sixth': 26,
    'twenty-seventh': 27,
    'twenty seventh': 27,
    'twenty-eighth': 28,
    'twenty eighth': 28,
    'twenty-ninth': 29,
    'twenty ninth': 29,
    'thirtieth': 30,
    'thirty-first': 31,
    'thirty first': 31,
  }),
  weekdays: Object.freeze({
    'monday': 1,
    'tuesday': 2,
    'wednesday': 3,
    'thursday': 4,
    'friday': 5,
    'saturday': 6,
    'sunday': 0,
  }),

  weekdayModifiers: Object.freeze({
    next: Object.freeze(['next']),
    this: Object.freeze(['this']),
    prepositions: Object.freeze(['on']),
  }),
  weekdayOrdinals: Object.freeze({'first': 1, 'second': 2, 'third': 3, 'fourth': 4}),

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

    const nextMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:next\s+week|the\s+following\s+week|in\s+the\s+coming\s+week)(?![\p{L}\p{N}])`, 'iu'));
    if (nextMatch) return { match: nextMatch[0], index: nextMatch.index, weeks: 1 };
    const specialMatch = text.match(/(?<![\p{L}\p{N}])in\s+a\s+(couple|few)\s+of\s+weeks?(?![\p{L}\p{N}])/iu);
    if (specialMatch) return { match: specialMatch[0], index: specialMatch.index, weeks: specialMatch[1].toLowerCase() === 'couple' ? 2 : 3 };
    const fromNowMatch = text.match(/(?<![\p{L}\p{N}])(?:a|one|two|three|few|1|2|3)\s+weeks?\s+from\s+now(?![\p{L}\p{N}])/iu);
    if (fromNowMatch) {
      const lead = fromNowMatch[0].match(/^(a|one|two|three|few|1|2|3)/iu)[0].toLowerCase();
      const count = ({ a: 1, one: 1, two: 2, three: 3, few: 3, '1': 1, '2': 2, '3': 3 })[lead];
      return { match: fromNowMatch[0], index: fromNowMatch.index, weeks: count };
    }

    const fractionalMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:in|after))\s+((?:one\s+and\s+a\s+half|one\s+and\s+half|two\s+and\s+a\s+half|two\s+and\s+half))\s+(?:(?:week|weeks))(?![\p{L}\p{N}])`, 'iu'));
    if (fractionalMatch) {
      const phrase = fractionalMatch[1].toLocaleLowerCase('en-US');
      const oneAndHalf = /(?:півтора|півтори|полтора|полторы|anderthalb|anderthalbe|eineinhalb|one\s+and\s+a?\s*half|un\s+et\s+demi|une\s+et\s+demie|uno\s+e\s+mezzo|una\s+e\s+mezza|półtora|półtorej|uno\s+y\s+medio|una\s+y\s+media)/iu.test(phrase);
      return { match: fractionalMatch[0], index: fractionalMatch.index, weeks: oneAndHalf ? 1.5 : 2.5 };
    }

    const regex = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:in|after)\s+(three|one|two|a|1|2|3)\s+(?:week|weeks)(?![\p{L}\p{N}])`, 'iu');
    const match = text.match(regex);
    if (!match) return null;
    const word = match[1].toLocaleLowerCase('en-US');
    const values = {'a': 1, 'one': 1, 'two': 2, 'three': 3, '1': 1, '2': 2, '3': 3};
    const weeks = values[word];
    if (!Number.isInteger(weeks) || weeks < 1 || weeks > 3) return null;
    return { match: match[0],
      index: match.index, weeks };
  },

  parseRelativeDays(text) {
    if (typeof text !== 'string') return null;
    const numbers = Object.freeze({
      "a": 1,
      "one": 1,
      "two": 2,
      "three": 3,
      "four": 4,
      "five": 5,
      "six": 6,
      "seven": 7,
      "eight": 8,
      "nine": 9,
      "ten": 10,
      "eleven": 11,
      "twelve": 12,
      "thirteen": 13,
      "fourteen": 14,
      "fifteen": 15,
      "sixteen": 16,
      "seventeen": 17,
      "eighteen": 18,
      "nineteen": 19,
      "twenty": 20,
      "twenty one": 21,
      "twenty-one": 21,
      "twenty two": 22,
      "twenty-two": 22,
      "twenty three": 23,
      "twenty-three": 23,
      "twenty four": 24,
      "twenty-four": 24,
      "twenty five": 25,
      "twenty-five": 25,
      "twenty six": 26,
      "twenty-six": 26,
      "twenty seven": 27,
      "twenty-seven": 27,
      "twenty eight": 28,
      "twenty-eight": 28,
      "twenty nine": 29,
      "twenty-nine": 29,
      "thirty": 30,
      "thirty one": 31,
      "thirty-one": 31
    });
    const special = text.match(/(?<![\p{L}\p{N}])(?:in\s+a\s+couple\s+of\s+days?|in\s+a\s+few\s+days?|(?:a|one|two|three|1|2|3)\s+days?\s+from\s+now|in\s+a\s+fortnight|a\s+fortnight\s+from\s+now)(?![\p{L}\p{N}])/iu);
    if (special) {
      const phrase = special[0].toLowerCase();
      const lead = phrase.match(/^(?:a|one|two|three|1|2|3)/u)?.[0];
      const days = /fortnight/u.test(phrase) ? 14 : /couple/u.test(phrase) ? 2 : /few/u.test(phrase) ? 3 : ({ a:1, one:1, two:2, three:3, '1':1, '2':2, '3':3 })[lead];
      if (Number.isFinite(days)) return { match: special[0], index: special.index, days };
    }
    const numberPattern = String.raw`(?:twenty\s+three|twenty-three|twenty\s+seven|twenty-seven|twenty\s+eight|twenty-eight|twenty\s+four|twenty-four|twenty\s+five|twenty-five|twenty\s+nine|twenty-nine|twenty\s+one|twenty-one|twenty\s+two|twenty-two|twenty\s+six|twenty-six|thirty\s+one|thirty-one|seventeen|thirteen|fourteen|eighteen|nineteen|fifteen|sixteen|eleven|twelve|twenty|thirty|three|seven|eight|four|five|nine|one|two|six|ten|a|\d{1,2})`;
    const unitPattern = String.raw`(?:day|days)`;
    const prefixPattern = String.raw`(?:in|after)`;
    const regex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(?:(${numberPattern})\s+)?(${unitPattern})(?![\p{L}\p{N}])`,
      'iu'
    );
    const match = text.match(regex);
    if (!match) return null;
    const numberText = (match[1] || '1').toLocaleLowerCase('en-US');
    const days = /^\d{1,2}$/u.test(numberText) ? Number(numberText) : numbers[numberText];
    if (!Number.isInteger(days) || days < 1 || days > 31) return null;
    return { match: match[0],
      index: match.index, days };
  },


  // Відносні календарні місяці: локальні прийменники, числівники та форми одиниць.
  parseRelativeMonths(text) {
    if (typeof text !== 'string') return null;
    const coupleMatch = text.match(/(?<![\p{L}\p{N}])in\s+a\s+couple\s+of\s+months?(?![\p{L}\p{N}])/iu);
    if (coupleMatch) return { match: coupleMatch[0], index: coupleMatch.index, months: 2 };
    const fewMatch = text.match(/(?<![\p{L}\p{N}])in\s+a\s+few\s+months?(?![\p{L}\p{N}])/iu);
    if (fewMatch) return { match: fewMatch[0], index: fewMatch.index, months: 3 };
    const nextRegex = /(?<![\p{L}\p{N}])(?:next\s+month|the\s+coming\s+month)(?![\p{L}\p{N}])/iu;
    const nextMatch = text.match(nextRegex);
    const numberPattern = String.raw`(?:a|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2})`;
    const unitPattern = String.raw`(?:month|months)`;
    const prefixPattern = String.raw`(?:in|after)`;
    const relativeRegex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(${numberPattern})\s+${unitPattern}(?![\p{L}\p{N}])`,
      'iu'
    );
    const relativeMatch = text.match(relativeRegex);
    let match = nextMatch || relativeMatch;
    if (!match) return null;

    let months = 1;
    if (relativeMatch && match === relativeMatch) {
      const token = relativeMatch[1].toLocaleLowerCase('en-US');
      const values = {
        'a':1,'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'eleven':11,'twelve':12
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
    one: 1, two: 2, three: 3, four: 4, five: 5, six: 6,
    seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
    thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
    seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
    'twenty one': 21, 'twenty-one': 21,
    'twenty two': 22, 'twenty-two': 22,
    'twenty three': 23, 'twenty-three': 23
  }),

  parseDayPeriod(text) {
    if (typeof text !== 'string') return null;
    const match = /(?<![\p{L}\p{N}])(?<period>in\s+the\s+morning|in\s+the\s+afternoon|in\s+the\s+evening|in\s+the\s+night|at\s+night|before\s+noon|a\.?\s*m\.?|p\.?\s*m\.?|morning|afternoon|evening|night|noon|midday)(?![\p{L}\p{N}])/iu.exec(text);
    if (!match) return null;
    const token = match.groups.period.toLocaleLowerCase('en-US').replace(/\s+/gu, ' ');
    let period = 'day';
    if (/\bam\b|morning/u.test(token)) period = 'morning';
    else if (/\bpm\b|afternoon/u.test(token)) period = 'afternoon';
    else if (/evening/u.test(token)) period = 'evening';
    else if (/night/u.test(token)) period = 'night';
    return { match: match[0], index: match.index, period, token };
  },

  parseDayPeriods(text) {
    if (typeof text !== 'string') return [];

    const regex =
      /(?<![\p{L}\p{N}])(?<period>in\s+the\s+morning|in\s+the\s+afternoon|in\s+the\s+evening|in\s+the\s+night|before\s+noon|at\s+night|a\.?\s*m\.?|p\.?\s*m\.?|morning|afternoon|evening|midnight|midday|noon|night)(?![\p{L}\p{N}])/giu;

    const results = [];

    for (const match of text.matchAll(regex)) {
      const token = match.groups.period
        .toLocaleLowerCase('en-US')
        .replace(/\s+/gu, ' ')
        .trim();

      let category;
      let kind = 'period';

      if (/^a\.?\s*m\.?$/iu.test(token)) {
        category = 'am';
        kind = 'meridiem';
      } else if (/^p\.?\s*m\.?$/iu.test(token)) {
        category = 'pm';
        kind = 'meridiem';
      } else if (token === 'noon' || token === 'midday') {
        category = 'noon';
        kind = 'exact';
      } else if (token === 'midnight') {
        category = 'midnight';
        kind = 'exact';
      } else if (/morning|before\s+noon/iu.test(token)) {
        category = 'morning';
      } else if (/afternoon/iu.test(token)) {
        category = 'afternoon';
      } else if (/evening/iu.test(token)) {
        category = 'evening';
      } else if (/night/iu.test(token)) {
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

  // English absolute time: digital, spoken hour/minute, and past/to expressions.
  parseAbsoluteTime(text) {
    if (typeof text !== 'string') return null;
    const candidates = [];
    const add = (m, hour, minute, method) => {
      if (!m || !Number.isInteger(hour) || !Number.isInteger(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return;
      let index = m.index;
      let match = m[0];
      const prefix = text.slice(0, index).match(/(?:at|around|about)\s*$/iu);
      if (prefix) { index -= prefix[0].length; match = prefix[0] + match; }
      candidates.push({ match, index, hour, minute, method });
    };
    const getHour = token => /^\d+$/u.test(token) ? Number(token) : this.clockHours[token.toLocaleLowerCase('en-US')];

    const digital = /(?<![\p{L}\p{N}])(?:at\s+)?(\d{1,2}):(\d{2})(?![\p{L}\p{N}])/iu.exec(text);
    if (digital) {
      const h = Number(digital[1]), m = Number(digital[2]);
      if (h > 23 || m > 59) return null;
      add(digital, h, m, 'digitalClock');
    } else if (/(?<![\p{L}\p{N}])(?:at\s+)?\d{1,2}:\d{2}(?![\p{L}\p{N}])/iu.test(text)) {
      return null;
    }

    const minuteValues = {
      zero: 0, oh: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
      ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
      seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
      half: 30, quarter: 15, 'a quarter': 15, 'five and a half': 5
    };
    const minuteUnits = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    for (const [tens, word] of [[20, 'twenty'], [30, 'thirty'], [40, 'forty'], [50, 'fifty']]) {
      for (let unit = 1; unit <= 9; unit++) {
        minuteValues[`${word} ${minuteUnits[unit]}`] = tens + unit;
        minuteValues[`${word}-${minuteUnits[unit]}`] = tens + unit;
      }
    }
    for (let unit = 1; unit <= 9; unit++) {
      minuteValues[`oh ${minuteUnits[unit]}`] = unit;
      minuteValues[`o ${minuteUnits[unit]}`] = unit;
    }
    const minutePattern = Object.keys(minuteValues).sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const hourPattern = Object.keys(this.clockHours).sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const spoken = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?<minute>${minutePattern}|\d{1,2})\s+(?<direction>past|to)\s+(?<hour>one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2})|(?<plainHour>${hourPattern}|\d{1,2})(?:\s+(?<plainMinute>${minutePattern}|\d{1,2})))(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (spoken) {
      if (spoken.groups.direction) {
        const base = getHour(spoken.groups.hour);
        const token = spoken.groups.minute.toLocaleLowerCase('en-US');
        const amount = /^\d+$/u.test(token) ? Number(token) : minuteValues[token];
        if (base >= 1 && base <= 12 && Number.isInteger(amount) && amount > 0 && amount < 60) {
          add(spoken, spoken.groups.direction === 'past' ? base : (base + 11) % 12,
            spoken.groups.direction === 'past' ? amount : 60 - amount, 'englishPastTo');
        }
      } else {
        const hour = getHour(spoken.groups.plainHour);
        const token = (spoken.groups.plainMinute || '0').toLocaleLowerCase('en-US');
        const minute = /^\d+$/u.test(token) ? Number(token) : minuteValues[token];
        if (Number.isInteger(hour) && Number.isInteger(minute)) add(spoken, hour, minute, 'spokenHourMinute');
      }
    }

    const hourOnly = /(?<![\p{L}\p{N}])(?:at\s+)?(?<hour>\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)(?:\s+o'clock)?(?![\p{L}\p{N}])/iu.exec(text);
    if (hourOnly) {
      const hour = getHour(hourOnly.groups.hour);
      if (Number.isInteger(hour)) add(hourOnly, hour, 0, 'spokenHour');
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
    const nextYear = /(?<![\p{L}\p{N}])(?:next\s+year|the\s+following\s+year)(?![\p{L}\p{N}])/iu.exec(text);
    if (nextYear) return { match: nextYear[0], index: nextYear.index, years: 1 };
    const halfYear = /(?<![\p{L}\p{N}])(?:in\s+half\s+a\s+year|half\s+a\s+year\s+from\s+now)(?![\p{L}\p{N}])/iu.exec(text);
    if (halfYear) return { match: halfYear[0], index: halfYear.index, years: 0.5, months: 6 };
    const relativeYear = /(?<![\p{L}\p{N}])(?:in)\s+((?:\d{1,2}|(?:a|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)))\s+(?:year|years)(?![\p{L}\p{N}])/iu.exec(text);
    if (!relativeYear) return null;
    const token = relativeYear[1].toLocaleLowerCase('en-US');
    const values = { 'a': 1, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10, 'eleven': 11, 'twelve': 12 };
    const years = /^\d{1,2}$/u.test(token) ? Number(token) : values[token];
    if (!Number.isInteger(years) || years < 1 || years > 99) return null;
    return { match: relativeYear[0], index: relativeYear.index, years };
  },
});
