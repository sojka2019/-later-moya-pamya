# German absolute clock-time adapter

`languages/de.js` now owns German absolute clock-time parsing through `parseAbsoluteTime(text)`. It preserves the legacy German conversational forms (`nach`, `vor`, `halb`, `Viertel nach/vor`), the special `nach/vor` plus digital `:30` form, digital `HH:MM`, and German day-period handling.

`shared/clock-time-pipeline.js` remains the language-neutral validator and normalizer. `index.js` registers the German clock adapter. No parser rules were added to the Android workflow or the app's `index.html`.

Run `node test-de-clock-time-adapter.mjs` from this directory for the focused adapter checks.
