import { normalizeLegacyResult, createLanguageAdapter } from './shared/normalize-result.js';

let passed = 0;
let total = 0;
function check(name, condition, details) {
  total++;
  if (condition) passed++;
  else console.error('FAIL', name, details ?? '');
}

const text = 'зателефонувати мамі, потім зателефонувати мамі';
const secondIndex = text.lastIndexOf('зателефонувати мамі');
const normalized = normalizeLegacyResult(text, {
  match: 'зателефонувати мамі',
  index: secondIndex,
  hour: 18,
  minute: 0
}, 'clockTime');
check('uses supplied second occurrence index', normalized?.index === secondIndex);
check('end follows second occurrence', normalized?.end === secondIndex + 'зателефонувати мамі'.length);
check('keeps normalized value', normalized?.value?.hour === 18 && normalized?.value?.minute === 0);

const legacy = normalizeLegacyResult('через дві години', { match: 'дві години', hours: 2 }, 'relativeTime');
check('fallback supports legacy result without index', legacy?.index === 6);

const language = {
  findSecond() {
    return { match: 'повтори', index: 12, hour: 7, minute: 30 };
  }
};
const adapter = createLanguageAdapter(language, { clock: { test: ['findSecond'] } });
const adapted = adapter.runClockStage('test', 'повтори це, повтори');
check('adapter preserves method match index', adapted?.index === 12);

console.log(`Normalize result positions: ${passed}/${total}`);
if (passed !== total) process.exit(1);
