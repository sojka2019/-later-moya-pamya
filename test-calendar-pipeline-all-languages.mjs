import assert from 'node:assert/strict';
import { getVoiceParser } from './index.js';
import { runCalendarPipeline } from './shared/calendar-pipeline.js';
import { applyClockTimeToDate } from './shared/date-utils.js';

const nextWeekCases = {
  uk: 'наступного тижня в понеділок',
  ru: 'на следующей неделе в понедельник',
  de: 'nächste Woche Montag',
  en: 'next week Monday',
  fr: 'lundi de la semaine prochaine',
  it: 'la settimana prossima lunedì',
  pl: 'w przyszłym tygodniu w poniedziałek',
  es: 'el próximo lunes de la próxima semana'
};

let passed = 0;
let total = 0;
for (const [language, phrase] of Object.entries(nextWeekCases)) {
  const result = runCalendarPipeline(phrase, getVoiceParser(language));
  total++;
  assert.ok(result.matches.some(item => item.stage === 'relativeWeeks'), `${language}: relative week extracted`);
  passed++;
  total++;
  assert.ok(result.weekday, `${language}: weekday extracted`);
  passed++;
  total++;
  assert.equal(result.context.nextWeek, true, `${language}: next-week context retained`);
  passed++;
  total++;
  assert.equal(result.primaryDate?.stage, 'weekdays', `${language}: weekday is the concrete date target`);
  passed++;
  total++;
  assert.ok(!result.remainingText.match(/(?:Monday|Montag|понеділок|понедельник|lundi|lunedì|poniedziałek|lunes)/iu), `${language}: weekday token removed from remaining text`);
  passed++;
  total++;
  assert.ok(result.matches.every(item => phrase.slice(item.index, item.end) === item.match), `${language}: original positions preserved`);
  passed++;
}

// Relative week must not be applied as an independent date shift when a
// concrete weekday is present: it is retained only as context.
const en = runCalendarPipeline('next week Monday', getVoiceParser('en'));
assert.equal(en.matches.filter(item => item.stage === 'relativeWeeks').length, 1);
assert.equal(en.primaryDate.stage, 'weekdays');
assert.equal(en.primaryDate.context.nextWeek, true);
total += 3; passed += 3;

// A repeated word verifies that source positions are mapped after earlier
// matches have been removed from the working string.
const uk = runCalendarPipeline('нагадати наступного тижня в понеділок', getVoiceParser('uk'));
assert.equal(uk.weekday.index, 'нагадати наступного тижня '.length);
total++; passed++;


// An explicit date remains primary even if another weekday expression follows.
const explicit = runCalendarPipeline('March 15, 2027 next week Monday', getVoiceParser('en'));
assert.equal(explicit.primaryDate?.stage, 'calendarDate');
assert.equal(explicit.primaryDate?.value?.day, 15);
assert.equal(explicit.weekday?.value?.weekday, 1);
total += 3; passed += 3;

console.log(`Calendar pipeline orchestration: ${passed}/${total} PASS`);
if (passed !== total) process.exit(1);


// A clock expression parsed independently must survive calendar extraction,
// retain its original position, and remain available to combine with the date.
const timedPhrase = 'нагадати наступного понеділка о 18:00';
const clockStart = timedPhrase.indexOf('18:00');
const parsedClock = {
  type: 'clockTime', match: '18:00', index: clockStart, end: clockStart + 5,
  value: { hour: 18, minute: 0 }
};
const timed = runCalendarPipeline(timedPhrase, getVoiceParser('uk'), { clockTime: parsedClock });
assert.deepEqual(timed.clockTime?.value, { hour: 18, minute: 0 });
assert.equal(timed.clockTime?.index, clockStart);
assert.equal(timed.matches.filter(item => item.role === 'time').length, 1);
assert.ok(!timed.remainingText.includes('18:00'));
assert.equal(timed.primaryDate?.stage, 'weekdays');
total += 5; passed += 5;

// A clock result overlapping a removed calendar expression is not applied.
const overlappingClock = {
  type: 'clockTime', match: 'наступного понеділка', index: 9, end: 29,
  value: { hour: 18, minute: 0 }
};
const overlap = runCalendarPipeline('нагадати наступного понеділка', getVoiceParser('uk'), { clockTime: overlappingClock });
assert.equal(overlap.clockTime, null);
total++; passed++;

// Invalid normalized clock data is rejected instead of silently corrupting the date.
assert.throws(() => runCalendarPipeline('Monday at 18:00', getVoiceParser('en'), {
  clockTime: { type: 'clockTime', match: '18:00', index: 11, end: 16, value: { hour: 25, minute: 0 } }
}), TypeError);
total++; passed++;

console.log(`Calendar + recognized clock preservation: ${passed}/${total} PASS`);
if (passed !== total) process.exit(1);

const combined = applyClockTimeToDate(new Date(2027, 0, 4, 0, 0), timed.clockTime);
assert.equal(combined.getFullYear(), 2027);
assert.equal(combined.getMonth(), 0);
assert.equal(combined.getDate(), 4);
assert.equal(combined.getHours(), 18);
assert.equal(combined.getMinutes(), 0);
total += 5; passed += 5;
