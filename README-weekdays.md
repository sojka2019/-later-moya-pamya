# Weekday parsing and date resolution

## Recognition
- `shared/weekday-parser.js` recognizes weekdays only from the selected language's dictionaries.
- It supports a modifier before or after the weekday, plus an optional language-specific preposition.
- Results retain the exact match and its source index, weekday number (Sunday = 0), modifier mode, ordinal, and preposition.
- The language dictionaries remain isolated in `languages/*.js`.

## Date resolution
`shared/date-utils.js` exports `resolveWeekdayDate(expression, options)`.

Options:
- `baseDate`: date already established by another calendar stage; defaults to now.
- `now`: reference date/time for future-date decisions; defaults to now.
- `hasTime`: whether a recognized reminder time should be used when deciding if today's weekday has already passed.
- `nextWeek`: explicit phrase such as “next week”; resolves the weekday in the following calendar week.

Behavior:
- `next` chooses the next occurrence, excluding today.
- `this` chooses the occurrence in the current/upcoming week, including today.
- `unspecified` chooses the upcoming occurrence; if it is today and the reminder time has passed, it advances by seven days.
- `ordinal` chooses the requested 1st–5th weekday in the current month, or the next month if that occurrence has passed. A missing 5th occurrence is rejected.
- The time already present on `baseDate` is preserved.

This helper is not yet wired into `index.html`; it is a tested shared building block for the later integration stage.
