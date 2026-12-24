/**
 * Shared calendar arithmetic for the multilingual voice parser.
 * These helpers deliberately contain no language-specific words or regexes.
 */

/** Validate a Date instance. */
function assertValidDate(value, name) {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
    throw new TypeError(`${name} must be a valid Date`);
  }
}

/**
 * Add a relative week duration using calendar days and local time.
 * This avoids treating every calendar week as exactly 168 local hours.
 */
function addRelativeWeeks(baseDate, weeksToAdd) {
  assertValidDate(baseDate, 'baseDate');

  if (
    typeof weeksToAdd !== 'number' ||
    !Number.isFinite(weeksToAdd) ||
    weeksToAdd <= 0
  ) {
    throw new RangeError('weeksToAdd must be a positive finite number');
  }

  const totalDays = weeksToAdd * 7;
  const wholeDays = Math.floor(totalDays);
  const fractionalDay = totalDays - wholeDays;

  const result = addCalendarDays(baseDate, wholeDays);

  if (fractionalDay > 0) {
    const fractionalMilliseconds = Math.round(
      fractionalDay * 24 * 60 * 60 * 1000
    );

    const hours = Math.floor(fractionalMilliseconds / 3600000);
    const minutes = Math.floor(
      (fractionalMilliseconds % 3600000) / 60000
    );
    const seconds = Math.floor(
      (fractionalMilliseconds % 60000) / 1000
    );
    const milliseconds = fractionalMilliseconds % 1000;

    result.setHours(
      result.getHours() + hours,
      result.getMinutes() + minutes,
      result.getSeconds() + seconds,
      result.getMilliseconds() + milliseconds
    );
  }

  return result;
}

/** Add calendar months while clamping the day to the target month's last day. */
export function addCalendarMonths(baseDate, monthsToAdd) {
  assertValidDate(baseDate, 'baseDate');

  if (!Number.isInteger(monthsToAdd)) {
    throw new TypeError('monthsToAdd must be an integer');
  }

  const result = new Date(baseDate);
  const originalDay = result.getDate();

  result.setDate(1);
  result.setMonth(result.getMonth() + monthsToAdd);

  const lastDay = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0
  ).getDate();

  result.setDate(Math.min(originalDay, lastDay));
  return result;
}

/**
 * Resolve a relative-month result.
 * Returns null when an explicitly requested day does not exist.
 */
export function resolveRelativeMonthDate(baseDate, monthsToAdd = 1, {
  day = null,
  mode = 'sameDay'
} = {}) {
  assertValidDate(baseDate, 'baseDate');

  if (!Number.isInteger(monthsToAdd) || monthsToAdd < 1 || monthsToAdd > 1200) {
    throw new RangeError('monthsToAdd must be an integer from 1 to 1200');
  }

  if (!['firstDay', 'sameDay', 'explicitDay'].includes(mode)) {
    throw new RangeError('mode must be firstDay, sameDay, or explicitDay');
  }

  const result = addCalendarMonths(baseDate, monthsToAdd);
  const daysInTargetMonth = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0
  ).getDate();

  if (mode === 'firstDay') {
    result.setDate(1);
  } else if (mode === 'explicitDay') {
    if (!Number.isInteger(day) || day < 1 || day > daysInTargetMonth) {
      return null;
    }
    result.setDate(day);
  } else if (day !== null && day !== undefined) {
    throw new TypeError('day is only valid when mode is explicitDay');
  }

  return result;
}

/** Add calendar years, clamping leap-day dates when necessary. */
export function addCalendarYears(baseDate, yearsToAdd) {
  assertValidDate(baseDate, 'baseDate');

  if (!Number.isInteger(yearsToAdd)) {
    throw new TypeError('yearsToAdd must be an integer');
  }

  return addCalendarMonths(baseDate, yearsToAdd * 12);
}

/** Add calendar days without converting the operation to milliseconds. */
export function addCalendarDays(baseDate, daysToAdd) {
  assertValidDate(baseDate, 'baseDate');

  if (!Number.isInteger(daysToAdd)) {
    throw new TypeError('daysToAdd must be an integer');
  }

  const result = new Date(baseDate);
  result.setDate(result.getDate() + daysToAdd);
  return result;
}

/** Return a copy set to local midnight. */
export function startOfLocalDay(date) {
  assertValidDate(date, 'date');

  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

/** Return the number of days from baseDate to the requested weekday. */
export function daysUntilWeekday(baseDate, weekday, { inclusive = true } = {}) {
  assertValidDate(baseDate, 'baseDate');

  if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) {
    throw new RangeError(
      'weekday must be an integer from 0 (Sunday) to 6 (Saturday)'
    );
  }

  const difference = (weekday - baseDate.getDay() + 7) % 7;
  return difference === 0 && !inclusive ? 7 : difference;
}

/** Find the 1st–5th occurrence of a weekday in a month. */
export function findNthWeekday(year, monthIndex, weekday, ordinal) {
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(monthIndex) ||
    monthIndex < 0 ||
    monthIndex > 11
  ) {
    throw new RangeError('year and monthIndex must identify a valid month');
  }

  if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) {
    throw new RangeError(
      'weekday must be an integer from 0 (Sunday) to 6 (Saturday)'
    );
  }

  if (!Number.isInteger(ordinal) || ordinal < 1 || ordinal > 5) {
    throw new RangeError('ordinal must be an integer from 1 to 5');
  }

  const firstDay = new Date(year, monthIndex, 1).getDay();
  const day = 1 + ((weekday - firstDay + 7) % 7) + (ordinal - 1) * 7;
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();

  return day <= lastDay ? new Date(year, monthIndex, day) : null;
}

/** Validate numeric year/month/day without allowing Date rollover. */
export function isValidCalendarDate(year, month, day) {
  if (![year, month, day].every(Number.isInteger)) return false;
  if (year < 1000 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const candidate = new Date(year, month - 1, day);

  return candidate.getFullYear() === year &&
    candidate.getMonth() === month - 1 &&
    candidate.getDate() === day;
}

/**
 * Resolve a parsed weekday expression to a local calendar date.
 *
 * Week semantics:
 * - next: the matching weekday in the next calendar week.
 * - this: the matching weekday in the current calendar week.
 * - unspecified: the nearest upcoming matching weekday, including today.
 * - relativeWeeks: selects the calendar week containing the exact relative
 *   target date; the named weekday is then selected within that week.
 *
 * Returns null when an explicitly requested "this" weekday has already passed.
 */
export function resolveWeekdayDate(expression, {
  baseDate = new Date(),
  now = new Date(),
  hasTime = false,
  nextWeek = false,
  relativeWeeks = null
} = {}) {
  if (
    !expression ||
    !Number.isInteger(expression.weekday) ||
    expression.weekday < 0 ||
    expression.weekday > 6
  ) {
    throw new TypeError(
      'expression.weekday must be an integer from 0 (Sunday) to 6 (Saturday)'
    );
  }

  assertValidDate(baseDate, 'baseDate');
  assertValidDate(now, 'now');

  if (typeof hasTime !== 'boolean' || typeof nextWeek !== 'boolean') {
    throw new TypeError('hasTime and nextWeek must be booleans');
  }

  if (
    relativeWeeks !== null &&
    relativeWeeks !== undefined &&
    (typeof relativeWeeks !== 'number' ||
      !Number.isFinite(relativeWeeks) ||
      relativeWeeks <= 0)
  ) {
    throw new RangeError('relativeWeeks must be a positive finite number');
  }

  const validModes = ['unspecified', 'next', 'this', 'ordinal'];
  const mode = expression.mode ?? 'unspecified';

  if (!validModes.includes(mode)) {
    throw new RangeError(`Unsupported weekday mode: ${mode}`);
  }

  const result = new Date(baseDate);
  const hour = hasTime ? result.getHours() : 9;
  const minute = hasTime ? result.getMinutes() : 0;
  const second = hasTime ? result.getSeconds() : 0;
  const millisecond = hasTime ? result.getMilliseconds() : 0;
  const hasRelativeWeek = relativeWeeks !== null && relativeWeeks !== undefined;

  if (mode === 'ordinal') {
    const ordinal = expression.ordinal;

    if (!Number.isInteger(ordinal) || ordinal < 1 || ordinal > 5) {
      throw new RangeError('weekday ordinal must be from 1 to 5');
    }

    const reference = hasRelativeWeek
      ? addRelativeWeeks(baseDate, relativeWeeks)
      : startOfLocalDay(baseDate);

    let year = reference.getFullYear();
    let month = reference.getMonth();

    if (nextWeek && !hasRelativeWeek) {
      const shifted = addCalendarDays(reference, 7);
      year = shifted.getFullYear();
      month = shifted.getMonth();
    }

    let candidate = findNthWeekday(year, month, expression.weekday, ordinal);

    if (!candidate || candidate < startOfLocalDay(reference)) {
      const nextMonth = new Date(year, month + 1, 1);
      candidate = findNthWeekday(
        nextMonth.getFullYear(),
        nextMonth.getMonth(),
        expression.weekday,
        ordinal
      );
    }

    if (!candidate) {
      throw new RangeError(
        'requested ordinal weekday does not exist in the target month'
      );
    }

    result.setFullYear(
      candidate.getFullYear(),
      candidate.getMonth(),
      candidate.getDate()
    );
  } else if (
    hasRelativeWeek ||
    nextWeek ||
    mode === 'this' ||
    mode === 'next'
  ) {
    let weekReference;

    if (hasRelativeWeek) {
      weekReference = addRelativeWeeks(baseDate, relativeWeeks);
    } else if (nextWeek || mode === 'next') {
      weekReference = addCalendarDays(startOfLocalDay(baseDate), 7);
    } else {
      weekReference = startOfLocalDay(baseDate);
    }

    const monday = new Date(weekReference);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

    const targetDayOffset = (expression.weekday + 6) % 7;

    result.setFullYear(
      monday.getFullYear(),
      monday.getMonth(),
      monday.getDate() + targetDayOffset
    );
  } else {
    const referenceDay = startOfLocalDay(result);
    let daysAhead = daysUntilWeekday(
      referenceDay,
      expression.weekday,
      { inclusive: true }
    );

    result.setDate(result.getDate() + daysAhead);
  }

  result.setHours(hour, minute, second, millisecond);

  if (mode === 'this' && !hasRelativeWeek && result.getTime() <= now.getTime()) {
    return null;
  }

  if (
    mode === 'unspecified' &&
    !hasRelativeWeek &&
    !nextWeek &&
    result.getTime() <= now.getTime()
  ) {
    result.setDate(result.getDate() + 7);
  }

  return result;
}

/** Apply an independently parsed clock time to a resolved calendar date. */
export function applyClockTimeToDate(calendarDate, clockTime) {
  assertValidDate(calendarDate, 'calendarDate');

  const value = clockTime?.value ?? clockTime;

  if (
    !value ||
    !Number.isInteger(value.hour) ||
    value.hour < 0 ||
    value.hour > 23 ||
    !Number.isInteger(value.minute) ||
    value.minute < 0 ||
    value.minute > 59
  ) {
    throw new TypeError('clockTime must contain a valid hour and minute');
  }

  const result = new Date(calendarDate);
  result.setHours(value.hour, value.minute, 0, 0);
  return result;
}
