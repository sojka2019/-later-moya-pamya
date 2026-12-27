import assert from 'node:assert/strict';
import { frLanguage } from './languages/fr.js';
import { runClockTimePipeline } from './shared/clock-time-pipeline.js';

const cases = [
  ['Appeler maman à 14h', 14, 0],
  ['Appeler maman à 17h30', 17, 30],
  ['Rappelle-moi à 7:15', 7, 15],
  ['à 23:59', 23, 59],
  ['à huit heures', 8, 0],
  ['à huit heures quinze', 8, 15],
  ['à neuf heures vingt-six', 9, 26],
  ['à treize heures cinquante-sept', 13, 57],
  ['à vingt-deux heures treize', 22, 13],
  ['à huit heures et quart', 8, 15],
  ['à huit heures et demie', 8, 30],
  ['à huit heures moins le quart', 7, 45],
  ['à huit heures moins dix', 7, 50],
  ['à sept heures du matin', 7, 0],
  ['à sept heures du soir', 7, 0],
  ['à sept heures de l’après-midi', 7, 0],
  ['à 7h30 du soir', 7, 30]
];
for (const [text, hour, minute] of cases) {
  const parsed = frLanguage.parseAbsoluteTime(text);
  assert.ok(parsed, `no parse: ${text}`);
  assert.equal(parsed.value.hour, hour, `${text}: hour`);
  assert.equal(parsed.value.minute, minute, `${text}: minute`);
  assert.equal(text.slice(parsed.index, parsed.end), parsed.match, `${text}: source range`);
  assert.ok(runClockTimePipeline(text, frLanguage), `${text}: pipeline rejected`);
}
for (const text of ['à 7:99', 'à 25:10', 'à 24h15', 'rappeler maman demain']) {
  assert.equal(runClockTimePipeline(text, frLanguage), null, `invalid/no time accepted: ${text}`);
}
console.log(`French clock adapter: ${cases.length + 4}/${cases.length + 4} PASS`);
