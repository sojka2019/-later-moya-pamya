/**
 * Нормалізує результат старого мовного методу, не змінюючи його контракт.
 * raw зберігає всі початкові поля, value містить поля спільного API.
 */
export function normalizeLegacyResult(text, raw, type) {
  if (typeof text !== 'string' || !raw || typeof raw !== 'object' || typeof raw.match !== 'string') {
    return null;
  }

  // Використовуємо позицію regex-збігу, якщо мовний метод її передав.
  // Fallback зберігає сумісність зі старими методами без raw.index.
  const suppliedIndex = Number.isInteger(raw.index) ? raw.index : null;
  const index = suppliedIndex !== null && text.slice(suppliedIndex, suppliedIndex + raw.match.length) === raw.match
    ? suppliedIndex
    : text.indexOf(raw.match);
  if (index < 0) return null;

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
      if (raw.mode !== undefined) value.mode = raw.mode;
      break;
    case 'calendarDate':
      value = {};
      for (const key of ['valid', 'year', 'month', 'day', 'format']) {
        if (raw[key] !== undefined) value[key] = raw[key];
      }
      break;
    case 'relativeYears':
      value = {};
      if (Number.isFinite(raw.years)) value.years = raw.years;
      if (Number.isFinite(raw.months)) value.months = raw.months;
      break;
    case 'clockTime':
      value = {};
      if (Number.isFinite(raw.hour)) value.hour = raw.hour;
      if (Number.isFinite(raw.minute)) value.minute = raw.minute;
      if (raw.period !== undefined) value.period = raw.period;
      break;
    default:
      value = { ...raw };
      delete value.match;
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
export function createLanguageAdapter(language, stages = {}) {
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
      return normalizeLegacyResult(text, method.call(language, text), 'calendarDate');
    },
    parseWeekday(text) {
      const method = language.parseWeekday;
      if (typeof method !== 'function') return null;
      return normalizeLegacyResult(text, method.call(language, text), 'weekday');
    }
  });
}
