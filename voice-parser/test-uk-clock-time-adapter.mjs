import assert from 'node:assert/strict';
import { ukLanguage } from './languages/uk.js';
import { runClockTimePipeline } from './shared/clock-time-pipeline.js';
import { runDayPeriodPipeline } from './shared/day-period-pipeline.js';

const periodCases = [
  ['ранку', 'morning'], ['вранці', 'morning'], ['після обіду', 'afternoon'],
  ['вдень', 'afternoon'], ['увечері', 'evening'], ['вечора', 'evening'],
  ['вночі', 'night'], ['опівночі', 'night']
];
for (const [phrase, expected] of periodCases) {
  assert.equal(ukLanguage.parseDayPeriod(`о сьомій ${phrase}`).period, expected, phrase);
}

const hourCases = [
  ['тринадцятій', 13], ['чотирнадцяту', 14], ['п’ятнадцятій', 15],
  ['шістнадцяту', 16], ['сімнадцятій', 17], ['вісімнадцяту', 18],
  ['дев’ятнадцятій', 19], ['двадцятій', 20],
  ['двадцять першій', 21], ['двадцять другій', 22], ['двадцять третій', 23]
];
for (const [word, expected] of hourCases) assert.equal(ukLanguage.ukHours[word], expected, word);

const text = 'Зателефонувати мамі о 7:30 вечора';

const parsed = ukLanguage.parseAbsoluteTime(text);
assert.ok(parsed, 'absolute time should parse');
assert.equal(parsed.type, 'clockTime');
assert.equal(parsed.value.hour, 7);
assert.equal(parsed.value.minute, 30);
assert.equal(parsed.value.period ?? null, null);

const normalized = runClockTimePipeline(text, ukLanguage);
assert.equal(normalized.type, 'clockTime');
assert.equal(normalized.value.hour, 7);
assert.equal(normalized.value.minute, 30);

const dayPeriods = ukLanguage.parseDayPeriods(text);
assert.equal(dayPeriods.length, 1);
assert.equal(dayPeriods[0].category, 'evening');
assert.equal(dayPeriods[0].kind, 'period');

const finalTime = runDayPeriodPipeline({
  clockTime: normalized,
  dayPeriods
});

assert.equal(finalTime.status, 'ok');
assert.equal(finalTime.time.hour, 19);
assert.equal(finalTime.time.minute, 30);

const colloquial = [
  ['чверть за 7', 6, 45],
  ['четверть за 12', 11, 45],
  ['о чверть за 7', 6, 45],
  ['без чверті сім', 6, 45],
  ['без чверті 7', 6, 45],
  ['без десяти сім', 6, 50],
  ['п’ять по шостій', 6, 5]
];
for (const [phrase, expectedHour, expectedMinute] of colloquial) {
  const result = ukLanguage.parseAbsoluteTime(phrase);
  assert.ok(result, phrase);
  assert.equal(result.value.hour, expectedHour, phrase);
  assert.equal(result.value.minute, expectedMinute, phrase);
}

const plain = ukLanguage.parseAbsoluteTime('зустріч о 18:05');
assert.ok(plain);
assert.equal(plain.value.hour, 18);
assert.equal(plain.value.minute, 5);

console.log('Ukrainian clock adapter: 24/24 PASS');
