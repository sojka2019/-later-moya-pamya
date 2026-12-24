/**
 * Ordered calendar extraction pipeline for the multilingual voice parser.
 *
 * This module extracts and classifies calendar expressions without mutating
 * application state or choosing a final Date on the caller's behalf.
 * All match positions refer to the original input.
 */

const CALENDAR_STAGE_ORDER = Object.freeze([
  'calendarDate',
  'relativeDays',
  'fractionalDays',
  'relativeWeeks',
  'fractionalWeeks',
  'relativeMonths',
  'relativeYears'
]);

function removeRange(text, map, start, end) {
  return {
    text: text.slice(0, start) + text.slice(end),
    map: map.slice(0, start).concat(map.slice(end))
  };
}

/**
 * Maps a range in the current text to the original text.
 * Rejects ranges that cross removed text or contain invalid positions.
 */
function mapRange(map, start, end) {
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end <= start ||
    end > map.length
  ) {
    return null;
  }

  const index = map[start];

  for (let i = start + 1; i < end; i++) {
    if (map[i] !== map[i - 1] + 1) return null;
  }

  return {
    index,
    end: map[end - 1] + 1
  };
}

function runNamedStage(parser, stageName, text) {
  if (stageName === 'calendarDate') {
    return parser.parseCalendarDate(text);
  }

  if (stageName === 'weekdays') {
    return parser.parseWeekday(text);
  }

  return parser.runRelativeStage(stageName, text);
}

function isValidStageResult(result, text) {
  return Boolean(
    result &&
    typeof result.match === 'string' &&
    result.match.length > 0 &&
    Number.isInteger(result.index) &&
    Number.isInteger(result.end) &&
    result.index >= 0 &&
    result.end <= text.length &&
    result.end > result.index &&
    text.slice(result.index, result.end) === result.match
  );
}

/**
 * Extract calendar expressions in a stable order.
 *
 * @param {string} text Original recognized phrase.
 * @param {object} parser Adapter returned by getVoiceParser().
 * @returns {object}
 */
export function runCalendarPipeline(text, parser, { clockTime = null } = {}) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }

  if (
    !parser ||
    typeof parser.runRelativeStage !== 'function' ||
    typeof parser.parseCalendarDate !== 'function' ||
    typeof parser.parseWeekday !== 'function' ||
    !Array.isArray(parser.relativeStageNames)
  ) {
    throw new TypeError('parser must be a voice parser adapter');
  }

  let remainingText = text;
  let sourceMap = Array.from(
    { length: text.length },
    (_, index) => index
  );

  const matches = [];
  let invalidCalendarDate = null;

  for (const stageName of CALENDAR_STAGE_ORDER) {
    if (
      stageName !== 'calendarDate' &&
      !parser.relativeStageNames.includes(stageName)
    ) {
      continue;
    }

    const result = runNamedStage(parser, stageName, remainingText);

    if (!isValidStageResult(result, remainingText)) {
      continue;
    }

    const mapped = mapRange(
      sourceMap,
      result.index,
      result.end
    );

    if (!mapped) continue;

    const entry = {
      ...result,
      index: mapped.index,
      end: mapped.end,
      stage: stageName,
      role: stageName === 'calendarDate' ? 'absolute' : 'relative'
    };

    matches.push(entry);

    if (
      stageName === 'calendarDate' &&
      (result.value?.valid === false ||
        result.value?.invalidExplicitDate === true ||
        result.value?.requiresConfirmation === true)
    ) {
      invalidCalendarDate = entry;
    }

    const removed = removeRange(
      remainingText,
      sourceMap,
      result.index,
      result.end
    );

    remainingText = removed.text;
    sourceMap = removed.map;
  }

  // Parse weekday after relative-week expressions have been extracted.
  let weekday = null;

  const weekdayResult = parser.parseWeekday(remainingText);

  if (isValidStageResult(weekdayResult, remainingText)) {
    const mapped = mapRange(
      sourceMap,
      weekdayResult.index,
      weekdayResult.end
    );

    if (mapped) {
      weekday = {
        ...weekdayResult,
        index: mapped.index,
        end: mapped.end,
        stage: 'weekdays',
        role: 'weekday'
      };

      matches.push(weekday);

      const removed = removeRange(
        remainingText,
        sourceMap,
        weekdayResult.index,
        weekdayResult.end
      );

      remainingText = removed.text;
      sourceMap = removed.map;
    }
  }

  // Clock parsing remains owned by the existing time parser.
  let normalizedClockTime = null;

  if (clockTime !== null) {
    if (
      clockTime.type !== 'clockTime' ||
      typeof clockTime.match !== 'string' ||
      clockTime.match.length === 0 ||
      !Number.isInteger(clockTime.index) ||
      !Number.isInteger(clockTime.end) ||
      clockTime.index < 0 ||
      clockTime.end > text.length ||
      clockTime.end - clockTime.index !== clockTime.match.length ||
      !Number.isInteger(clockTime.value?.hour) ||
      clockTime.value.hour < 0 ||
      clockTime.value.hour > 23 ||
      !Number.isInteger(clockTime.value?.minute) ||
      clockTime.value.minute < 0 ||
      clockTime.value.minute > 59 ||
      text.slice(clockTime.index, clockTime.end) !== clockTime.match
    ) {
      throw new TypeError(
        'clockTime must be a normalized clockTime result with a valid original-text range'
      );
    }

    const currentIndex = sourceMap.indexOf(clockTime.index);

    if (currentIndex >= 0) {
      const currentEnd = currentIndex + clockTime.match.length;

      const mapped = mapRange(
        sourceMap,
        currentIndex,
        currentEnd
      );

      if (
        mapped &&
        mapped.index === clockTime.index &&
        mapped.end === clockTime.end &&
        remainingText.slice(currentIndex, currentEnd) === clockTime.match
      ) {
        normalizedClockTime = {
          ...clockTime,
          stage: 'clockTime',
          role: 'time'
        };

        const removed = removeRange(
          remainingText,
          sourceMap,
          currentIndex,
          currentEnd
        );

        remainingText = removed.text;
        sourceMap = removed.map;
        matches.push(normalizedClockTime);
      }
    }
  }

  // Preserve the actual relative-week quantity.
  const relativeWeek = matches.find(item =>
    item.stage === 'relativeWeeks' ||
    item.stage === 'fractionalWeeks'
  );

  const relativeWeeks = Number.isFinite(relativeWeek?.value?.weeks)
    ? relativeWeek.value.weeks
    : null;

  const nextWeek = relativeWeeks === 1;

  // When a weekday and relative-week expression coexist,
  // the weekday is the concrete target. Keep the week offset
  // as context so it is not lost or applied twice.
  const weekdayWithContext = weekday && relativeWeek
    ? {
        ...weekday,
        context: {
          nextWeek,
          relativeWeeks
        }
      }
    : weekday
      ? {
          ...weekday,
          context: {
            nextWeek: false,
            relativeWeeks: null
          }
        }
      : null;

  const primaryDate = invalidCalendarDate
    ? null
    : matches.find(item => item.stage === 'calendarDate') ||
      (weekdayWithContext && relativeWeek
        ? weekdayWithContext
        : null) ||
      matches.find(item => item.stage === 'relativeDays') ||
      matches.find(item => item.stage === 'fractionalDays') ||
      (relativeWeek && !weekday
        ? relativeWeek
        : null) ||
      matches.find(item => item.stage === 'relativeMonths') ||
      matches.find(item => item.stage === 'relativeYears') ||
      weekdayWithContext;

  matches.sort((a, b) => a.index - b.index);

  return {
    language: parser.languageCode || null,
    originalText: text,
    remainingText,
    matches,
    primaryDate,
    weekday,
    clockTime: normalizedClockTime,
    context: {
      nextWeek,
      relativeWeeks
    },
    invalidCalendarDate,
    dateError: invalidCalendarDate?.value?.dateError || null,
    requiresDateConfirmation: Boolean(
      invalidCalendarDate?.value?.requiresConfirmation
    )
  };
}

export { CALENDAR_STAGE_ORDER };
