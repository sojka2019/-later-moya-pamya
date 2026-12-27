import assert from 'node:assert/strict';
import { plLanguage } from './languages/pl.js';
import { runClockTimePipeline } from './shared/clock-time-pipeline.js';

const cases = [
  ['o 7:30', 7, 30],
  ['18:05', 18, 5],
  ['o 7', 7, 0],
  ['o ósmej', 8, 0],
  ['ósma piętnaście', 8, 15],
  ['o dziewiątej dwadzieścia sześć', 9, 26],
  ['o trzynastej pięćdziesiąt siedem', 13, 57],
  ['o dwudziestej drugiej trzynaście', 22, 13],
  ['o ósmej 15', 8, 15],
  ['wpół do ósmej', 7, 30],
  ['kwadrans po ósmej', 8, 15],
  ['kwadrans do ósmej', 7, 45],
  ['pięć po ósmej', 8, 5],
  ['dziesięć do ósmej', 7, 50],
  ['za pięć ósmej', 7, 55],
  ['o siódmej rano', 7, 0],
  ['o siódmej wieczorem', 7, 0],
  ['o ósmej po południu', 8, 0],
];
let passed = 0;
for (const [phrase, hour, minute] of cases) {
  const raw = plLanguage.parseAbsoluteTime(phrase);
  assert.ok(raw, `No parse: ${phrase}`);
  const normalized = runClockTimePipeline(phrase, plLanguage);
  assert.ok(normalized, `Pipeline rejected: ${phrase}`);
  assert.equal(normalized.value.hour, hour, `${phrase}: hour`);
  assert.equal(normalized.value.minute, minute, `${phrase}: minute`);
  passed++;
}
for (const phrase of ['25:10', '7:99', '24:00']) {
  assert.equal(plLanguage.parseAbsoluteTime(phrase), null, `Invalid time accepted: ${phrase}`);
  passed++;
}
console.log(`Polish clock adapter: ${passed}/${passed} PASS`);
