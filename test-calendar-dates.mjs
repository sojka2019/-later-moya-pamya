import { getVoiceParser } from './index.js';
import { ukLanguage } from './languages/uk.js';
import { ruLanguage } from './languages/ru.js';
import { deLanguage } from './languages/de.js';
import { enLanguage } from './languages/en.js';
import { frLanguage } from './languages/fr.js';
import { itLanguage } from './languages/it.js';
import { plLanguage } from './languages/pl.js';
import { esLanguage } from './languages/es.js';

const cases = [
  [ukLanguage, '15 березня 2027', 15, 3, 2027],
  [ruLanguage, '15 марта 2027', 15, 3, 2027],
  [deLanguage, '15. März 2027', 15, 3, 2027],
  [enLanguage, 'March 15, 2027', 15, 3, 2027],
  [frLanguage, '15 mars 2027', 15, 3, 2027],
  [itLanguage, '15 marzo 2027', 15, 3, 2027],
  [plLanguage, '15 marca 2027', 15, 3, 2027],
  [esLanguage, '15 de marzo de 2027', 15, 3, 2027],
];
let passed = 0;
for (const [language, phrase, day, month, year] of cases) {
  const result = language.parseCalendarDate(phrase);
  if (result?.valid && result.day === day && result.month === month && result.year === year) passed++;
  else console.error('FAIL locale date', language.locale, phrase, result);
}
const parserCases = [
  ['uk', '2027-03-15', 15, 3, 2027],
  ['ru', '15.03.2027', 15, 3, 2027],
  ['de', '31.02.2027', 31, 2, 2027, false],
  ['en', '03/15/2027', 15, 3, 2027],
];
for (const [locale, phrase, day, month, year, expectedValid=true] of parserCases) {
  const result = getVoiceParser(locale).parseCalendarDate(phrase);
  if (result && result.value.valid === expectedValid && result.value.day === day && result.value.month === month && result.value.year === year && result.index === 0 && result.end === phrase.length) passed++;
  else console.error('FAIL adapter date', locale, phrase, result);
}
// Isolation: a module must not parse another language's month name.
const isolation = [
  [ukLanguage, '15 March 2027'], [ruLanguage, '15 March 2027'],
  [deLanguage, '15 marzo 2027'], [enLanguage, '15 marzo 2027'],
  [frLanguage, '15 marzo 2027'], [itLanguage, '15 mars 2027'],
  [plLanguage, '15 marzo 2027'], [esLanguage, '15 March 2027']
];
for (const [language, phrase] of isolation) {
  if (language.parseCalendarDate(phrase) === null) passed++;
  else console.error('FAIL isolation', language.locale, phrase, language.parseCalendarDate(phrase));
}
console.log(`PASS ${passed}/20`);
if (passed !== 20) process.exit(1);
