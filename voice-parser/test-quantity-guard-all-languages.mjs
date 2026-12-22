import assert from 'node:assert/strict';
import { ukLanguage } from './languages/uk.js';
import { ruLanguage } from './languages/ru.js';
import { deLanguage } from './languages/de.js';
import { enLanguage } from './languages/en.js';
import { frLanguage } from './languages/fr.js';
import { itLanguage } from './languages/it.js';
import { plLanguage } from './languages/pl.js';
import { esLanguage } from './languages/es.js';

const languages = [ukLanguage, ruLanguage, deLanguage, enLanguage, frLanguage, itLanguage, plLanguage, esLanguage];
const cases = [
  [ukLanguage, '15 упаковок', '15 березня 2027'],
  [ruLanguage, '15 бутылок', '15 марта 2027'],
  [deLanguage, '15 Packungen', '15. März 2027'],
  [enLanguage, '15 bottles', 'March 15, 2027'],
  [frLanguage, '15 bouteilles', '15 mars 2027'],
  [itLanguage, '15 bottiglie', '15 marzo 2027'],
  [plLanguage, '15 butelek', '15 marca 2027'],
  [esLanguage, '15 botellas', '15 de marzo de 2027']
];
let passed = 0;
for (const [language, quantity, date] of cases) {
  assert.equal(language.parseCalendarDate(quantity), null, `${language.locale}: quantity should not parse as date`);
  passed++;
  assert.equal(language.parseCalendarDate(date)?.valid, true, `${language.locale}: valid date should parse`);
  passed++;
}
for (const language of languages) {
  assert.equal(language.parseCalendarDate('15.03.2027 kg'), null, `${language.locale}: numeric date followed by kg should be ignored`);
  passed++;
  const unit = language.quantityUnits[0];
  assert.equal(language.parseCalendarDate(`15.03 ${unit}`), null, `${language.locale}: numeric date followed by a locale quantity unit should be ignored`);
  passed++;
}
console.log(`Quantity/date guards: ${passed}/${passed}`);
