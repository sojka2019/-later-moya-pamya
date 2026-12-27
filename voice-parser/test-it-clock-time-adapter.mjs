import assert from 'node:assert/strict';
import { itLanguage } from './languages/it.js';
import { runClockTimePipeline } from './shared/clock-time-pipeline.js';

const cases = [
  ['alle 7:30', 7, 30], ['alle 18:05', 18, 5], ['alle 7h30', 7, 30],
  ['otto ore', 8, 0], ['alle otto', 8, 0], ['otto e mezza', 8, 30],
  ['otto e mezzo', 8, 30], ['otto e un quarto', 8, 15],
  ['alle nove e ventisei', 9, 26],
  ['alle tredici e cinquantasette', 13, 57],
  ['alle ventidue e tredici', 22, 13],
  ['alle 9 e 26', 9, 26],
  ['alle sette di mattina', 7, 0], ['alle sette di sera', 7, 0],
  ['alle sette di pomeriggio', 7, 0], ['alle sette di notte', 7, 0],
  ['un quarto alle otto', 7, 45], ['dieci alle otto', 7, 50]
];
for (const [phrase, hour, minute] of cases) {
  const parsed = itLanguage.parseAbsoluteTime(phrase);
  assert.ok(parsed, `No parse: ${phrase}`);
  assert.equal(parsed.value.hour, hour, phrase);
  assert.equal(parsed.value.minute, minute, phrase);
  const normalized = runClockTimePipeline(phrase, itLanguage);
  assert.ok(normalized, `Pipeline rejected: ${phrase}`);
}
for (const phrase of ['alle 7:99', 'alle 25:10', 'alle 7h75']) {
  assert.equal(itLanguage.parseAbsoluteTime(phrase), null, `Invalid accepted: ${phrase}`);
}
console.log(`Italian clock adapter: ${cases.length + 3}/${cases.length + 3} PASS`);
