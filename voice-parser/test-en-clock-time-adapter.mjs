import assert from 'node:assert/strict';
import { enLanguage } from './languages/en.js';
import { runClockTimePipeline } from './shared/clock-time-pipeline.js';

const cases = [
  ['Call mom at 7:30', 7, 30],
  ['remind me at 18:05', 18, 5],
  ['at 7 pm', 7, 0],
  ['at 12 am', 12, 0],
  ['at 12 pm', 12, 0],
  ['seven fifteen', 7, 15],
  ['nine twenty six', 9, 26],
  ['thirteen fifty seven', 13, 57],
  ['twenty two thirteen', 22, 13],
  ['eight thirty', 8, 30],
  ['five past eight', 8, 5],
  ['quarter past eight', 8, 15],
  ['a quarter past eight', 8, 15],
  ['half past eight', 8, 30],
  ['ten to eight', 7, 50],
  ['twenty-five to nine', 8, 35],
  ['at seven in the evening', 7, 0],
  ['at seven in the morning', 7, 0],
  ['at 7:30 in the evening', 7, 30],
];
for (const [text, hour, minute] of cases) {
  const parsed = enLanguage.parseAbsoluteTime(text);
  assert.ok(parsed, `no parse: ${text}`);
  assert.equal(parsed.value.hour, hour, `${text}: hour`);
  assert.equal(parsed.value.minute, minute, `${text}: minute`);
  assert.equal(text.slice(parsed.index, parsed.end), parsed.match, `${text}: source range`);
  const normalized = runClockTimePipeline(text, enLanguage);
  assert.ok(normalized, `${text}: pipeline rejected`);
}
for (const text of ['at 7:99', 'at 25:10', 'call mom tomorrow']) {
  assert.equal(runClockTimePipeline(text, enLanguage), null, `invalid/no time accepted: ${text}`);
}
console.log(`English clock adapter: ${cases.length + 3}/${cases.length + 3} PASS`);
