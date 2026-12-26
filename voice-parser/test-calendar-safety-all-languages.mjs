import assert from 'node:assert/strict';
import { getVoiceParser, runCalendarPipeline } from './index.js';

const cases = [
  ['uk', 'через три дні', '15 березна 2027', 'березня'],
  ['ru', 'через три дня', '15 мартя 2027', 'март'],
  ['de', 'in drei Tagen', '15. Märzz 2027', 'märz'],
  ['en', 'in three days', 'Marchh 15, 2027', 'march'],
  ['fr', 'dans trois jours', '15 marss 2027', 'mars'],
  ['it', 'tra tre giorni', '15 marzoo 2027', 'marzo'],
  ['pl', 'za trzy dni', '15 marcaa 2027', 'marca'],
  ['es', 'en tres días', '15 de marzoo de 2027', 'marzo']
];

let passed = 0;
let total = 0;

function check(name, condition, details) {
  total++;
  assert.ok(condition, `${name}: ${JSON.stringify(details)}`);
  passed++;
}

for (const [locale, relativePhrase, correctedPhrase, expectedMonth] of cases) {
  const parser = getVoiceParser(locale);

  // 1. An explicitly invalid date must block fallback
  // to another valid relative date expression.
  const invalidText = `31.02.2027 ${relativePhrase}`;
  const invalid = runCalendarPipeline(invalidText, parser);

  check(`${locale}: invalid date retained`,
    invalid.invalidCalendarDate?.value?.valid === false,
    invalid);

  check(`${locale}: invalid date blocks primaryDate`,
    invalid.primaryDate === null,
    invalid);

  check(`${locale}: relative expression still extracted`,
    invalid.matches.some(item =>
      item.stage === 'relativeDays'
    ),
    invalid);

  // 2. A corrected month must require confirmation
  // and must not silently become the primary date.
  const correctedText = `${correctedPhrase} ${relativePhrase}`;
  const corrected = runCalendarPipeline(correctedText, parser);

  check(`${locale}: corrected month requires confirmation`,
    corrected.requiresDateConfirmation === true,
    corrected);

  check(`${locale}: corrected month is preserved`,
    corrected.invalidCalendarDate?.value?.correctedMonth === expectedMonth,
    corrected);

  check(`${locale}: corrected date blocks primaryDate`,
    corrected.primaryDate === null,
    corrected);

  check(`${locale}: relative expression still extracted after correction`,
    corrected.matches.some(item =>
      item.stage === 'relativeDays'
    ),
    corrected);
}

console.log(`Calendar safety: ${passed}/${total} PASS`);
