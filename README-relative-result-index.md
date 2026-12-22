# Relative calendar result positions

All successful returns from `parseRelativeDays`, `parseRelativeWeeks`, `parseRelativeMonths`, and `parseRelativeYears` now include the source regex match's `index`.

For relative-month expressions that also include a target day, the returned match includes both the relative-month phrase and the day suffix, while `index` points to the beginning of the relative-month phrase.

This preserves the original legacy fields and allows `normalizeLegacyResult()` to produce accurate `index` and `end` offsets without falling back to `text.indexOf()` when identical phrases repeat.

Validation: `test-relative-result-index-all-languages.mjs` covers 32 language/stage combinations with repeated phrases in a sentence.
