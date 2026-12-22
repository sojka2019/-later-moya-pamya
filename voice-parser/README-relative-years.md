# Relative years stage

Added `parseRelativeYears(text)` to all eight language modules.

- Each module uses its own locale-specific number words, year units, and next-year phrases.
- Half-year expressions are returned as `{ match, years: 0.5, months: 6 }` where a natural locale-specific half-year phrase is supported.
- `shared/normalize-result.js` now supports the `relativeYears` result type.
- `index.js` registers a `relativeYears` stage for all eight language adapters.

The existing `index.html` parser has not been changed and does not call this stage yet. Do not replace production files or build an APK until the complete parser integration and regression checks are finished.
