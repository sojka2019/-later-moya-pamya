import { ukLanguage } from './languages/uk.js';
import { ruLanguage } from './languages/ru.js';
import { frLanguage } from './languages/fr.js';
import { parseCalendarDateExpression } from './shared/calendar-date-parser.js';

const cases = [
  [ukLanguage, '15 січ. 2027', 1],
  [ruLanguage, '15 янв. 2027', 1],
  [frLanguage, '15 févr. 2027', 2],
  [frLanguage, 'févr. 15, 2027', 2],
];
let passed = 0;
for (const [language, phrase, expectedMonth] of cases) {
  const result = parseCalendarDateExpression(phrase, language, new Date('2026-12-22T12:00:00'));
  const ok = result?.valid === true && result.month === expectedMonth && result.year === 2027 && result.match === phrase;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${language.locale}: ${phrase}`, ok ? '' : result);
  if (ok) passed++;
}
console.log(`Month abbreviation punctuation: ${passed}/${cases.length}`);
if (passed !== cases.length) process.exit(1);
