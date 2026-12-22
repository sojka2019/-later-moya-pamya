import { getVoiceParser } from './index.js';

const cases = {
  uk: {
    relativeDays: 'через три дні',
    relativeWeeks: 'через два тижні',
    relativeMonths: 'через два місяці',
    relativeYears: 'через два роки',
    weekdays: 'наступного понеділка'
  },
  ru: {
    relativeDays: 'через три дня',
    relativeWeeks: 'через две недели',
    relativeMonths: 'через два месяца',
    relativeYears: 'через два года',
    weekdays: 'в следующую пятницу'
  },
  de: {
    relativeDays: 'in drei Tagen',
    relativeWeeks: 'in zwei Wochen',
    relativeMonths: 'in zwei Monaten',
    relativeYears: 'in zwei Jahren',
    weekdays: 'nächsten Montag'
  },
  en: {
    relativeDays: 'in three days',
    relativeWeeks: 'in two weeks',
    relativeMonths: 'in two months',
    relativeYears: 'in two years',
    weekdays: 'next Monday'
  },
  fr: {
    relativeDays: 'dans trois jours',
    relativeWeeks: 'dans deux semaines',
    relativeMonths: 'dans deux mois',
    relativeYears: 'dans deux ans',
    weekdays: 'jeudi prochain'
  },
  it: {
    relativeDays: 'tra tre giorni',
    relativeWeeks: 'tra due settimane',
    relativeMonths: 'tra due mesi',
    relativeYears: 'tra due anni',
    weekdays: 'giovedì prossimo'
  },
  pl: {
    relativeDays: 'za trzy dni',
    relativeWeeks: 'za dwa tygodnie',
    relativeMonths: 'za dwa miesiące',
    relativeYears: 'za dwa lata',
    weekdays: 'w przyszły wtorek'
  },
  es: {
    relativeDays: 'en tres días',
    relativeWeeks: 'en dos semanas',
    relativeMonths: 'en dos meses',
    relativeYears: 'en dos años',
    weekdays: 'el próximo miércoles'
  }
};

let passed = 0;
let total = 0;
for (const [locale, stages] of Object.entries(cases)) {
  const parser = getVoiceParser(locale);
  for (const [stage, phrase] of Object.entries(stages)) {
    total++;
    const result = parser.runRelativeStage(stage, phrase);
    const ok = result?.match === phrase && result.index === 0 && result.end === phrase.length;
    if (ok) passed++;
    else console.error('FAIL', locale, stage, phrase, result);
  }
}
console.log(`Calendar adapter stages: ${passed}/${total}`);
if (passed !== total) process.exit(1);
