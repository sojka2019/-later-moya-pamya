# Relative month arithmetic and language isolation

- `shared/date-utils.js` exports `resolveRelativeMonthDate()`.
- `mode: 'firstDay'` resolves “next month” to day 1.
- `mode: 'preserveDay'` adds calendar months and clamps to the target month's last day (e.g. Jan 31 -> Feb 28/29).
- `mode: 'explicitDay'` sets the requested day only when it exists in the target month; otherwise it returns `null` rather than rolling into another month.
- The original local time is preserved.
- All eight `languages/*.js` modules now use only their own language's number words in `parseRelativeMonths()`; numeric digits remain supported.
- Relative-month results carry `mode`, and `shared/normalize-result.js` preserves it in `value.mode`.

Tests:
- `test-relative-month-arithmetic.mjs`
- `test-relative-month-isolation-all-languages.mjs`
