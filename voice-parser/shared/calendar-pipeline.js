/**
 * Ordered calendar extraction pipeline for the multilingual voice parser.
 *
 * This module deliberately extracts and classifies calendar expressions; it
 * does not mutate application state or choose a final Date on the caller's
 * behalf. The caller can apply `primaryDate` once, preserving an already
 * resolved date and time. All match positions refer to the original input.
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

function mapRange(map, start, end) {
  if (start < 0 || end <= start || start >= map.length) return null;
  return {
    index: map[start],
    end: map[Math.min(end, map.length) - 1] + 1
  };
}

function runNamedStage(parser, stageName, text) {
  if (stageName === 'calendarDate') return parser.parseCalendarDate(text);
  if (stageName === 'weekdays') return parser.parseWeekday(text);
  return parser.runRelativeStage(stageName, text);
}

/**
 * Extract calendar expressions in a stable order.
 *
 * @param {string} text Original recognized phrase.
 * @param {object} parser Adapter returned by getVoiceParser().
 * @returns {{language:string|null, originalText:string, remainingText:string,
 *   matches:Array, primaryDate:object|null, weekday:object|null,
 *   context:{nextWeek:boolean}, invalidCalendarDate:object|null}}
 */
export function runCalendarPipeline(text, parser, { clockTime = null } = {}) {
  if (typeof text !== 'string') throw new TypeError('text must be a string');
  if (!parser || typeof parser.runRelativeStage !== 'function' ||
      typeof parser.parseCalendarDate !== 'function' ||
      typeof parser.parseWeekday !== 'function') {
    throw new TypeError('parser must be a voice parser adapter');
  }

  let remainingText = text;
  let sourceMap = Array.from({ length: text.length }, (_, index) => index);
  const matches = [];
  let invalidCalendarDate = null;

  for (const stageName of CALENDAR_STAGE_ORDER) {
    if (stageName !== 'calendarDate' && !parser.relativeStageNames.includes(stageName)) continue;
    const result = runNamedStage(parser, stageName, remainingText);
    if (!result) continue;

    const mapped = mapRange(sourceMap, result.index, result.end);
    if (!mapped || remainingText.slice(result.index, result.end) !== result.match) continue;

    const entry = {
      ...result,
      index: mapped.index,
      end: mapped.end,
      stage: stageName,
      role: stageName === 'calendarDate' ? 'absolute' : 'relative'
    };
    matches.push(entry);

    if (stageName === 'calendarDate' && result.value?.valid === false) {
      invalidCalendarDate = entry;
    }

    const removed = removeRange(remainingText, sourceMap, result.index, result.end);
    remainingText = removed.text;
    sourceMap = removed.map;
  }

  // A weekday is parsed after relative-week text has been consumed. Thus
  // “next week on Monday” becomes a weekday plus a nextWeek context, rather
  // than two independent date shifts.
  let weekday = null;
  const weekdayResult = parser.parseWeekday(remainingText);
  if (weekdayResult) {
    const mapped = mapRange(sourceMap, weekdayResult.index, weekdayResult.end);
    if (mapped && remainingText.slice(weekdayResult.index, weekdayResult.end) === weekdayResult.match) {
      weekday = {
        ...weekdayResult,
        index: mapped.index,
        end: mapped.end,
        stage: 'weekdays',
        role: 'weekday'
      };
      matches.push(weekday);
      const removed = removeRange(remainingText, sourceMap, weekdayResult.index, weekdayResult.end);
      remainingText = removed.text;
      sourceMap = removed.map;
    }
  }

  // Clock parsing remains owned by the existing time parser. The pipeline
  // accepts its normalized result and maps it back to the original phrase,
  // so calendar extraction cannot discard or shift an already parsed time.
  let normalizedClockTime = null;
  if (clockTime !== null) {
    if (clockTime.type !== 'clockTime' || typeof clockTime.match !== 'string' ||
        !Number.isInteger(clockTime.index) || !Number.isInteger(clockTime.end) ||
        clockTime.end - clockTime.index !== clockTime.match.length ||
        !Number.isInteger(clockTime.value?.hour) || clockTime.value.hour < 0 || clockTime.value.hour > 23 ||
        !Number.isInteger(clockTime.value?.minute) || clockTime.value.minute < 0 || clockTime.value.minute > 59 ||
        text.slice(clockTime.index, clockTime.end) !== clockTime.match) {
      throw new TypeError('clockTime must be a normalized clockTime result with a valid original-text range');
    }

    const currentIndex = sourceMap.indexOf(clockTime.index);
    if (currentIndex >= 0 && remainingText.slice(currentIndex, currentIndex + clockTime.match.length) === clockTime.match) {
      normalizedClockTime = {
        ...clockTime,
        index: clockTime.index,
        end: clockTime.end,
        stage: 'clockTime',
        role: 'time'
      };
      const removed = removeRange(remainingText, sourceMap, currentIndex, currentIndex + clockTime.match.length);
      remainingText = removed.text;
      sourceMap = removed.map;
      matches.push(normalizedClockTime);
    }
  }

  const relativeWeek = matches.find(item =>
    item.stage === 'relativeWeeks' || item.stage === 'fractionalWeeks'
  );
  const nextWeek = Boolean(relativeWeek);

  // A weekday is the concrete target when “next week” is present. The week
  // quantity is retained as context and must not be applied a second time.
  const primaryDate = invalidCalendarDate
    ? null
    : matches.find(item => item.stage === 'calendarDate') ||
      (weekday && nextWeek ? { ...weekday, context: { nextWeek: true } } : null) ||
      matches.find(item => item.stage === 'relativeDays') ||
      matches.find(item => item.stage === 'fractionalDays') ||
      matches.find(item => item.stage === 'relativeWeeks') ||
      matches.find(item => item.stage === 'fractionalWeeks') ||
      matches.find(item => item.stage === 'relativeMonths') ||
      matches.find(item => item.stage === 'relativeYears') ||
      (weekday ? { ...weekday, context: { nextWeek: false } } : null);

  matches.sort((a, b) => a.index - b.index);

  return {
    language: parser.languageCode || null,
    originalText: text,
    remainingText,
    matches,
    primaryDate,
    weekday,
    clockTime: normalizedClockTime,
    context: { nextWeek },
    invalidCalendarDate
  };
}

export { CALENDAR_STAGE_ORDER };
