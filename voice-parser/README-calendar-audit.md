# Calendar layer audit — 2026-12-22

## Findings fixed in this audit

- Removed a duplicate `calendarDate` property in the Ukrainian adapter configuration.
- Registered `parseRelativeDays` and `parseWeekday` in the Ukrainian adapter.
- Registered `parseRelativeDays` and `parseWeekday` in the Russian adapter.
- Registered `parseRelativeDays`, `parseRelativeWeeks`, `parseRelativeMonths`, `parseRelativeYears`, `parseWeekday`, and `parseCalendarDate` for German, English, French, Italian, Polish, and Spanish adapters.
- Kept each parser stage separate so the caller can preserve the old parser's ordered passes.

## Current verification

- All JS files pass `node --check`.
- Calendar date tests: `20/20`.
- Calendar date guard tests: `6/6`.
- Adapter stage smoke tests: `40/40` (five calendar stage examples per language).

Run:

```sh
node --experimental-default-type=module test-calendar-dates.mjs
node --experimental-default-type=module test-calendar-date-guards.mjs
node --experimental-default-type=module test-calendar-adapter-all-languages.mjs
```

## Remaining integration work

- The calendar adapter is not yet called by the production `index.html` parser.
- The legacy fuzzy month-name correction and full quantity/packaging guard dictionary remain in `index.html` and must not be removed yet.
- Clock-time parsing for German, English, French, Italian, Polish, and Spanish is not implemented by these calendar modules; this audit covers calendar methods only.
- The old weekday/date calculation and relative date application still need to be compared line-by-line before replacing the legacy path.
- No Android workflow, app ID, or stable APK baseline was changed.
