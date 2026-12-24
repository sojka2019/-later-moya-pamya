import {
  correctMonthToken,
  isNumericDateBlocked
} from './quantity-guard.js';

const WORD_BOUNDARY_START = '(?<![\\p{L}\\p{N}])';
const WORD_BOUNDARY_END = '(?![\\p{L}\\p{N}])';

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeWord(value, locale) {
  return value.toLocaleLowerCase(locale || undefined).normalize('NFC');
}

function validDate(year, monthIndex, day) {
  if (!Number.isInteger(year) || year < 1000 || year > 9999) return false;
  if (!Number.isInteger(monthIndex) || monthIndex < 0 || monthIndex > 11) return false;
  if (!Number.isInteger(day) || day < 1 || day > 31) return false;

  const date = new Date(year, monthIndex, day);

  return date.getFullYear() === year &&
    date.getMonth() === monthIndex &&
    date.getDate() === day;
}

function resolveExplicitDateYear(yearToken, monthIndex, day, now) {
  const yearExplicit = Boolean(yearToken);
  const currentYear = now.getFullYear();

  if (yearExplicit) {
    const year = Number(yearToken);
    const valid = validDate(year, monthIndex, day);

    return {
      year,
      yearExplicit: true,
      valid,
      dateError: valid ? null : 'invalid_calendar_date'
    };
  }

  // February 29 without a year is the one exception: choose the nearest
  // future occurrence, including the current year if it is still upcoming.
  if (monthIndex === 1 && day === 29) {
    const today = new Date(currentYear, now.getMonth(), now.getDate());

    for (let year = currentYear; year <= currentYear + 8; year++) {
      if (!validDate(year, monthIndex, day)) continue;

      const candidate = new Date(year, monthIndex, day);
      if (candidate >= today) {
        return {
          year,
          yearExplicit: false,
          inferredLeapYear: true,
          valid: true,
          dateError: null
        };
      }
    }

    return {
      year: currentYear,
      yearExplicit: false,
      valid: false,
      dateError: 'invalid_calendar_date'
    };
  }

  if (!validDate(currentYear, monthIndex, day)) {
    return {
      year: currentYear,
      yearExplicit: false,
      valid: false,
      dateError: 'invalid_calendar_date'
    };
  }

  const candidate = new Date(currentYear, monthIndex, day);
  const today = new Date(currentYear, now.getMonth(), now.getDate());
  const isPast = candidate < today;

  return {
    year: currentYear,
    yearExplicit: false,
    valid: !isPast,
    dateError: isPast ? 'date_in_past' : null
  };
}

const DATE_SYNTAX = Object.freeze({
  uk: {
    prefix: '(?:до\\s+)?',
    connector: '',
    monthFirstPrefix: ''
  },
  ru: {
    prefix: '(?:до\\s+)?',
    connector: '',
    monthFirstPrefix: ''
  },
  de: {
    prefix: '(?:am\\s+)?',
    connector: '',
    monthFirstPrefix: ''
  },
  en: {
    prefix: '(?:(?:on\\s+)?(?:the\\s+)?)?',
    connector: '(?:\\s+of)?',
    monthFirstPrefix: '(?:on\\s+)?'
  },
  fr: {
    prefix: '(?:le\\s+)?',
    connector: '',
    monthFirstPrefix: ''
  },
  it: {
    prefix: '(?:il\\s+)?',
    connector: '(?:\\s+di)?',
    monthFirstPrefix: ''
  },
  pl: {
    prefix: '(?:(?:w\\s+dniu)\\s+)?',
    connector: '',
    monthFirstPrefix: ''
  },
  es: {
    prefix: '(?:el\\s+)?',
    connector: '(?:\\s+de)?',
    monthFirstPrefix: ''
  }
});

function makeResult(originalText, start, end, value) {
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end <= start ||
    end > originalText.length
  ) {
    return null;
  }

  return {
    match: originalText.slice(start, end),
    index: start,
    end,
    ...value
  };
}

/**
 * Build corrected parsing text while preserving exact original ranges.
 *
 * boundaryMap maps positions BETWEEN characters in corrected text
 * to positions in the original text.
 *
 * Internal boundaries inside a corrected token are null, preventing
 * partial matches from being mapped to incorrect original positions.
 */
function buildCorrectedText(text, language) {
const candidates = [
  ...[...text.matchAll(
    /(?<![\p{L}\p{N}])(?:\d{1,2}\.?|[\p{L}]+)\s+(\p{L}{4,})(?![\p{L}\p{N}])/gu
  )].map(match => ({
    match,
    monthOffset: match[0].lastIndexOf(match[1])
  })),

  ...[...text.matchAll(
    /(?<![\p{L}\p{N}])(\p{L}{4,})\s+\d{1,2}(?:st|nd|rd|th|er)?(?![\p{L}\p{N}])/giu
  )].map(match => ({
    match,
    monthOffset: match[0].indexOf(match[1])
  }))
].sort((a, b) => a.match.index - b.match.index);

  const corrections = [];
  const usedRanges = [];

  for (const item of candidates) {
    const candidate = item.match;
    const token = candidate[1];
    const start = candidate.index + item.monthOffset;
    const end = start + token.length;

    if (usedRanges.some(
      range => start < range.end && end > range.start
    )) {
      continue;
    }

    const corrected = correctMonthToken(token, language);

    if (!corrected || corrected === token) continue;

    corrections.push({
      start,
      end,
      original: token,
      corrected
    });

    usedRanges.push({ start, end });
  }

  if (!corrections.length) {
    return {
      text,
      boundaryMap: Array.from(
        { length: text.length + 1 },
        (_, index) => index
      ),
      corrections: []
    };
  }

  let output = '';
  const boundaryMap = [0];
  let cursor = 0;

  function appendUnchanged(start, end) {
    output += text.slice(start, end);

    for (let index = start + 1; index <= end; index++) {
      boundaryMap.push(index);
    }
  }

  for (const correction of corrections) {
    appendUnchanged(cursor, correction.start);

    output += correction.corrected;

    for (let index = 1; index < correction.corrected.length; index++) {
      boundaryMap.push(null);
    }

    boundaryMap.push(correction.end);

    cursor = correction.end;
  }

  appendUnchanged(cursor, text.length);

  return {
    text: output,
    boundaryMap,
    corrections
  };
}

/**
 * Map a transformed-text range back to the original source text.
 * A range may include a complete corrected token, but never only
 * a fragment of one.
 */
function mapOriginalRange(boundaryMap, start, end, originalLength) {
  if (
    !Array.isArray(boundaryMap) ||
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end <= start ||
    end >= boundaryMap.length
  ) {
    return null;
  }

  const originalStart = boundaryMap[start];
  const originalEnd = boundaryMap[end];

  if (
    !Number.isInteger(originalStart) ||
    !Number.isInteger(originalEnd) ||
    originalStart < 0 ||
    originalEnd > originalLength ||
    originalEnd <= originalStart
  ) {
    return null;
  }

  return {
    start: originalStart,
    end: originalEnd
  };
}

function getNumericDateResult(text, now, language) {
 const numericRegex = new RegExp(
   `${WORD_BOUNDARY_START}(\\d{1,2})([./])(\\d{1,2})(?:\\2(\\d{4}))?${WORD_BOUNDARY_END}(?![./]\\d)`,
   'gu'
 );

  for (const numeric of text.matchAll(numericRegex)) {
    if (isNumericDateBlocked(text, numeric, language)) continue;

    const first = Number(numeric[1]);
    const second = Number(numeric[3]);

let day;
let monthIndex;
let validOrder = true;

// Крапка: однозначний формат день.місяць.
if (numeric[2] === '.') {
  day = first;
  monthIndex = second - 1;
}

// Слеш: визначаємо порядок лише тоді, коли це можливо.
else if (
  first > 12 &&
  first <= 31 &&
  second >= 1 &&
  second <= 12
) {
  day = first;
  monthIndex = second - 1;
}
else if (
  second > 12 &&
  second <= 31 &&
  first >= 1 &&
  first <= 12
) {
  day = second;
  monthIndex = first - 1;
}
else {
  day = first;
  monthIndex = second - 1;
  validOrder = false;
}

// Неоднозначність — лише коли обидва числа можуть бути місяцем.
const ambiguousSlash =
  numeric[2] === '/' &&
  first >= 1 && first <= 12 &&
  second >= 1 && second <= 12;

const dateInfo = ambiguousSlash
  ? {
      year: numeric[4]
        ? Number(numeric[4])
        : now.getFullYear(),
      yearExplicit: Boolean(numeric[4]),
      valid: false,
      dateError: 'ambiguous_numeric_date'
    }
  : resolveExplicitDateYear(
      numeric[4] || null,
      monthIndex,
      day,
      now
    );

    const valid = validOrder && dateInfo.valid;

    const result = makeResult(
      text,
      numeric.index,
      numeric.index + numeric[0].length,
      {
        valid,
        calendarValid: ambiguousSlash
          ? null
          : validDate(dateInfo.year, monthIndex, day),
        invalidExplicitDate: !valid,
        year: dateInfo.year,
        yearExplicit: dateInfo.yearExplicit,
        inferredLeapYear: Boolean(dateInfo.inferredLeapYear),
        month: monthIndex + 1,
        day,
        format: 'numeric',
        dateError: ambiguousSlash
          ? 'ambiguous_numeric_date'
          : dateInfo.dateError,
        requiresConfirmation: false
      }
    );

    // The first explicit numeric date wins even when invalid. Do not
    // silently skip it in favour of another date later in the sentence.
    if (result) return result;
  }

  return null;
}

/**
 * Parse explicit calendar dates using only the selected language's dictionaries.
 */
export function parseCalendarDateExpression(text, language, now = new Date()) {
  if (typeof text !== 'string') {
    return null;
  }

  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new TypeError('now must be a valid Date');
  }

const dateCandidates = [];

function selectFirstDateCandidate() {
  dateCandidates.sort((a, b) => {
    if (a.index !== b.index) return a.index - b.index;

    if (Boolean(a.yearExplicit) !== Boolean(b.yearExplicit)) {
      return a.yearExplicit ? -1 : 1;
    }

    return b.match.length - a.match.length;
  });

  return dateCandidates[0] || null;
}
  
  // ISO YYYY-MM-DD is language-independent.
  const isoRegex = new RegExp(
    `${WORD_BOUNDARY_START}(\\d{4})-(\\d{2})-(\\d{2})${WORD_BOUNDARY_END}`,
    'gu'
  );

const iso = isoRegex.exec(text);

if (iso) {
  const year = Number(iso[1]);
  const monthIndex = Number(iso[2]) - 1;
  const day = Number(iso[3]);
  const calendarValid = validDate(year, monthIndex, day);

  const isoResult = makeResult(
    text,
    iso.index,
    iso.index + iso[0].length,
    {
      valid: calendarValid,
      calendarValid,
      invalidExplicitDate: !calendarValid,
      year,
      yearExplicit: true,
      month: monthIndex + 1,
      day,
      format: 'iso',
      dateError: calendarValid ? null : 'invalid_calendar_date',
      requiresConfirmation: false
    }
  );

  if (isoResult) dateCandidates.push(isoResult);
}

  // Check all numeric candidates, not only the first one.
  const numericResult = getNumericDateResult(text, now, language);

  // An explicit numeric date (valid or invalid) must not be replaced by
  // a later spoken date expression in the same phrase.
  if (numericResult) {
    dateCandidates.push(numericResult);
  }
  const locale = language.locale || undefined;

  const monthEntries = Object.entries(language.months)
    .filter(([name, month]) =>
      typeof name === 'string' &&
      name.length > 0 &&
      Number.isInteger(month) &&
      month >= 0 &&
      month <= 11
    )
    .sort((a, b) => b[0].length - a[0].length);

  const dayEntries = Object.entries(language.dayWords)
    .filter(([name, day]) =>
      typeof name === 'string' &&
      name.length > 0 &&
      Number.isInteger(day) &&
      day >= 1 &&
      day <= 31
    )
    .sort((a, b) => b[0].length - a[0].length);

  if (!monthEntries.length || !dayEntries.length) {
    return selectFirstDateCandidate();
  }

  const monthAlternation = monthEntries
    .map(([name]) => escapeRegex(name))
    .join('|');

  const dayAlternation = dayEntries
    .map(([name]) => escapeRegex(name))
    .join('|');

  const corrected = buildCorrectedText(text, language);
  const parseText = corrected.text;
  const boundaryMap = corrected.boundaryMap;

  const monthLookup = new Map(
    monthEntries.map(([name, month]) => [
      normalizeWord(name, locale),
      month
    ])
  );

  const dayLookup = new Map(
    dayEntries.map(([name, day]) => [
      normalizeWord(name, locale),
      day
    ])
  );

  const syntax = DATE_SYNTAX[
    String(locale || '').slice(0, 2)
  ] || {
    prefix: '',
    connector: '',
    monthFirstPrefix: ''
  };

  const dayFirstRegex = new RegExp(
    `${WORD_BOUNDARY_START}${syntax.prefix}` +
    `(${dayAlternation}|\\d{1,2}(?:st|nd|rd|th|er)?\\.?)` +
    `${syntax.connector}\\s+(${monthAlternation})` +
    `\\.?` +
    `(?:${syntax.connector}\\s+(\\d{4}))?` +
    `${WORD_BOUNDARY_END}`,
    'giu'
  );

  const monthFirstRegex = new RegExp(
    `${WORD_BOUNDARY_START}${syntax.monthFirstPrefix}` +
    `(${monthAlternation})\\.?\\s+` +
    `(${dayAlternation}|\\d{1,2}(?:st|nd|rd|th|er)?)` +
    `(?:,?\\s+(\\d{4}))?` +
    `${WORD_BOUNDARY_END}`,
    'giu'
  );

  const candidates = [];

  for (const match of parseText.matchAll(dayFirstRegex)) {
    candidates.push({
      match,
      order: 'day-first',
      dayToken: match[1],
      monthToken: match[2],
      yearToken: match[3] || null
    });
  }

  for (const match of parseText.matchAll(monthFirstRegex)) {
    candidates.push({
      match,
      order: 'month-first',
      dayToken: match[2],
      monthToken: match[1],
      yearToken: match[3] || null
    });
  }

  candidates.sort((a, b) => {
    if (a.match.index !== b.match.index) {
      return a.match.index - b.match.index;
    }

    // Prefer a candidate with an explicit year when both patterns
    // identify the same starting position.
    if (Boolean(a.yearToken) !== Boolean(b.yearToken)) {
      return a.yearToken ? -1 : 1;
    }

    return b.match[0].length - a.match[0].length;
  });

  for (const candidate of candidates) {
    const match = candidate.match;

    // Preserve the German spoken half-hour guard from the legacy parser.
    const germanHalfDigitalGuard =
      language.locale === 'de-DE' &&
      /(?<![\p{L}\p{N}])(?:\d{1,2}|[a-zäöüß]+(?:und[a-zäöüß]+)?)\s+(?:uhr\s+)?(?:nach|vor)\s+\d{1,2}:30(?:\s+uhr)?(?![\p{L}\p{N}])/iu.exec(text);

    const mappedRange = mapOriginalRange(
      boundaryMap,
      match.index,
      match.index + match[0].length,
      text.length
    );

    if (!mappedRange) continue;

    if (
      germanHalfDigitalGuard &&
      mappedRange.start < germanHalfDigitalGuard.index + germanHalfDigitalGuard[0].length &&
      mappedRange.end > germanHalfDigitalGuard.index
    ) {
      continue;
    }

    const monthKey = normalizeWord(candidate.monthToken, locale);
    const monthIndex = monthLookup.get(monthKey);

    const normalizedDayToken = normalizeWord(
      candidate.dayToken,
      locale
    )
      .replace(/[.,]$/u, '')
      .replace(/(?:st|nd|rd|th|er)$/iu, '');

    const day = dayLookup.get(normalizedDayToken) ??
      (/^\d{1,2}$/u.test(normalizedDayToken)
        ? Number(normalizedDayToken)
        : NaN);

    if (monthIndex === undefined || !Number.isInteger(day)) {
      continue;
    }

    const dateInfo = resolveExplicitDateYear(
      candidate.yearToken,
      monthIndex,
      day,
      now
    );
    const correction = corrected.corrections?.find(
      item => item.start < mappedRange.end && item.end > mappedRange.start
    ) || null;

    const originalResult = makeResult(
      text,
      mappedRange.start,
      mappedRange.end,
      {
        valid: dateInfo.valid && !correction,
        calendarValid: validDate(dateInfo.year, monthIndex, day),
        invalidExplicitDate: !dateInfo.valid,
        year: dateInfo.year,
        yearExplicit: dateInfo.yearExplicit,
        inferredLeapYear: Boolean(dateInfo.inferredLeapYear),
        month: monthIndex + 1,
        day,
        format: candidate.order,
        correctedMonth: correction?.corrected || null,
        originalMonth: correction?.original || null,
        requiresConfirmation: Boolean(correction),
        dateError: correction ? 'month_corrected' : dateInfo.dateError
      }
    );

    // Preserve the first explicit date candidate, including invalid or
    // corrected candidates, so downstream stages cannot invent a fallback.
    if (originalResult) {
      dateCandidates.push(originalResult);
    }
  }

  return selectFirstDateCandidate();
}
