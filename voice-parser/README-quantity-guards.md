# Quantity and month-correction guards

- Quantity/packaging words are stored per language in `languages/*.js` as `quantityUnits`.
- The language lists were compared with the legacy shared `quantityUnits` set in `index.html`; the current eight lists already contain the legacy language-specific entries, so no unit entries needed to be added in this pass.
- Short unit suffixes (`mg`, `g`, `mcg`, `kg`, `ml`) remain protected by `shared/quantity-guard.js`.
- Month typo correction preserves the legacy maximum edit distance of 2, but still requires a unique destination month and skips known foreign-language month tokens, quantity words, time/day-period words, and valid local month names.
- Regression coverage: `test-quantity-guard-all-languages.mjs` and `test-month-correction-all-languages.mjs`.
