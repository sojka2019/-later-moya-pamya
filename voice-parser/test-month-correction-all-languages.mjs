import assert from 'node:assert/strict';
import { ukLanguage } from './languages/uk.js';
import { ruLanguage } from './languages/ru.js';
import { deLanguage } from './languages/de.js';
import { enLanguage } from './languages/en.js';
import { frLanguage } from './languages/fr.js';
import { itLanguage } from './languages/it.js';
import { plLanguage } from './languages/pl.js';
import { esLanguage } from './languages/es.js';
import { correctMonthToken } from './shared/quantity-guard.js';

const examples = [
  [ukLanguage, '15 березна 2027', 'березня'],
  [ruLanguage, '15 мартя 2027', 'март'],
  [deLanguage, '15. Märzz 2027', 'märz'],
  [enLanguage, 'Marchh 15, 2027', 'march'],
  [frLanguage, '15 marss 2027', 'mars'],
  [itLanguage, '15 marzoo 2027', 'marzo'],
  [plLanguage, '15 marcaa 2027', 'marca'],
  [esLanguage, '15 de marzoo de 2027', 'marzo']
];
let passed = 0;
for (const [language, phrase, expected] of examples) {
  const result = language.parseCalendarDate(phrase);
  assert.equal(result?.valid, true, `${language.locale}: typo date should parse`);
  assert.equal(result?.correctedMonth, expected, `${language.locale}: corrected month mismatch`);
  passed++;
}
// A valid month name from another locale must not be fuzzy-corrected.
assert.equal(deLanguage.parseCalendarDate('15 marzo 2027'), null);
assert.equal(enLanguage.parseCalendarDate('15 marzo 2027'), null);
passed += 2;
// The legacy parser allowed up to two ASR character errors when the best
// candidate uniquely identifies one month. Keep that behavior in every locale.
for (const language of [ukLanguage, ruLanguage, deLanguage, enLanguage, frLanguage, itLanguage, plLanguage, esLanguage]) {
  const month = Object.keys(language.months).filter(name => name.length >= 5)
    .sort((a, b) => b.length - a.length)[0];
  const typo = `${month}xy`;
  const corrected = correctMonthToken(typo, language);
  assert.equal(corrected, month, `${language.locale}: two-character ASR typo should be corrected`);
  passed++;
}

console.log(`Month correction and isolation: ${passed}/${passed}`);
