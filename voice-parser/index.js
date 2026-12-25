import { ukLanguage } from './languages/uk.js';
import { ruLanguage } from './languages/ru.js';
import { deLanguage } from './languages/de.js';
import { enLanguage } from './languages/en.js';
import { frLanguage } from './languages/fr.js';
import { itLanguage } from './languages/it.js';
import { plLanguage } from './languages/pl.js';
import { esLanguage } from './languages/es.js';
import { createLanguageAdapter } from './shared/normalize-result.js';

// Порядок етапів відтворює розміщення викликів у старому parseVoiceReminder().
// Етапи запускаються окремо: після кожного успішного результату головний
// парсер сам оновлює дату/час і видаляє match із тексту.

export const ukParser = createLanguageAdapter(ukLanguage, {
  relative: {
    calendarDate: [{ method: 'parseCalendarDate', type: 'calendarDate' }],
    relativeDays: [{ method: 'parseRelativeDays', type: 'relativeDays' }],
    weekdays: [{ method: 'parseWeekday', type: 'weekday' }],
    fractionalHours: [
      { method: 'parseFractionalHours', type: 'relativeTime' }
    ],
    digitalHoursAndMinutes: [
      { method: 'parseDigitalHoursAndMinutes', type: 'relativeTime' }
    ],
    hoursAndMinutes: [
      { method: 'parseHoursAndMinutes', type: 'relativeTime' }
    ],
    hourAndMinutes: [
      { method: 'parseHourAndMinutes', type: 'relativeTime' }
    ],
    fractionalWeeks: [
      { method: 'parseFractionalWeeks', type: 'relativeWeeks' }
    ],
    relativeWeeks: [
      { method: 'parseRelativeWeeks', type: 'relativeWeeks' }
    ],
    relativeMonths: [
      { method: 'parseRelativeMonths', type: 'relativeMonths' }
    ],
    relativeYears: [
      { method: 'parseRelativeYears', type: 'relativeYears' }
    ]
  },
  clock: {
    firstHalfTo: ['parseHalfTo'],
    fiveMinutesBeforeHour: ['parseFiveMinutesBeforeHour'],
    quarterTo: ['parseQuarterTo'],
    quarterBefore: ['parseQuarterBefore'],
    quarterPast: ['parseQuarterPast'],
    secondHalfTo: ['parseHalfTo'],
    quarterGenitive: ['parseQuarterGenitive'],
    halfHour: ['parseHalfHour'],
    minutesOnHour: ['parseMinutesOnHour'],
    minutesBeforeHour: ['parseMinutesBeforeHour'],
    minutesPastHour: ['parseMinutesPastHour'],
    minutesWithoutHour: ['parseMinutesWithoutHour'],
    minutesBeforeDigitalHour: ['parseMinutesBeforeDigitalHour'],
    digitalHourWithSpokenMinutes: ['parseDigitalHourWithSpokenMinutes'],
    hourWithSpokenMinutes: ['parseHourWithSpokenMinutes'],
    minutesWithHourGenitive: ['parseMinutesWithHourGenitive'],
    minutesToHour: ['parseMinutesToHour'],
    shortColonTime: ['parseShortColonTime'],
    halfDigitalTime: ['parseHalfDigitalTime'],
    ordinalTime: ['parseOrdinalTime']
  }
}, 'uk');

export const ruParser = createLanguageAdapter(ruLanguage, {
  relative: {
    calendarDate: [{ method: 'parseCalendarDate', type: 'calendarDate' }],
    weekdays: [{ method: 'parseWeekday', type: 'weekday' }],
    relativeDays: [{ method: 'parseRelativeDays', type: 'relativeDays' }],
    fractionalDays: [
      { method: 'parseFractionalDays', type: 'relativeDays' }
    ],
    hoursMinutes: [
      { method: 'parseHoursMinutes', type: 'relativeTime' }
    ],
    colonRelative: [
      { method: 'parseColonRelative', type: 'relativeTime' }
    ],
    relativeMinutes: [
      { method: 'parseRelativeMinutes', type: 'relativeTime' }
    ],
    fractionalHours: [
      { method: 'parseFractionalHours', type: 'relativeTime' }
    ],
    fractionalWeeks: [
      { method: 'parseFractionalWeeks', type: 'relativeWeeks' }
    ],
    relativeWeeks: [
      { method: 'parseRelativeWeeks', type: 'relativeWeeks' }
    ],
    relativeMonths: [
      { method: 'parseRelativeMonths', type: 'relativeMonths' }
    ],
    relativeYears: [
      { method: 'parseRelativeYears', type: 'relativeYears' }
    ]
  },
  clock: {
    beforeMidnight: ['parseBeforeMidnight'],
    quarterTo: ['parseQuarterTo'],
    midnightTime: ['parseMidnightTime'],
    zeroHourTime: ['parseZeroHourTime'],
    clockTime: ['parseClockTime'],
    beforeHour: ['parseBeforeHour'],
    minutesBefore: ['parseMinutesBefore']
  }
}, 'ru');

const deParser = createLanguageAdapter(deLanguage, {
  relative: {
    calendarDate: [{ method: 'parseCalendarDate', type: 'calendarDate' }],
    weekdays: [{ method: 'parseWeekday', type: 'weekday' }],
    relativeDays: [{ method: 'parseRelativeDays', type: 'relativeDays' }],
    relativeWeeks: [{ method: 'parseRelativeWeeks', type: 'relativeWeeks' }],
    relativeMonths: [{ method: 'parseRelativeMonths', type: 'relativeMonths' }],
    relativeYears: [{ method: 'parseRelativeYears', type: 'relativeYears' }]
  },
  clock: { absoluteTime: ['parseAbsoluteTime'] }
}, 'de');
const enParser = createLanguageAdapter(enLanguage, {
  relative: {
    calendarDate: [{ method: 'parseCalendarDate', type: 'calendarDate' }],
    weekdays: [{ method: 'parseWeekday', type: 'weekday' }],
    relativeDays: [{ method: 'parseRelativeDays', type: 'relativeDays' }],
    relativeWeeks: [{ method: 'parseRelativeWeeks', type: 'relativeWeeks' }],
    relativeMonths: [{ method: 'parseRelativeMonths', type: 'relativeMonths' }],
    relativeYears: [{ method: 'parseRelativeYears', type: 'relativeYears' }]
  },
  clock: { absoluteTime: ['parseAbsoluteTime'] }
}, 'en');
const frParser = createLanguageAdapter(frLanguage, {
  relative: {
    calendarDate: [{ method: 'parseCalendarDate', type: 'calendarDate' }],
    weekdays: [{ method: 'parseWeekday', type: 'weekday' }],
    relativeDays: [{ method: 'parseRelativeDays', type: 'relativeDays' }],
    relativeWeeks: [{ method: 'parseRelativeWeeks', type: 'relativeWeeks' }],
    relativeMonths: [{ method: 'parseRelativeMonths', type: 'relativeMonths' }],
    relativeYears: [{ method: 'parseRelativeYears', type: 'relativeYears' }]
  },
  clock: { absoluteTime: ['parseAbsoluteTime'] }
}, 'fr');
const itParser = createLanguageAdapter(itLanguage, {
  relative: {
    calendarDate: [{ method: 'parseCalendarDate', type: 'calendarDate' }],
    weekdays: [{ method: 'parseWeekday', type: 'weekday' }],
    relativeDays: [{ method: 'parseRelativeDays', type: 'relativeDays' }],
    relativeWeeks: [{ method: 'parseRelativeWeeks', type: 'relativeWeeks' }],
    relativeMonths: [{ method: 'parseRelativeMonths', type: 'relativeMonths' }],
    relativeYears: [{ method: 'parseRelativeYears', type: 'relativeYears' }]
  },
  clock: { absoluteTime: ['parseAbsoluteTime'] }
}, 'it');
const plParser = createLanguageAdapter(plLanguage, {
  relative: {
    calendarDate: [{ method: 'parseCalendarDate', type: 'calendarDate' }],
    weekdays: [{ method: 'parseWeekday', type: 'weekday' }],
    relativeDays: [{ method: 'parseRelativeDays', type: 'relativeDays' }],
    relativeWeeks: [{ method: 'parseRelativeWeeks', type: 'relativeWeeks' }],
    relativeMonths: [{ method: 'parseRelativeMonths', type: 'relativeMonths' }],
    relativeYears: [{ method: 'parseRelativeYears', type: 'relativeYears' }]
  },
  clock: { absoluteTime: ['parseAbsoluteTime'] }
}, 'pl');
const esParser = createLanguageAdapter(esLanguage, {
  relative: {
    calendarDate: [{ method: 'parseCalendarDate', type: 'calendarDate' }],
    weekdays: [{ method: 'parseWeekday', type: 'weekday' }],
    relativeDays: [{ method: 'parseRelativeDays', type: 'relativeDays' }],
    relativeWeeks: [{ method: 'parseRelativeWeeks', type: 'relativeWeeks' }],
    relativeMonths: [{ method: 'parseRelativeMonths', type: 'relativeMonths' }],
    relativeYears: [{ method: 'parseRelativeYears', type: 'relativeYears' }]
  },
  clock: { absoluteTime: ['parseAbsoluteTime'] }
}, 'es');

export const voiceParsers = Object.freeze({
  uk: ukParser,
  ru: ruParser,
  de: deParser,
  en: enParser,
  fr: frParser,
  it: itParser,
  pl: plParser,
  es: esParser
});

export function getVoiceParser(languageCode) {
  return voiceParsers[languageCode] ?? null;
}

// Єдина точка запуску календарних етапів для подальшої інтеграції з app parser.
export { runCalendarPipeline } from './shared/calendar-pipeline.js';
export { runClockTimePipeline } from './shared/clock-time-pipeline.js';
export { runDayPeriodPipeline } from './shared/day-period-pipeline.js';
