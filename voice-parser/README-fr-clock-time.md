# French absolute clock-time adapter

`languages/fr.js` now owns French absolute-time dictionaries and parsing rules. The adapter recognizes numeric French `h` notation (`14h`, `17h30`), colon notation (`7:15`), spoken hour/minute forms (`huit heures quinze`), common conversational forms (`et quart`, `et demie`, `moins le quart`, `moins dix`), and French day periods.

The parser returns the shared clock-time shape and is validated by `shared/clock-time-pipeline.js`. The parser is registered in `index.js` under the French adapter's `clock.absoluteTime` stage.

Focused tests: `node test-fr-clock-time-adapter.mjs`.
