import assert from 'node:assert/strict';
import { deLanguage } from './languages/de.js';
import { runClockTimePipeline } from './shared/clock-time-pipeline.js';

const cases = [
  ['drei nach acht', 8, 3],
  ['fünf vor acht', 7, 55],
  ['halb neun', 8, 30],
  ['viertel nach acht', 8, 15],
  ['viertel vor acht', 7, 45],
  ['um 7:30', 7, 30],
  ['um 18:05 Uhr', 18, 5],
  ['um 9 Uhr 26', 9, 26],
  ['um neun Uhr sechsundzwanzig', 9, 26],
  ['um dreizehn Uhr siebenundfünfzig', 13, 57],
  ['fünf nach 7:30', 7, 35],
  ['fünf vor 7:30', 7, 25],
  ['um 7 morgens', 7, 0],
  ['um 7 abends', 7, 0],
  ['um 7 nachmittags', 7, 0],
  ['um 7 nachts', 7, 0],
  ['um 12 nachts', 12, 0],
  ['Erinnere mich um halb neun abends', 8, 30],
];
let passed = 0;
for (const [phrase, hour, minute] of cases) {
  const result = runClockTimePipeline(phrase, deLanguage);
  assert.ok(result, `no parse: ${phrase}`);
  assert.equal(result.value.hour, hour, `hour: ${phrase}`);
  assert.equal(result.value.minute, minute, `minute: ${phrase}`);
  assert.equal(phrase.slice(result.index, result.end), result.match, `range: ${phrase}`);
  passed++;
}
assert.equal(runClockTimePipeline('um 25:70', deLanguage), null, 'invalid digital time');
assert.equal(runClockTimePipeline('morgens', deLanguage), null, 'period without clock time');
console.log(`German clock adapter: ${passed}/${passed} PASS (+ 2 guards)`);
