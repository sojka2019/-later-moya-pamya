import assert from 'node:assert/strict';
import { ruLanguage } from './languages/ru.js';
import { runClockTimePipeline } from './shared/clock-time-pipeline.js';

const cases = [
  ['без десяти восемь', 7, 50],
  ['пятнадцать минут второго', 1, 15],
  ['полвосьмого', 7, 30],
  ['половина восьмого', 7, 30],
  ['в половине восьмого', 7, 30],
  ['половину восьмого', 7, 30],
  ['четверть одиннадцатого', 10, 15],
  ['три четверти восьмого', 7, 45],
  ['без четверти восьмого', 7, 45],
  ['за пять минут девятого', 8, 55],
  ['за четверть до десяти', 9, 45],
  ['за десять минут до восьми', 7, 50],
  ['за пять минут до полуночи', 23, 55],
  ['0 часов 30 минут', 0, 30],
  ['00:30', 0, 30],
  ['0:00:30', 0, 30],
  ['позвонить маме в 18:05', 18, 5],
  ['в 7:30 вечера', 19, 30],
  ['в 7 утра', 7, 0],
];
let passed = 0;
for (const [phrase, hour, minute] of cases) {
  const result = runClockTimePipeline(phrase, ruLanguage);
  assert.ok(result, `no parse: ${phrase}`);
  assert.equal(result.value.hour, hour, `hour: ${phrase}`);
  assert.equal(result.value.minute, minute, `minute: ${phrase}`);
  assert.equal(phrase.slice(result.index, result.end), result.match, `range: ${phrase}`);
  passed++;
}
assert.equal(runClockTimePipeline('0 часов 75 минут', ruLanguage), null, 'invalid zero-hour minutes');
assert.equal(runClockTimePipeline('в ноль тридцать', ruLanguage), null, 'unrecognized ambiguous phrase');
console.log(`Russian clock adapter: ${passed}/${passed} PASS (+ 2 guards)`);
