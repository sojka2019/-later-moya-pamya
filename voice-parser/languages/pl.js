import { parseWeekdayExpression } from '../shared/weekday-parser.js';
import { parseCalendarDateExpression } from '../shared/calendar-date-parser.js';

// pl-PL calendar dictionaries extracted from the existing index.html.
// This module contains dictionaries only; parsing rules remain in index.html for now.

export const plLanguage = Object.freeze({
  locale: 'pl-PL',
  quantityUnits: Object.freeze([
    'litr', 'litra', 'litry', 'litrów', 'litrze', 'litrami', 'litrach', 'kilogram', 'kilograma', 'kilogramy', 'kilogramów', 'gram', 'grama', 'gramy', 'gramów', 'paczka', 'paczki', 'paczek', 'sztuka', 'sztuki', 'sztuk', 'opakowanie', 'opakowania', 'opakowań', 'karton', 'kartony', 'kartonów', 'butelka', 'butelki', 'butelek'
  ]),
  months: Object.freeze({
    'stycznia': 0,
    'styczeń': 0,
    'sty': 0,
    'lutego': 1,
    'luty': 1,
    'lut': 1,
    'marca': 2,
    'marzec': 2,
    'marcu': 2,
    'kwietnia': 3,
    'kwiecień': 3,
    'kwietniu': 3,
    'kwi': 3,
    'maja': 4,
    'maj': 4,
    'maju': 4,
    'czerwca': 5,
    'czerwiec': 5,
    'cze': 5,
    'lipca': 6,
    'lipiec': 6,
    'lip': 6,
    'sierpnia': 7,
    'sierpień': 7,
    'sie': 7,
    'września': 8,
    'wrzesień': 8,
    'wrz': 8,
    'października': 9,
    'październik': 9,
    'paź': 9,
    'paz': 9,
    'listopada': 10,
    'listopad': 10,
    'lis': 10,
    'grudnia': 11,
    'grudzień': 11,
    'gru': 11,
  }),
  dayWords: Object.freeze({
    'pierwszego': 1,
    'drugiego': 2,
    'trzeciego': 3,
    'czwartego': 4,
    'piątego': 5,
    'szóstego': 6,
    'siódmego': 7,
    'ósmego': 8,
    'dziewiątego': 9,
    'dziesiątego': 10,
    'jedenastego': 11,
    'dwunastego': 12,
    'trzynastego': 13,
    'czternastego': 14,
    'piętnastego': 15,
    'szesnastego': 16,
    'siedemnastego': 17,
    'osiemnastego': 18,
    'dziewiętnastego': 19,
    'dwudziestego': 20,
    'dwudziestego pierwszego': 21,
    'dwudziestego drugiego': 22,
    'dwudziestego trzeciego': 23,
    'dwudziestego czwartego': 24,
    'dwudziestego piątego': 25,
    'dwudziestego szóstego': 26,
    'dwudziestego siódmego': 27,
    'dwudziestego ósmego': 28,
    'dwudziestego dziewiątego': 29,
    'trzydziestego': 30,
    'trzydziestego pierwszego': 31,
  }),
  weekdays: Object.freeze({
    'poniedziałek': 1,
    'wtorek': 2,
    'środa': 3,
    'środę': 3,
    'czwartek': 4,
    'piątek': 5,
    'piątku': 5,
    'sobota': 6,
    'sobotę': 6,
    'niedziela': 0,
    'niedzielę': 0,
  }),

  weekdayModifiers: Object.freeze({
    next: Object.freeze(['następny', 'następnego', 'następna', 'następnej', 'następne', 'następną', 'następni', 'następnych', 'przyszły', 'przyszłego', 'przyszła', 'przyszłej', 'przyszłe', 'przyszłą', 'przyszli', 'przyszłych']),
    this: Object.freeze(['ten', 'ta', 'to', 'tego', 'tej', 'tym']),
    prepositions: Object.freeze(['w', 'we', 'na']),
  }),
  weekdayOrdinals: Object.freeze({'pierwszy': 1, 'pierwsza': 1, 'pierwszego': 1, 'pierwszej': 1, 'drugi': 2, 'druga': 2, 'drugiego': 2, 'drugiej': 2, 'trzeci': 3, 'trzecia': 3, 'trzeciego': 3, 'trzeciej': 3, 'czwarty': 4, 'czwarta': 4, 'czwartego': 4, 'czwartej': 4}),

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

    const nextMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:w\s+przyszłym\s+tygodniu|w\s+następnym\s+tygodniu|w\s+przyszlym\s+tygodniu|w\s+następnym\s+tygodniu)(?![\p{L}\p{N}])`, 'iu'));
    if (nextMatch) return { match: nextMatch[0], index: nextMatch.index, weeks: 1 };

    const fractionalMatch = text.match(new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?:za|po))\s+((?:półtora|półtorej|dwa\s+i\s+pół|dwie\s+i\s+pół))\s+(?:(?:tydzień|tygodnia|tygodnie|tygodni))(?![\p{L}\p{N}])`, 'iu'));
    if (fractionalMatch) {
      const phrase = fractionalMatch[1].toLocaleLowerCase('pl-PL');
      const oneAndHalf = /(?:півтора|півтори|полтора|полторы|anderthalb|anderthalbe|eineinhalb|one\s+and\s+a?\s*half|un\s+et\s+demi|une\s+et\s+demie|uno\s+e\s+mezzo|una\s+e\s+mezza|półtora|półtorej|uno\s+y\s+medio|una\s+y\s+media)/iu.test(phrase);
      return { match: fractionalMatch[0], index: fractionalMatch.index, weeks: oneAndHalf ? 1.5 : 2.5 };
    }

    const regex = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:za|po)\s+(jeden|jedna|jedną|jedno|dwie|trzy|dwa|1|2|3)\s+(?:tydzień|tygodnia|tygodnie|tygodni)(?![\p{L}\p{N}])`, 'iu');
    const match = text.match(regex);
    if (!match) return null;
    const word = match[1].toLocaleLowerCase('pl-PL');
    const values = {'jeden': 1, 'jedna': 1, 'jedną': 1, 'jedno': 1, 'dwa': 2, 'dwie': 2, 'trzy': 3, '1': 1, '2': 2, '3': 3};
    const weeks = values[word];
    if (!Number.isInteger(weeks) || weeks < 1 || weeks > 3) return null;
    return { match: match[0],
      index: match.index, weeks };
  },

  parseRelativeDays(text) {
    if (typeof text !== 'string') return null;
    const numbers = Object.freeze({
      "jeden": 1,
      "jedna": 1,
      "jedno": 1,
      "jedną": 1,
      "dwa": 2,
      "dwie": 2,
      "dwóch": 2,
      "trzy": 3,
      "cztery": 4,
      "pięć": 5,
      "piec": 5,
      "sześć": 6,
      "szesc": 6,
      "siedem": 7,
      "osiem": 8,
      "dziewięć": 9,
      "dziewiec": 9,
      "dziesięć": 10,
      "dziesiec": 10,
      "jedenaście": 11,
      "jedenascie": 11,
      "dwanaście": 12,
      "dwanascie": 12,
      "trzynaście": 13,
      "trzynascie": 13,
      "czternaście": 14,
      "czternascie": 14,
      "piętnaście": 15,
      "pietnascie": 15,
      "szesnaście": 16,
      "szesnascie": 16,
      "siedemnaście": 17,
      "siedemnascie": 17,
      "osiemnaście": 18,
      "osiemnascie": 18,
      "dziewiętnaście": 19,
      "dziewietnascie": 19,
      "dwadzieścia": 20,
      "dwadziescia": 20,
      "dwadzieścia jeden": 21,
      "dwadzieścia dwa": 22,
      "dwadzieścia trzy": 23,
      "dwadzieścia cztery": 24,
      "dwadzieścia pięć": 25,
      "dwadzieścia sześć": 26,
      "dwadzieścia siedem": 27,
      "dwadzieścia osiem": 28,
      "dwadzieścia dziewięć": 29,
      "trzydzieści": 30,
      "trzydziesci": 30,
      "trzydzieści jeden": 31,
      "trzydziesci jeden": 31
    });
    const numberPattern = String.raw`(?:dwadzieścia\s+dziewięć|dwadzieścia\s+cztery|dwadzieścia\s+siedem|dwadzieścia\s+jeden|dwadzieścia\s+sześć|dwadzieścia\s+osiem|trzydzieści\s+jeden|trzydziesci\s+jeden|dwadzieścia\s+trzy|dwadzieścia\s+pięć|dwadzieścia\s+dwa|dziewiętnaście|dziewietnascie|siedemnaście|siedemnascie|czternaście|czternascie|osiemnaście|osiemnascie|dwadzieścia|dwadziescia|trzydzieści|trzydziesci|jedenaście|jedenascie|trzynaście|trzynascie|piętnaście|pietnascie|szesnaście|szesnascie|dwanaście|dwanascie|dziewięć|dziewiec|dziesięć|dziesiec|cztery|siedem|jeden|jedna|jedno|jedną|dwóch|sześć|szesc|osiem|dwie|trzy|pięć|piec|dwa|\d{1,2})`;
    const unitPattern = String.raw`(?:dzień|dni|dnia|dniu)`;
    const prefixPattern = String.raw`(?:za)`;
    const regex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(?:(${numberPattern})\s+)?(${unitPattern})(?![\p{L}\p{N}])`,
      'iu'
    );
    const match = text.match(regex);
    if (!match) return null;
    const numberText = (match[1] || '1').toLocaleLowerCase('pl-PL');
    const days = /^\d{1,2}$/u.test(numberText) ? Number(numberText) : numbers[numberText];
    if (!Number.isInteger(days) || days < 1 || days > 31) return null;
    return { match: match[0],
      index: match.index, days };
  },


  // Відносні календарні місяці: локальні прийменники, числівники та форми одиниць.
  parseRelativeMonths(text) {
    if (typeof text !== 'string') return null;
    const nextRegex = /(?<![\p{L}\p{N}])(?:w\s+przyszłym\s+miesiącu|w\s+przyszlym\s+miesiacu|w\s+następnym\s+miesiącu|w\s+następnym\s+miesiacu)(?![\p{L}\p{N}])/iu;
    const nextMatch = text.match(nextRegex);
    const numberPattern = String.raw`(?:jeden|jedna|jedno|jednym|dwa|dwie|trzy|cztery|pięć|piec|sześć|szesc|siedem|osiem|dziewięć|dziewiec|dziesięć|dziesiec|jedenaście|jedenascie|dwanaście|dwanascie|\d{1,2})`;
    const unitPattern = String.raw`(?:miesiąc|miesiąca|miesiące|miesięcy|miesiacu|miesiace|miesiecy)`;
    const prefixPattern = String.raw`(?:za|przez)`;
    const relativeRegex = new RegExp(
      String.raw`(?<![\p{L}\p{N}])${prefixPattern}\s+(${numberPattern})\s+${unitPattern}(?![\p{L}\p{N}])`,
      'iu'
    );
    const relativeMatch = text.match(relativeRegex);
    let match = nextMatch || relativeMatch;
    if (!match) return null;

    let months = 1;
    if (relativeMatch && match === relativeMatch) {
      const token = relativeMatch[1].toLocaleLowerCase('pl-PL');
      const values = {
        'jeden':1,'jedna':1,'jedno':1,'jednym':1,'dwa':2,'dwie':2,'trzy':3,'cztery':4,'pięć':5,'piec':5,'sześć':6,'szesc':6,'siedem':7,'osiem':8,'dziewięć':9,'dziewiec':9,'dziesięć':10,'dziesiec':10,'jedenaście':11,'jedenascie':11,'dwanaście':12,'dwanascie':12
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

  // Polish absolute clock time: digital, spoken hours and colloquial forms.
  clockHours: Object.freeze({
    pierwsza: 1, pierwszej: 1,
    druga: 2, drugiej: 2,
    trzecia: 3, trzeciej: 3,
    czwarta: 4, czwartej: 4,
    piąta: 5, piątej: 5,
    szósta: 6, szóstej: 6,
    siódma: 7, siódmej: 7,
    ósma: 8, ósmej: 8,
    dziewiąta: 9, dziewiątej: 9,
    dziesiąta: 10, dziesiątej: 10,
    jedenasta: 11, jedenastej: 11,
    dwunasta: 12, dwunastej: 12,
    trzynasta: 13, trzynastej: 13,
    czternasta: 14, czternastej: 14,
    piętnasta: 15, piętnastej: 15,
    szesnasta: 16, szesnastej: 16,
    siedemnasta: 17, siedemnastej: 17,
    osiemnasta: 18, osiemnastej: 18,
    dziewiętnasta: 19, dziewiętnastej: 19,
    dwudziesta: 20, dwudziestej: 20,
    'dwudziesta pierwsza': 21, 'dwudziestej pierwszej': 21,
    'dwudziesta druga': 22, 'dwudziestej drugiej': 22,
    'dwudziesta trzecia': 23, 'dwudziestej trzeciej': 23
  }),

  parseDayPeriod(text) {
    if (typeof text !== 'string') return null;
    const match = /(?<![\p{L}\p{N}])(?<period>przed\s+południem|po\s+południu|w\s+nocy|rano|wieczorem|nocą|południe|popołudniu|popołudniem)(?![\p{L}\p{N}])/iu.exec(text);
    if (!match) return null;
    const token = match.groups.period.toLocaleLowerCase('pl-PL').replace(/\s+/gu, ' ');
    const period = /rano/u.test(token) ? 'morning'
      : /przed\s+południem/u.test(token) ? 'morning'
      : /po\s+południu|popołud/u.test(token) ? 'afternoon'
      : /wieczor/u.test(token) ? 'evening' : 'night';
    return { match: match[0], index: match.index, period, token };
  },

  // Polish day periods: detect all markers in the original text.
  parseDayPeriods(text) {
    if (typeof text !== 'string') return [];

    const regex =
      /(?<![\p{L}\p{N}])(?<period>przed\s+południem|po\s+południu|popołudniem|popołudniu|wieczorem|w\s+nocy|nocą|rano|południe|północ|północy)(?![\p{L}\p{N}])/giu;
    const results = [];

    for (const match of text.matchAll(regex)) {
      const token = match.groups.period
        .toLocaleLowerCase('pl-PL')
        .replace(/\s+/gu, ' ');

      let category;
      let kind = 'period';

      if (token === 'południe') {
        category = 'noon';
        kind = 'exact';
      } else if (token === 'północ' || token === 'północy') {
        category = 'midnight';
        kind = 'exact';
      } else if (token === 'rano' || token === 'przed południem') {
        category = 'morning';
      } else if (
        token === 'po południu' ||
        token === 'popołudniu' ||
        token === 'popołudniem'
      ) {
        category = 'afternoon';
      } else if (token === 'wieczorem') {
        category = 'evening';
      } else if (token === 'w nocy' || token === 'nocą') {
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
      const prefix = text.slice(0, index).match(/(?<![\p{L}\p{N}])o\s*$/iu);
      if (prefix) { index -= prefix[0].length; match = prefix[0] + match; }
      candidates.push({ match, index, hour, minute, method });
    };
    const getHour = token => /^\d+$/u.test(token) ? Number(token) : this.clockHours[token.toLocaleLowerCase('pl-PL')];
    const hourWords = Object.keys(this.clockHours).sort((a,b) => b.length-a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const minuteValues = {
      zero: 0, jeden: 1, jedna: 1, dwa: 2, dwie: 2, trzy: 3, cztery: 4, pięć: 5, piec: 5, sześć: 6, szesc: 6,
      siedem: 7, osiem: 8, dziewięć: 9, dziewiec: 9, dziesięć: 10, dziesiec: 10, jedenaście: 11, jedenascie: 11,
      dwanaście: 12, dwanascie: 12, trzynaście: 13, trzynascie: 13, czternaście: 14, czternascie: 14,
      piętnaście: 15, pietnascie: 15, szesnaście: 16, szesnascie: 16, siedemnaście: 17, siedemnascie: 17,
      osiemnaście: 18, osiemnascie: 18, dziewiętnaście: 19, dziewietnascie: 19,
      dwadzieścia: 20, dwadziescia: 20, trzydzieści: 30, trzydziesci: 30, czterdzieści: 40, czterdziesci: 40,
      pięćdziesiąt: 50, piecdziesiat: 50
    };
    const polishUnits = { 1: ['jeden', 'jedna'], 2: ['dwa', 'dwie'], 3: ['trzy'], 4: ['cztery'], 5: ['pięć', 'piec'], 6: ['sześć', 'szesc'], 7: ['siedem'], 8: ['osiem'], 9: ['dziewięć', 'dziewiec'] };
    for (const [tens, tensWords] of [[20, ['dwadzieścia', 'dwadziescia']], [30, ['trzydzieści', 'trzydziesci']], [40, ['czterdzieści', 'czterdziesci']], [50, ['pięćdziesiąt', 'piecdziesiat']]]) {
      for (const tensWord of tensWords) {
        for (const [unit, forms] of Object.entries(polishUnits)) {
          for (const form of forms) minuteValues[`${tensWord} ${form}`] = tens + Number(unit);
        }
      }
    }
    const minuteWords = Object.keys(minuteValues).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');

    const digital = /(?<![\p{L}\p{N}])(?:o\s*)?(\d{1,2})\s*(?::|\.|h)\s*(\d{1,2})(?![\p{L}\p{N}]|:\d)/iu.exec(text);
    if (digital) {
      const hour = Number(digital[1]), minute = Number(digital[2]);
      if (hour > 23 || minute > 59) return null;
      add(digital, hour, minute, 'polishDigital');
    } else if (/(?<![\p{L}\p{N}])(?:o\s*)?\d{1,2}\s*(?::|\.|h)\s*\d{1,2}/iu.test(text)) return null;

    const spoken = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:o\s+)?(?<hour>${hourWords}|\d{1,2})(?:\s+godzin(?:a|ę|y|ie))?(?:\s+(?<minutes>${minuteWords}|\d{1,2}))?(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (spoken) {
      const hour = getHour(spoken.groups.hour);
      const minute = spoken.groups.minutes ? (/^\d+$/u.test(spoken.groups.minutes) ? Number(spoken.groups.minutes) : minuteValues[spoken.groups.minutes.toLocaleLowerCase('pl-PL')]) : 0;
      if (Number.isInteger(hour) && Number.isInteger(minute)) add(spoken, hour, minute, 'polishSpokenHour');
    }

    const colloquial = new RegExp(String.raw`(?<![\p{L}\p{N}])(?:(?<half>wpół\s+do)|(?<quarter>kwadrans\s+(?:po|do))|(?<amount>${minuteWords})\s+(?<direction>po|do)|za\s+(?:(?<beforeQuarter>kwadrans)|(?<before>${minuteWords})))\s+(?<hour>${hourWords})(?![\p{L}\p{N}])`, 'iu').exec(text);
    if (colloquial) {
      const h = getHour(colloquial.groups.hour);
      const token = (colloquial.groups.amount || colloquial.groups.before || '').toLocaleLowerCase('pl-PL');
      const amount = colloquial.groups.half ? 30 : (colloquial.groups.quarter || colloquial.groups.beforeQuarter) ? 15 : minuteValues[token];
      const direction = colloquial.groups.half || /\bdo$/u.test(colloquial.groups.quarter || '') || colloquial.groups.direction === 'do' || colloquial.groups.before || colloquial.groups.beforeQuarter ? 'to' : 'past';
      if (Number.isInteger(h) && Number.isInteger(amount)) {
        const resultHour = direction === 'to' ? (h + 23) % 24 : h;
        const resultMinute = direction === 'to' ? 60 - amount : amount;
        add(colloquial, resultHour, resultMinute, 'polishColloquial');
      }
    }

    const quarterWords = /(?<![\p{L}\p{N}])(?:kwadrans\s+po\s+(?<pastHour>[\p{L}]+)|kwadrans\s+do\s+(?<toHour>[\p{L}]+)|wpół\s+do\s+(?<halfHour>[\p{L}]+))(?![\p{L}\p{N}])/iu.exec(text);
    if (quarterWords) {
      const token = quarterWords.groups.pastHour || quarterWords.groups.toHour || quarterWords.groups.halfHour;
      const h = getHour(token);
      const to = !!(quarterWords.groups.toHour || quarterWords.groups.halfHour);
      const minute = quarterWords.groups.halfHour ? 30 : 15;
      if (Number.isInteger(h)) add(quarterWords, to ? (h + 23) % 24 : h, to ? 60 - minute : minute, 'polishQuarterHalf');
    }

    if (!candidates.length) return null;
    candidates.sort((a,b)=>a.index-b.index || b.match.length-a.match.length);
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
    const nextYear = /(?<![\p{L}\p{N}])(?:w\s+przyszłym\s+roku|w\s+przyszlym\s+roku|w\s+następnym\s+roku|w\s+następnym\s+roku)(?![\p{L}\p{N}])/iu.exec(text);
    if (nextYear) return { match: nextYear[0], index: nextYear.index, years: 1 };
    const halfYear = /(?<![\p{L}\p{N}])(?:za\s+pół\s+roku|za\s+pol\s+roku)(?![\p{L}\p{N}])/iu.exec(text);
    if (halfYear) return { match: halfYear[0], index: halfYear.index, years: 0.5, months: 6 };
    const relativeYear = /(?<![\p{L}\p{N}])(?:za)\s+((?:\d{1,2}|(?:jeden|jedna|jedno|dwa|dwie|trzy|cztery|pięć|piec|sześć|szesc|siedem|osiem|dziewięć|dziewiec|dziesięć|dziesiec|jedenaście|jedenascie|dwanaście|dwanascie)))\s+(?:rok|roku|lata|lat)(?![\p{L}\p{N}])/iu.exec(text);
    if (!relativeYear) return null;
    const token = relativeYear[1].toLocaleLowerCase('pl-PL');
    const values = { 'jeden': 1, 'jedna': 1, 'jedno': 1, 'dwa': 2, 'dwie': 2, 'trzy': 3, 'cztery': 4, 'pięć': 5, 'piec': 5, 'sześć': 6, 'szesc': 6, 'siedem': 7, 'osiem': 8, 'dziewięć': 9, 'dziewiec': 9, 'dziesięć': 10, 'dziesiec': 10, 'jedenaście': 11, 'jedenascie': 11, 'dwanaście': 12, 'dwanascie': 12 };
    const years = /^\d{1,2}$/u.test(token) ? Number(token) : values[token];
    if (!Number.isInteger(years) || years < 1 || years > 99) return null;
    return { match: relativeYear[0], index: relativeYear.index, years };
  },
});
