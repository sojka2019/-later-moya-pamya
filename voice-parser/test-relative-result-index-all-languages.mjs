import { getVoiceParser } from './index.js';

const cases = {
  uk: { relativeDays: 'через три дні', relativeWeeks: 'через два тижні', relativeMonths: 'через два місяці', relativeYears: 'через два роки' },
  ru: { relativeDays: 'через три дня', relativeWeeks: 'через две недели', relativeMonths: 'через два месяца', relativeYears: 'через два года' },
  de: { relativeDays: 'in drei Tagen', relativeWeeks: 'in zwei Wochen', relativeMonths: 'in zwei Monaten', relativeYears: 'in zwei Jahren' },
  en: { relativeDays: 'in three days', relativeWeeks: 'in two weeks', relativeMonths: 'in two months', relativeYears: 'in two years' },
  fr: { relativeDays: 'dans trois jours', relativeWeeks: 'dans deux semaines', relativeMonths: 'dans deux mois', relativeYears: 'dans deux ans' },
  it: { relativeDays: 'tra tre giorni', relativeWeeks: 'tra due settimane', relativeMonths: 'tra due mesi', relativeYears: 'tra due anni' },
  pl: { relativeDays: 'za trzy dni', relativeWeeks: 'za dwa tygodnie', relativeMonths: 'za dwa miesiące', relativeYears: 'za dwa lata' },
  es: { relativeDays: 'en tres días', relativeWeeks: 'en dos semanas', relativeMonths: 'en dos meses', relativeYears: 'en dos años' }
};

let passed = 0;
let total = 0;
for (const [locale, stages] of Object.entries(cases)) {
  const parser = getVoiceParser(locale);
  for (const [stage, phrase] of Object.entries(stages)) {
    const text = `Recordatorio: ${phrase} y luego ${phrase}`;
    const expectedIndex = text.indexOf(phrase);
    const result = parser.runRelativeStage(stage, text);
    total++;
    const ok = result?.match === phrase && result.index === expectedIndex &&
      result.end === expectedIndex + phrase.length &&
      text.slice(result.index, result.end) === result.match &&
      Number.isInteger(result.raw?.index) && result.raw.index === expectedIndex;
    if (ok) passed++;
    else console.error('FAIL', locale, stage, { phrase, expectedIndex, result });
  }
}
console.log(`Relative result positions: ${passed}/${total}`);
if (passed !== total) process.exit(1);
