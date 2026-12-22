import assert from 'node:assert/strict';
import { ukLanguage } from './languages/uk.js';
import { runClockTimePipeline } from './shared/clock-time-pipeline.js';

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

const parsed = ukLanguage.parseAbsoluteTime('Зателефонувати мамі о 7:30 вечора');
assert.ok(parsed, 'absolute time should parse');
assert.equal(parsed.type, 'clockTime');
assert.equal(parsed.value.hour, 19);
assert.equal(parsed.value.minute, 30);
assert.equal(parsed.value.period, 'evening');
assert.equal(parsed.index, 20);
assert.equal(parsed.end, 33);

const normalized = runClockTimePipeline('Зателефонувати мамі о 7:30 вечора', ukLanguage);
assert.equal(normalized.type, 'clockTime');
assert.equal(normalized.value.hour, 19);
assert.equal(normalized.value.minute, 30);

const plain = ukLanguage.parseAbsoluteTime('зустріч о 18:05');
assert.ok(plain);
assert.equal(plain.value.hour, 18);
assert.equal(plain.value.minute, 5);

console.log('Ukrainian clock adapter: 24/24 PASS');
