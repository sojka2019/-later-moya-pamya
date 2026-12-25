import assert from 'node:assert/strict';
import { ukLanguage } from './languages/uk.js';
import { ruLanguage } from './languages/ru.js';
import { deLanguage } from './languages/de.js';
import { enLanguage } from './languages/en.js';
import { frLanguage } from './languages/fr.js';
import { itLanguage } from './languages/it.js';
import { plLanguage } from './languages/pl.js';
import { esLanguage } from './languages/es.js';
import { resolveWeekdayDate } from './shared/date-utils.js';
import { getVoiceParser } from './index.js';

const languages = [
  ['uk', ukLanguage, 'наступного понеділка', 1],
  ['ru', ruLanguage, 'следующего понедельника', 1],
  ['de', deLanguage, 'nächsten Montag', 1],
  ['en', enLanguage, 'next Monday', 1],
  ['fr', frLanguage, 'lundi prochain', 1],
  ['it', itLanguage, 'lunedì prossimo', 1],
  ['pl', plLanguage, 'następny poniedziałek', 1],
  ['es', esLanguage, 'próximo lunes', 1]
];

let passed = 0;
for (const [code, language, phrase, expectedWeekday] of languages) {
  const result = language.parseWeekday(`Запис ${phrase} о 18:00`);
  assert.ok(result, `${code}: weekday phrase recognized`);
  assert.equal(result.weekday, expectedWeekday, `${code}: weekday number`);
  assert.equal(result.mode, 'next', `${code}: next modifier`);
  assert.ok(result.index > 0, `${code}: match index retained`);
  assert.equal(result.match, phrase, `${code}: exact phrase retained`);
  const normalized = getVoiceParser(code).parseWeekday(`Запис ${phrase} о 18:00`);
  assert.equal(normalized.index, 'Запис '.length, `${code}: normalized source position`);
  assert.equal(normalized.end, normalized.index + phrase.length, `${code}: normalized end position`);
  passed += 2;
}

const base = new Date(2026, 11, 22, 18, 45, 0, 0); // Tuesday
const now = new Date(2026, 11, 22, 12, 0, 0, 0);
const nextMonday = resolveWeekdayDate({ weekday: 1, mode: 'next' }, { baseDate: base, now, hasTime: true });
assert.equal(nextMonday.getFullYear(), 2026);
assert.equal(nextMonday.getMonth(), 11);
assert.equal(nextMonday.getDate(), 28);
assert.equal(nextMonday.getHours(), 18);
assert.equal(nextMonday.getMinutes(), 45);
passed++;

const sameDayNext = resolveWeekdayDate({ weekday: 2, mode: 'next' }, { baseDate: now, now });
assert.equal(sameDayNext.getDate(), 29);
passed++;

const sameDayThis = resolveWeekdayDate({ weekday: 2, mode: 'this' }, { baseDate: now, now });
assert.equal(sameDayThis.getDate(), 22);
passed++;

const nextWeekMonday = resolveWeekdayDate({ weekday: 1, mode: 'unspecified' }, { baseDate: base, now, nextWeek: true });
assert.equal(nextWeekMonday.getDate(), 28);
passed++;

const firstFriday = resolveWeekdayDate({ weekday: 5, mode: 'ordinal', ordinal: 1 }, {
  baseDate: base,
  now: new Date(2026, 11, 22, 12, 0, 0, 0),
  hasTime: true
});
assert.equal(firstFriday.getFullYear(), 2027);
assert.equal(firstFriday.getMonth(), 0);
assert.equal(firstFriday.getDate(), 1);
assert.equal(firstFriday.getHours(), 18);
passed++;

console.log(`Weekday parsing and date resolution: ${passed}/${passed} PASS`);
