import assert from 'node:assert/strict';
import { getVoiceParser } from './index.js';

const own = {
  uk: 'через два місяці', ru: 'через два месяца', de: 'in zwei Monaten',
  en: 'in two months', fr: 'dans deux mois', it: 'tra due mesi',
  pl: 'za dwa miesiące', es: 'en dos meses'
};
const foreign = {
  uk: 'через two місяці', ru: 'через two месяца', de: 'in dos Monaten',
  en: 'in deux months', fr: 'dans zwei mois', it: 'tra two mesi',
  pl: 'za two miesiące', es: 'en due meses'
};
let passed = 0;
for (const [lang, phrase] of Object.entries(own)) {
  const result = getVoiceParser(lang).runRelativeStage('relativeMonths', phrase);
  assert.equal(result?.value?.months, 2, `${lang} must parse its own language`);
  assert.equal(result?.value?.mode, 'preserveDay');
  passed++;
}
for (const [lang, phrase] of Object.entries(foreign)) {
  const result = getVoiceParser(lang).runRelativeStage('relativeMonths', phrase);
  assert.equal(result, null, `${lang} must reject foreign number words`);
  passed++;
}
console.log(`Relative month language isolation: ${passed}/16`);
