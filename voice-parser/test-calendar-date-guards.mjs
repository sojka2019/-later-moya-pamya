import { parseCalendarDateExpression } from './shared/calendar-date-parser.js';
import { ukLanguage } from './languages/uk.js';
import { deLanguage } from './languages/de.js';
const checks = [
  ['quantity mg ignored', parseCalendarDateExpression('15 mg', ukLanguage) === null],
  ['quantity kg ignored', parseCalendarDateExpression('15 kg', ukLanguage) === null],
  ['spoken time prefix ignored', parseCalendarDateExpression('о 15.03', ukLanguage) === null],
  ['German half-digital time ignored', parseCalendarDateExpression('zehn nach 7:30', deLanguage) === null],
  ['invalid date retained as invalid', parseCalendarDateExpression('31.02.2027', ukLanguage)?.valid === false],
  ['leap day valid', parseCalendarDateExpression('2028-02-29', ukLanguage)?.valid === true],
];
for (const [name, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
if (checks.some(([, ok]) => !ok)) process.exit(1);
