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
  mode = 'preserveDay'
} = {}) {
  assertValidDate(baseDate, 'baseDate');

  if (!Number.isInteger(monthsToAdd) || monthsToAdd < 1 || monthsToAdd > 1200) {
    throw new RangeError('monthsToAdd must be an integer from 1 to 1200');
  }

  if (!['firstDay', 'preserveDay', 'explicitDay'].includes(mode)) {
    throw new RangeError('mode must be firstDay, preserveDay, or explicitDay');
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
  if (year < 1000 || year > 9999) return false;
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  const candidate = new Date(year, month - 1, day);

  return candidate.getFullYear() === year &&
    candidate.getMonth() === month - 1 &&
    candidate.getDate() === day;
}

/**
 * Resolve a parsed weekday expression to a local calendar date.
 *
 * relativeWeeks:
 * - null/undefined: use the normal weekday rules.
 * - positive number: select that many weeks ahead.
 * - fractional values select the next whole-week cycle.
 *
 * A weekday remains the target day. Fractional weeks are not converted
 * into arbitrary additional calendar days.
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

  const result = new Date(baseDate);

  const hour = hasTime ? result.getHours() : 9;
  const minute = hasTime ? result.getMinutes() : 0;
  const second = hasTime ? result.getSeconds() : 0;
  const millisecond = hasTime ? result.getMilliseconds() : 0;

  const hasRelativeWeek = relativeWeeks !== null &&
    relativeWeeks !== undefined;

  if (expression.mode === 'ordinal') {
    const ordinal = expression.ordinal;

    if (!Number.isInteger(ordinal) || ordinal < 1 || ordinal > 5) {
      throw new RangeError('weekday ordinal must be from 1 to 5');
    }

    const reference = startOfLocalDay(baseDate);
    let year = reference.getFullYear();
    let month = reference.getMonth();

    if (hasRelativeWeek || nextWeek) {
      const weeks = hasRelativeWeek
        ? Math.ceil(relativeWeeks)
        : 1;

      const shifted = addCalendarDays(reference, weeks * 7);
      year = shifted.getFullYear();
      month = shifted.getMonth();
    }

    let candidate = findNthWeekday(
      year,
      month,
      expression.weekday,
      ordinal
    );

    if (!candidate || candidate < reference) {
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
  } else if (hasRelativeWeek || nextWeek) {
    const weeks = hasRelativeWeek
      ? Math.ceil(relativeWeeks)
      : 1;

    const reference = startOfLocalDay(baseDate);
    const monday = new Date(reference);

    monday.setDate(
      monday.getDate() - ((monday.getDay() + 6) % 7)
    );

    const targetDayOffset = (expression.weekday + 6) % 7;

    result.setTime(monday.getTime());
    result.setDate(
      monday.getDate() + weeks * 7 + targetDayOffset
    );
  } else {
    let daysAhead = daysUntilWeekday(result, expression.weekday, {
      inclusive: expression.mode !== 'next'
    });

    if (
      expression.mode === 'unspecified' &&
      daysAhead === 0 &&
      result.getFullYear() === now.getFullYear() &&
      result.getMonth() === now.getMonth() &&
      result.getDate() === now.getDate()
    ) {
      const passed =
        now.getHours() > hour ||
        (now.getHours() === hour && now.getMinutes() >= minute);

      if (passed) daysAhead = 7;
    }

    result.setDate(result.getDate() + daysAhead);
  }

  result.setHours(hour, minute, second, millisecond);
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
