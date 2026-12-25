/**
 * Нормалізує результат старого мовного методу, не змінюючи його контракт.
 * raw зберігає всі початкові поля, value містить поля спільного API.
 */

/**
 * Знаходить однозначну позицію збігу, якщо мовний метод
 * не передав raw.index.
 */
function resolveMatchIndex(text, raw) {
  if (Number.isInteger(raw.index)) {
    const index = raw.index;

    if (
      index < 0 ||
      index + raw.match.length > text.length ||
      text.slice(index, index + raw.match.length) !== raw.match
    ) {
      return null;
    }

    return index;
  }

  const index = text.indexOf(raw.match);

  if (index < 0) return null;

  // Якщо збіг повторюється, без raw.index неможливо
  // достовірно визначити, який саме фрагмент знайшов метод.
  if (text.indexOf(raw.match, index + 1) !== -1) {
    return null;
  }

  return index;
}

/**
 * Перевіряє та нормалізує одного кандидата дня тижня.
 * Індекси кандидата мають відповідати тексту,
 * у якому було викликано мовний метод.
 */
function normalizeWeekdayCandidate(text, candidate) {
  if (
    !candidate ||
    typeof candidate !== 'object' ||
    typeof candidate.match !== 'string' ||
    candidate.match.length === 0 ||
    !Number.isInteger(candidate.index) ||
    !Number.isInteger(candidate.end) ||
    candidate.index < 0 ||
    candidate.end <= candidate.index ||
    candidate.end > text.length ||
    text.slice(candidate.index, candidate.end) !== candidate.match ||
    !Number.isInteger(candidate.weekday) ||
    candidate.weekday < 0 ||
    candidate.weekday > 6
  ) {
    return null;
  }

  if (
    candidate.ordinal !== undefined &&
    candidate.ordinal !== null &&
    (!Number.isInteger(candidate.ordinal) ||
      candidate.ordinal < 1 ||
      candidate.ordinal > 5)
  ) {
    return null;
  }

  return {
    match: candidate.match,
    index: candidate.index,
    end: candidate.end,
    weekday: candidate.weekday,
    weekdayText: candidate.weekdayText ?? null,
    modifier: candidate.modifier ?? null,
    mode: candidate.mode ?? null,
    ordinal: candidate.ordinal ?? null,
    modifierPosition: candidate.modifierPosition ?? null,
    preposition: candidate.preposition ?? null
  };
}

/**
 * Нормалізує результат із кількома знайденими днями тижня.
 * Не вибирає один із кандидатів автоматично.
 */
function normalizeAmbiguousWeekdayValue(raw, text) {
  if (
    raw.ambiguous !== true ||
    !Array.isArray(raw.candidates) ||
    raw.candidates.length < 2
  ) {
    return null;
  }

  const candidates = [];

  for (const candidate of raw.candidates) {
    const normalized = normalizeWeekdayCandidate(text, candidate);

    if (!normalized) return null;

    candidates.push(normalized);
  }

  // Кандидати мають бути впорядковані за позицією в тексті
  // та не повинні накладатися один на одного.
  for (let i = 1; i < candidates.length; i++) {
    if (
      candidates[i].index < candidates[i - 1].index ||
      candidates[i].index < candidates[i - 1].end
    ) {
      return null;
    }
  }

  return {
    ambiguous: true,
    weekday: null,
    mode: 'ambiguous',
    candidates
  };
}

function normalizeWeekdayValue(raw, text) {
  if (raw.ambiguous === true) {
    return normalizeAmbiguousWeekdayValue(raw, text);
  }

  if (!Number.isInteger(raw.weekday) ||
      raw.weekday < 0 ||
      raw.weekday > 6) {
    return null;
  }

  if (
    raw.ordinal !== undefined &&
    raw.ordinal !== null &&
    (!Number.isInteger(raw.ordinal) ||
      raw.ordinal < 1 ||
      raw.ordinal > 5)
  ) {
    return null;
  }

  return {
    weekday: raw.weekday,
    modifier: raw.modifier ?? null,
    mode: raw.mode ?? null,
    ordinal: raw.ordinal ?? null,
    modifierPosition: raw.modifierPosition ?? null,
    preposition: raw.preposition ?? null
  };
}

/**
 * Перевіряє та нормалізує один маркер періоду доби.
 * Індекси кандидата мають відповідати початковому тексту.
 */
function normalizeDayPeriodCandidate(text, candidate) {
  const allowedCategoriesByKind = {
    period: [
      'morning',
      'afternoon',
      'evening',
      'night'
    ],
    exact: [
      'noon',
      'midnight'
    ],
    special: [
      'workday_end',
      'after_school'
    ],
    meridiem: [
      'am',
      'pm'
    ]
  };

  if (
    !candidate ||
    typeof candidate !== 'object' ||
    typeof candidate.match !== 'string' ||
    candidate.match.length === 0 ||
    !Number.isInteger(candidate.index) ||
    !Number.isInteger(candidate.end) ||
    candidate.index < 0 ||
    candidate.end <= candidate.index ||
    candidate.end > text.length ||
    text.slice(candidate.index, candidate.end) !== candidate.match ||
    typeof candidate.token !== 'string' ||
    candidate.token.length === 0 ||
    !Object.prototype.hasOwnProperty.call(
      allowedCategoriesByKind,
      candidate.kind
    ) ||
    !allowedCategoriesByKind[candidate.kind].includes(
      candidate.category
    )
  ) {
    return null;
  }

  return {
    match: candidate.match,
    index: candidate.index,
    end: candidate.end,
    token: candidate.token,
    category: candidate.category,
    kind: candidate.kind
  };
}

export function normalizeLegacyResult(text, raw, type) {
  if (
    typeof text !== 'string' ||
    !raw ||
    typeof raw !== 'object' ||
    typeof raw.match !== 'string' ||
    raw.match.length === 0
  ) {
    return null;
  }

  const index = resolveMatchIndex(text, raw);
  if (index === null) return null;

  let value;

  switch (type) {
    case 'relativeTime':
      value = {};
      for (const key of ['hours', 'minutes', 'totalMinutes']) {
        if (Number.isFinite(raw[key])) value[key] = raw[key];
      }
      break;

    case 'relativeDays':
      value = {};
      for (const key of ['days', 'hours', 'minutes', 'totalMinutes']) {
        if (Number.isFinite(raw[key])) value[key] = raw[key];
      }
      break;

    case 'relativeWeeks':
      value = {};
      if (Number.isFinite(raw.weeks)) value.weeks = raw.weeks;
      break;

   case 'relativeMonths':
     value = {};
     if (Number.isFinite(raw.months)) value.months = raw.months;
     if (Number.isFinite(raw.day)) value.day = raw.day;

     if (raw.mode !== undefined) {
       value.mode = raw.mode === 'preserveDay'
         ? 'sameDay'
         : raw.mode;
     }
     break;

    case 'calendarDate':
      value = {};
      for (const key of [
        'valid', 'calendarValid', 'invalidExplicitDate', 'year', 'yearExplicit',
        'inferredLeapYear', 'month', 'day', 'format', 'dateError',
        'correctedMonth', 'originalMonth', 'requiresConfirmation'
      ]) {
        if (raw[key] !== undefined) value[key] = raw[key];
      }
      break;

    case 'relativeYears':
      value = {};
      if (Number.isFinite(raw.years)) value.years = raw.years;
      if (Number.isFinite(raw.months)) value.months = raw.months;
      break;

    case 'clockTime': {
      const clockValue =
        raw.value && typeof raw.value === 'object'
          ? raw.value
          : raw;

      value = {};

      if (Number.isFinite(clockValue.hour)) {
        value.hour = clockValue.hour;
      }

      if (Number.isFinite(clockValue.minute)) {
        value.minute = clockValue.minute;
      }

      if (clockValue.period !== undefined) {
        value.period = clockValue.period;
      }

      break;
    }

    case 'weekday':
      value = normalizeWeekdayValue(raw, text);
      if (!value) return null;
      break;

    default:
      value = { ...raw };
      delete value.match;
      delete value.index;
      break;
  }

  return {
    type,
    match: raw.match,
    index,
    end: index + raw.match.length,
    value,
    raw: { ...raw }
  };
}

/**
 * Створює етапний адаптер поверх старих мовних методів.
 * Кожен етап запускається окремо, щоб зберегти порядок і повторні проходи
 * старого parseVoiceReminder().
 */
export function createLanguageAdapter(
  language,
  stages = {},
  languageCode = null
) {
  if (!language || typeof language !== 'object') {
    throw new TypeError('language must be a language parser object');
  }
  function runStage(text, entries = []) {
    if (typeof text !== 'string') return null;

    for (const entry of entries) {
      const methodName = typeof entry === 'string' ? entry : entry.method;
      const type = typeof entry === 'string' ? 'clockTime' : entry.type;
      const method = language[methodName];

      if (typeof method !== 'function') continue;

      const raw = method.call(language, text);
      const normalized = normalizeLegacyResult(text, raw, type);

      if (normalized) return normalized;
    }

    return null;
  }

  const relativeStages = Object.freeze({ ...(stages.relative || {}) });
  const clockStages = Object.freeze({ ...(stages.clock || {}) });

return Object.freeze({
    source: language,
    languageCode,
    locale: language.locale ?? null,
    
    relativeStageNames: Object.freeze(Object.keys(relativeStages)),
    clockStageNames: Object.freeze(Object.keys(clockStages)),

    runRelativeStage(name, text) {
      return runStage(text, relativeStages[name]);
    },

    runClockStage(name, text) {
      return runStage(text, clockStages[name]);
    },

    parseCalendarDate(text) {
      const method = language.parseCalendarDate;

      if (typeof method !== 'function') return null;

      return normalizeLegacyResult(
        text,
        method.call(language, text),
        'calendarDate'
      );
    },

     parseWeekday(text) {
      const method = language.parseWeekday;

      if (typeof method !== 'function') return null; 

      return normalizeLegacyResult(
        text,
        method.call(language, text),
        'weekday'
      );
    },

    parseAbsoluteTime(text) {
      if (typeof text !== 'string') return null;

      const method = language.parseAbsoluteTime;

      if (typeof method !== 'function') return null;

      const raw = method.call(language, text);

      const normalized = normalizeLegacyResult(
        text,
        raw,
        'clockTime'
      );

      if (!normalized) return null;

      return {
        ...normalized,
        method: normalized.raw?.method ?? null
      };
    },

    applyDayPeriod(hour, period) {
      if (
        !Number.isInteger(hour) ||
        hour < 0 ||
        hour > 23 ||
        typeof period !== 'string' ||
        !period
      ) {
        return null;
      }

      const method = language.applyDayPeriod;

      if (typeof method !== 'function') {
        return null;
      }

      const result = method.call(language, hour, period);

      if (
        !Number.isInteger(result) ||
        result < 0 ||
        result > 23
      ) {
        return null;
      }

      return result;
    },

    parseDayPeriods(text) {
      if (typeof text !== 'string') return [];

      const method = language.parseDayPeriods;

      if (typeof method !== 'function') return [];

      const rawResults = method.call(language, text);

      if (!Array.isArray(rawResults)) return [];

      const results = [];

      for (const candidate of rawResults) {
        const normalized = normalizeDayPeriodCandidate(
          text,
          candidate
        );

        if (!normalized) return [];

        results.push(normalized);
      }

      results.sort((a, b) => a.index - b.index);

      for (let i = 1; i < results.length; i++) {
        if (results[i].index < results[i - 1].end) {
          return [];
        }
      }

      return results;
    }
    
  });
}
