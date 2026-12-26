/**
 * Спільний конвеєр застосування періодів доби.
 *
 * Відповідальність:
 * - прийняти базовий час від clock-time-pipeline;
 * - перевірити кількість і сумісність маркерів;
 * - застосувати період доби;
 * - повернути конфлікт або неоднозначність замість здогадок.
 *
 * Мовне розпізнавання тут не виконується.
 */

const PERIOD_CATEGORIES = new Set([
  'morning',
  'before_noon',
  'afternoon',
  'evening',
  'night'
]);

const EXACT_CATEGORIES = new Set([
  'noon',
  'midnight'
]);

const MERIDIEM_CATEGORIES = new Set([
  'am',
  'pm'
]);

const DEFAULT_PERIOD_TIMES = Object.freeze({
  morning: { hour: 9, minute: 0 },
  before_noon: { hour: 11, minute: 0 },
  afternoon: { hour: 14, minute: 0 },
  evening: { hour: 19, minute: 0 },
  night: { hour: 23, minute: 0 },
  noon: { hour: 12, minute: 0 },
  midnight: { hour: 0, minute: 0 },
  workday_end: { hour: 17, minute: 0 },
  after_school: { hour: 15, minute: 0 }
});

function result(status, fields = {}) {
  return Object.freeze({
    type: 'dayPeriod',
    status,
    ...fields
  });
}

function readClockTime(clockTime) {
  if (!clockTime || typeof clockTime !== 'object') return null;

  // Підтримуємо результат runClockTimePipeline().
  const value = clockTime.value ?? clockTime;

  if (
    !value ||
    !Number.isInteger(value.hour) ||
    !Number.isInteger(value.minute) ||
    value.hour < 0 ||
    value.hour > 23 ||
    value.minute < 0 ||
    value.minute > 59
  ) {
    return null;
  }

  return {
    hour: value.hour,
    minute: value.minute
  };
}

function validateMarker(marker) {
  if (!marker || typeof marker !== 'object') return false;

  if (
    !Number.isInteger(marker.index) ||
    !Number.isInteger(marker.end) ||
    marker.index < 0 ||
    marker.end <= marker.index ||
    typeof marker.token !== 'string' ||
    !marker.token.trim()
  ) {
    return false;
  }

  if (marker.kind === 'period') {
    return PERIOD_CATEGORIES.has(marker.category);
  }

  if (marker.kind === 'exact') {
    return EXACT_CATEGORIES.has(marker.category);
  }

  if (marker.kind === 'meridiem') return MERIDIEM_CATEGORIES.has(marker.category);

  if (marker.kind === 'special') {
    return marker.category === 'workday_end' ||
      marker.category === 'after_school';
  }

  return false;
}

function applyMarker(time, marker) {
  const { hour, minute } = time;
  const { category, kind } = marker;

  // Спеціальні маркери не змінюють конкретно вказаний час.
  if (kind === 'special') {
    return {
      status: 'ok',
      time: { hour, minute }
    };
  }

  if (kind === 'exact') {
    if (category === 'noon') {
      if (hour !== 12) {
        return { status: 'conflict', reason: 'noon_hour_conflict' };
      }

      return {
        status: 'ok',
        time: { hour: 12, minute }
      };
    }

    if (category === 'midnight') {
      if (hour !== 0 && hour !== 12) {
        return { status: 'conflict', reason: 'midnight_hour_conflict' };
      }

      return {
        status: 'ok',
        time: { hour: 0, minute }
      };
    }
  }

  if (kind === 'meridiem') {
    if (category === 'am') {
      if (hour > 12) {
        return { status: 'conflict', reason: 'am_hour_conflict' };
      }

      return {
        status: 'ok',
        time: {
          hour: hour === 12 ? 0 : hour,
          minute
        }
      };
    }

    if (category === 'pm') {
      if (hour === 0) {
        return { status: 'conflict', reason: 'pm_hour_conflict' };
      }

      return {
        status: 'ok',
        time: {
          hour: hour < 12 ? hour + 12 : hour,
          minute
        }
      };
    }
  }

  if (kind === 'period') {
    if (category === 'before_noon') {
      if (hour >= 12) {
        return {
          status: 'conflict',
          reason: 'before_noon_hour_conflict'
        };
      }

      return {
        status: 'ok',
        time: { hour, minute }
      };
    }

    if (category === 'morning') {
      if (hour > 12) {
        return { status: 'conflict', reason: 'morning_hour_conflict' };
      }

      return {
        status: 'ok',
        time: {
          hour: hour === 12 ? 0 : hour,
          minute
        }
      };
    }

    if (category === 'afternoon') {
      if (hour === 0 || hour > 23) {
        return { status: 'conflict', reason: 'afternoon_hour_conflict' };
      }

      if (hour >= 18 && hour <= 23) {
        return { status: 'conflict', reason: 'afternoon_hour_conflict' };
      }

      return {
        status: 'ok',
        time: {
          hour: hour >= 1 && hour <= 11 ? hour + 12 : hour,
          minute
        }
      };
    }

    if (category === 'evening') {
      if (hour === 0 || (hour >= 12 && hour < 18)) {
        return { status: 'conflict', reason: 'evening_hour_conflict' };
      }

      return {
        status: 'ok',
        time: {
          hour: hour >= 1 && hour <= 11 ? hour + 12 : hour,
          minute
        }
      };
    }

    if (category === 'night') {
      if (hour >= 13 && hour < 18) {
        return { status: 'conflict', reason: 'night_hour_conflict' };
      }

      let adjustedHour = hour;

      if (hour === 12) {
        adjustedHour = 0;
      } else if (hour >= 6 && hour <= 11) {
        adjustedHour = hour + 12;
      }

      return {
        status: 'ok',
        time: {
          hour: adjustedHour,
          minute
        }
      };
    }
  }

  return { status: 'conflict', reason: 'unsupported_marker' };
}

/**
 * @param {object} options
 * @param {object|null} options.clockTime
 *   Результат runClockTimePipeline() або { hour, minute }.
 * @param {Array} options.dayPeriods
 *   Нормалізовані маркери parseDayPeriods() від мовного адаптера.
 */
export function runDayPeriodPipeline({
  clockTime = null,
  dayPeriods = []
} = {}) {
  if (!Array.isArray(dayPeriods)) {
    return result('invalid-input', {
      reason: 'day_periods_must_be_array'
    });
  }

  if (!dayPeriods.every(validateMarker)) {
    return result('invalid-markers', {
      reason: 'invalid_day_period_marker'
    });
  }

  const time = readClockTime(clockTime);

  if (clockTime !== null && !time) {
    return result('invalid-clock-time', {
      reason: 'invalid_clock_time'
    });
  }

  if (dayPeriods.length > 1) {
    const hasRepeatedCategory = new Set(
      dayPeriods.map(marker => marker.category)
    ).size !== dayPeriods.length;

    return result('ambiguous', {
      reason: hasRepeatedCategory
        ? 'repeated_day_period'
        : 'multiple_day_periods',
      markers: dayPeriods
    });
  }

  if (dayPeriods.length === 0) {
    if (!time) {
      return result('no-clock-time', {
        applied: false
      });
    }

    return result('ok', {
      time,
      applied: false
    });
  }

  const marker = dayPeriods[0];

  if (!time) {
    const defaultTime = DEFAULT_PERIOD_TIMES[marker.category];

    if (!defaultTime) {
      return result('no-clock-time', {
        applied: false,
        marker
      });
    }

    return result('ok', {
      time: { ...defaultTime },
      applied: true,
      marker,
      defaulted: true
    });
  }

  const applied = applyMarker(time, marker);

  if (applied.status !== 'ok') {
    return result('conflict', {
      reason: applied.reason,
      originalTime: time,
      marker
    });
  }

  return result('ok', {
    time: applied.time,
    applied: true,
    marker
  });
}
