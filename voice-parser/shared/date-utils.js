/**
 * Shared calendar arithmetic for the multilingual voice parser.
 * These helpers deliberately contain no language-specific words or regexes.
 */

/** Add calendar months while clamping the day to the target month's last day. */
export function addCalendarMonths(baseDate, monthsToAdd) {
  if (!(baseDate instanceof Date) || Number.isNaN(baseDate.getTime())) {
    throw new TypeError('baseDate must be a valid Date');
  }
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
 * Resolve a relative-month result without allowing an invalid explicit day
 * to roll into the following month. `firstDay` is used by "next month";
 * `preserveDay` is used by "in N months"; `explicitDay` selects a stated day.
 * Returns null when the explicitly requested day does not exist.
 */
export function resolveRelativeMonthDate(baseDate, monthsToAdd = 1, {
  day = null,
  mode = 'preserveDay'
} = {}) {
  if (!(baseDate instanceof Date) || Number.isNaN(baseDate.getTime())) {
    throw new TypeError('baseDate must be a valid Date');
  }
  if (!Number.isInteger(monthsToAdd) || monthsToAdd < 1 || monthsToAdd > 1200) {
    throw new RangeError('monthsToAdd must be an integer from 1 to 1200');
  }
  if (!['firstDay', 'preserveDay', 'explicitDay'].includes(mode)) {
    throw new RangeError('mode must be firstDay, preserveDay, or explicitDay');
  }

  const result = addCalendarMonths(baseDate, monthsToAdd);
  const daysInTargetMonth = new Date(
    result.getFullYear(), result.getMonth() + 1, 0
  ).getDate();

  if (mode === 'firstDay') {
    result.setDate(1);
  } else if (mode === 'explicitDay') {
    if (!Number.isInteger(day) || day < 1 || day > daysInTargetMonth) return null;
    result.setDate(day);
  } else if (day !== null && day !== undefined) {
    throw new TypeError('day is only valid when mode is explicitDay');
  }
  return result;
}

/** Add calendar years, clamping leap-day dates when necessary. */
export function addCalendarYears(baseDate, yearsToAdd) {
  if (!(baseDate instanceof Date) || Number.isNaN(baseDate.getTime())) {
    throw new TypeError('baseDate must be a valid Date');
  }
  if (!Number.isInteger(yearsToAdd)) {
    throw new TypeError('yearsToAdd must be an integer');
  }
  return addCalendarMonths(baseDate, yearsToAdd * 12);
}

/** Add calendar days without converting the operation to milliseconds. */
export function addCalendarDays(baseDate, daysToAdd) {
  if (!(baseDate instanceof Date) || Number.isNaN(baseDate.getTime())) {
    throw new TypeError('baseDate must be a valid Date');
  }
  if (!Number.isInteger(daysToAdd)) {
    throw new TypeError('daysToAdd must be an integer');
  }
  const result = new Date(baseDate);
  result.setDate(result.getDate() + daysToAdd);
  return result;
}

/** Return a copy set to local midnight. */
export function startOfLocalDay(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError('date must be a valid Date');
  }
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

/** Return the number of days from baseDate to the next requested weekday. */
export function daysUntilWeekday(baseDate, weekday, { inclusive = true } = {}) {
  if (!(baseDate instanceof Date) || Number.isNaN(baseDate.getTime())) {
    throw new TypeError('baseDate must be a valid Date');
  }
  if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) {
    throw new RangeError('weekday must be an integer from 0 (Sunday) to 6 (Saturday)');
  }

  const difference = (weekday - baseDate.getDay() + 7) % 7;
  return difference === 0 && !inclusive ? 7 : difference;
}

/** Find the 1st–5th occurrence of a weekday in a month. */
export function findNthWeekday(year, monthIndex, weekday, ordinal) {
  if (!Number.isInteger(year) || !Number.isInteger(monthIndex) || monthIndex < 0 || monthIndex > 11) {
    throw new RangeError('year and monthIndex must identify a valid month');
  }
  if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) {
    throw new RangeError('weekday must be an integer from 0 (Sunday) to 6 (Saturday)');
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
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const candidate = new Date(year, month - 1, day);
  return candidate.getFullYear() === year &&
    candidate.getMonth() === month - 1 &&
    candidate.getDate() === day;
}

/**
 * Resolve a parsed weekday expression to a local calendar date.
 * The base date can be an already-recognized explicit date; its time is kept.
 */
export function resolveWeekdayDate(expression, {
  baseDate = new Date(),
  now = new Date(),
  hasTime = false,
  nextWeek = false
} = {}) {
  if (!expression || !Number.isInteger(expression.weekday) || expression.weekday < 0 || expression.weekday > 6) {
    throw new TypeError('expression.weekday must be an integer from 0 (Sunday) to 6 (Saturday)');
  }
  for (const [name, value] of [['baseDate', baseDate], ['now', now]]) {
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      throw new TypeError(`${name} must be a valid Date`);
    }
  }

  const result = new Date(baseDate);
  const hour = result.getHours();
  const minute = result.getMinutes();
  const second = result.getSeconds();
  const millisecond = result.getMilliseconds();

  if (expression.mode === 'ordinal') {
    const ordinal = expression.ordinal;
    if (!Number.isInteger(ordinal) || ordinal < 1 || ordinal > 5) {
      throw new RangeError('weekday ordinal must be from 1 to 5');
    }

    let year = now.getFullYear();
    let month = now.getMonth();
    let candidate = findNthWeekday(year, month, expression.weekday, ordinal);
    const today = startOfLocalDay(now);
    if (!candidate || candidate < today) {
      const nextMonth = new Date(year, month + 1, 1);
      year = nextMonth.getFullYear();
      month = nextMonth.getMonth();
      candidate = findNthWeekday(year, month, expression.weekday, ordinal);
    }
    if (!candidate) throw new RangeError('requested ordinal weekday does not exist in the target month');
    result.setFullYear(candidate.getFullYear(), candidate.getMonth(), candidate.getDate());
  } else if (nextWeek) {
    const monday = new Date(now);
    monday.setHours(0, 0, 0, 0);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    result.setTime(monday.getTime());
    result.setDate(monday.getDate() + 7 + ((expression.weekday + 6) % 7));
  } else {
    let daysAhead = daysUntilWeekday(result, expression.weekday, {
      inclusive: expression.mode !== 'next'
    });

    if (expression.mode === 'unspecified' && daysAhead === 0 &&
        result.getFullYear() === now.getFullYear() &&
        result.getMonth() === now.getMonth() &&
        result.getDate() === now.getDate()) {
      const reminderHour = hasTime ? hour : 9;
      const reminderMinute = hasTime ? minute : 0;
      const passed = now.getHours() > reminderHour ||
        (now.getHours() === reminderHour && now.getMinutes() >= reminderMinute);
      if (passed) daysAhead = 7;
    }
    result.setDate(result.getDate() + daysAhead);
  }

  result.setHours(hour, minute, second, millisecond);
  return result;
}


/** Apply an independently parsed clock time to a resolved calendar date. */
export function applyClockTimeToDate(calendarDate, clockTime) {
  if (!(calendarDate instanceof Date) || Number.isNaN(calendarDate.getTime())) {
    throw new TypeError('calendarDate must be a valid Date');
  }
  const value = clockTime?.value ?? clockTime;
  if (!value || !Number.isInteger(value.hour) || value.hour < 0 || value.hour > 23 ||
      !Number.isInteger(value.minute) || value.minute < 0 || value.minute > 59) {
    throw new TypeError('clockTime must contain a valid hour and minute');
  }
  const result = new Date(calendarDate);
  result.setHours(value.hour, value.minute, 0, 0);
  return result;
}
