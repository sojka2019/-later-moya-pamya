import { correctMonthToken, isNumericDateBlocked } from './quantity-guard.js';

const WORD_BOUNDARY_START = '(?<![\\p{L}\\p{N}])';
const WORD_BOUNDARY_END = '(?![\\p{L}\\p{N}])';

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&');
}

function validDate(year, monthIndex, day) {
  if (!Number.isInteger(year) || year < 1000 || year > 9999) return false;
  if (!Number.isInteger(monthIndex) || monthIndex < 0 || monthIndex > 11) return false;
  if (!Number.isInteger(day) || day < 1 || day > 31) return false;
  const date = new Date(year, monthIndex, day);
  return date.getFullYear() === year && date.getMonth() === monthIndex && date.getDate() === day;
}

function nextOccurrenceYear(monthIndex, day, now) {
  const currentYear = now.getFullYear();
  const candidate = new Date(currentYear, monthIndex, day);
  const today = new Date(currentYear, now.getMonth(), now.getDate());
  return candidate < today ? currentYear + 1 : currentYear;
}

const DATE_SYNTAX = Object.freeze({
  uk: { prefix: '(?:до\\s+)?', connector: '' },
  ru: { prefix: '(?:до\\s+)?', connector: '' },
  de: { prefix: '(?:am\\s+)?', connector: '' },
  en: { prefix: '(?:(?:on\\s+)?(?:the\\s+)?)?', connector: '(?:\\s+of)?' },
  fr: { prefix: '(?:le\\s+)?', connector: '' },
  it: { prefix: '(?:il\\s+)?', connector: '(?:\\s+di)?' },
  pl: { prefix: '(?:(?:w\\s+dniu)\\s+)?', connector: '' },
  es: { prefix: '(?:el\\s+)?', connector: '(?:\\s+de)?' }
});

function makeResult(matchText, index, value) {
  return { match: matchText, index, end: index + matchText.length, ...value };
}

/** Parse explicit calendar dates using only the selected language's dictionaries. */
export function parseCalendarDateExpression(text, language, now = new Date()) {
  if (typeof text !== 'string' || !language?.months || !language?.dayWords) return null;

  // ISO YYYY-MM-DD is language-independent.
  const iso = new RegExp(`${WORD_BOUNDARY_START}(\\d{4})-(\\d{2})-(\\d{2})${WORD_BOUNDARY_END}`, 'u').exec(text);
  if (iso) {
    const year = Number(iso[1]);
    const monthIndex = Number(iso[2]) - 1;
    const day = Number(iso[3]);
    return makeResult(iso[0], iso.index, { valid: validDate(year, monthIndex, day), year, month: monthIndex + 1, day, format: 'iso' });
  }

  // Numeric dates: dot means day.month; slash is accepted only when unambiguous.
  const numeric = new RegExp(`${WORD_BOUNDARY_START}(\\d{1,2})([./])(\\d{1,2})(?:[./](\\d{4}))?${WORD_BOUNDARY_END}`, 'u').exec(text);
  if (numeric && !isNumericDateBlocked(text, numeric, language)) {
    const first = Number(numeric[1]);
    const second = Number(numeric[3]);
    let day;
    let monthIndex;
    let validOrder = true;
    if (numeric[2] === '.') {
      day = first;
      monthIndex = second - 1;
    } else if (first > 12 && second >= 1 && second <= 12) {
      day = first;
      monthIndex = second - 1;
    } else if (second > 12 && first >= 1 && first <= 12) {
      day = second;
      monthIndex = first - 1;
    } else {
      day = first;
      monthIndex = second - 1;
      validOrder = false;
    }
    const year = numeric[4] ? Number(numeric[4]) : nextOccurrenceYear(monthIndex, day, now);
    return makeResult(numeric[0], numeric.index, { valid: validOrder && validDate(year, monthIndex, day), year, month: monthIndex + 1, day, format: 'numeric' });
  }

  const monthEntries = Object.entries(language.months)
    .filter(([name, month]) => typeof name === 'string' && Number.isInteger(month) && month >= 0 && month <= 11)
    .sort((a, b) => b[0].length - a[0].length);
  const dayEntries = Object.entries(language.dayWords)
    .filter(([name, day]) => typeof name === 'string' && Number.isInteger(day) && day >= 1 && day <= 31)
    .sort((a, b) => b[0].length - a[0].length);
  if (!monthEntries.length || !dayEntries.length) return null;

  const monthAlternation = monthEntries.map(([name]) => escapeRegex(name)).join('|');
  const dayAlternation = dayEntries.map(([name]) => escapeRegex(name)).join('|');

  // ASR typo correction is limited to a month-like word following a day token.
  const monthTokenCandidates = [
    ...text.matchAll(/(?<![\p{L}\p{N}])(?:\d{1,2}\.?|[\p{L}]+)\s+(\p{L}{4,})(?![\p{L}\p{N}])/gu),
    ...text.matchAll(/(?<![\p{L}\p{N}])(\p{L}{4,})\s+\d{1,2}(?:st|nd|rd|th|er)?(?![\p{L}\p{N}])/giu)
  ].sort((a, b) => a.index - b.index);
  let correction = null;
  for (const candidate of monthTokenCandidates) {
    const token = candidate[1];
    const corrected = correctMonthToken(token, language);
    if (corrected) {
      correction = { token, corrected, index: candidate.index + candidate[0].indexOf(token) };
      break;
    }
  }
  const parseText = correction
    ? text.slice(0, correction.index) + correction.corrected + text.slice(correction.index + correction.token.length)
    : text;

  const monthLookup = new Map(monthEntries.map(([name, month]) => [name.toLocaleLowerCase(language.locale), month]));
  const dayLookup = new Map(dayEntries.map(([name, day]) => [name.toLocaleLowerCase(language.locale), day]));
  const syntax = DATE_SYNTAX[String(language.locale || '').slice(0, 2)] || { prefix: '', connector: '' };

  const dayFirst = new RegExp(
    `${WORD_BOUNDARY_START}${syntax.prefix}(${dayAlternation}|\\d{1,2}(?:st|nd|rd|th|er)?\\.?)` +
    `${syntax.connector}\\s+(${monthAlternation})\\.?(?:${syntax.connector}\\s+(\\d{4}))?${WORD_BOUNDARY_END}`,
    'iu'
  ).exec(parseText);

  const monthFirst = new RegExp(
    `${WORD_BOUNDARY_START}(?:on\\s+)?(${monthAlternation})\\.?\\s+(${dayAlternation}|\\d{1,2}(?:st|nd|rd|th|er)?)(?:,?\\s+(\\d{4}))?${WORD_BOUNDARY_END}`,
    'iu'
  ).exec(parseText);

  let match = null;
  let dayToken;
  let monthToken;
  let yearToken;
  let monthFirstOrder = false;
  if (dayFirst && monthFirst) {
    if (monthFirst[3] && !dayFirst[3]) {
      match = monthFirst; monthToken = monthFirst[1]; dayToken = monthFirst[2]; yearToken = monthFirst[3]; monthFirstOrder = true;
    } else {
      match = dayFirst; dayToken = dayFirst[1]; monthToken = dayFirst[2]; yearToken = dayFirst[3];
    }
  } else if (dayFirst) {
    match = dayFirst; dayToken = dayFirst[1]; monthToken = dayFirst[2]; yearToken = dayFirst[3];
  } else if (monthFirst) {
    match = monthFirst; monthToken = monthFirst[1]; dayToken = monthFirst[2]; yearToken = monthFirst[3]; monthFirstOrder = true;
  }
  if (!match) return null;

  // Preserve the German spoken half-hour guard from the legacy parser.
  const germanHalfDigitalGuard = language.locale === 'de-DE' && /(?<![\p{L}\p{N}])(?:\d{1,2}|[a-zäöüß]+(?:und[a-zäöüß]+)?)\s+(?:uhr\s+)?(?:nach|vor)\s+\d{1,2}:30(?:\s+uhr)?(?![\p{L}\p{N}])/iu.exec(text);
  if (germanHalfDigitalGuard && match.index < germanHalfDigitalGuard.index + germanHalfDigitalGuard[0].length && match.index + match[0].length > germanHalfDigitalGuard.index) return null;

  const monthIndex = monthLookup.get(monthToken.toLocaleLowerCase(language.locale));
  const normalizedDayToken = dayToken.toLocaleLowerCase(language.locale).replace(/[.,]$/u, '').replace(/(?:st|nd|rd|th|er)$/iu, '');
  const day = dayLookup.get(normalizedDayToken) ?? Number(normalizedDayToken);
  const year = yearToken ? Number(yearToken) : nextOccurrenceYear(monthIndex, day, now);
  const valid = monthIndex !== undefined && validDate(year, monthIndex, day);

  let originalMatch = match[0];
  if (correction && match.index <= correction.index && correction.index < match.index + match[0].length) {
    const tokenOffset = correction.index - match.index;
    originalMatch = match[0].slice(0, tokenOffset) + correction.token + match[0].slice(tokenOffset + correction.corrected.length);
  }
  return makeResult(originalMatch, match.index, {
    valid, year, month: monthIndex + 1, day,
    format: monthFirstOrder ? 'month-first' : 'day-first',
    correctedMonth: correction?.corrected || null
  });
}
