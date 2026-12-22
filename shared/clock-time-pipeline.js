/**
 * Shared clock-time entry point. Language modules own all grammar and word lists;
 * this file only validates and normalizes their result.
 */
export function runClockTimePipeline(text, language) {
  if (typeof text !== 'string' || !language || typeof language.parseAbsoluteTime !== 'function') {
    return null;
  }

  const result = language.parseAbsoluteTime(text);
  if (!result) return null;

  const index = Number.isInteger(result.index) ? result.index : text.indexOf(result.match);
  const end = Number.isInteger(result.end) ? result.end : index + String(result.match ?? '').length;
  const hour = result.value?.hour;
  const minute = result.value?.minute;

  if (
    typeof result.match !== 'string' || !result.match ||
    !Number.isInteger(index) || index < 0 ||
    !Number.isInteger(end) || end <= index || end > text.length ||
    !Number.isInteger(hour) || hour < 0 || hour > 23 ||
    !Number.isInteger(minute) || minute < 0 || minute > 59 ||
    text.slice(index, end) !== result.match
  ) return null;

  return Object.freeze({
    type: 'clockTime',
    match: result.match,
    index,
    end,
    value: Object.freeze({ hour, minute, period: result.value.period ?? null }),
    language: language.locale ?? null,
    method: result.method ?? null
  });
}
