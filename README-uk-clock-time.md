# Ukrainian absolute clock time

`languages/uk.js` keeps the existing Ukrainian clock grammar methods and adds
`parseDayPeriod`, `applyDayPeriod`, and `parseAbsoluteTime` as a single-language
entry point. The hour dictionary includes Ukrainian spoken/ordinal forms through
23; no other language dictionaries are imported.

`shared/clock-time-pipeline.js` validates and normalizes the language module's
result to `{ type, match, index, end, value }`. It does not contain language
words or grammar. `index.js` exports `runClockTimePipeline` for callers.

This is currently implemented for Ukrainian only. Other language modules return
no clock result through this pipeline until their absolute-time rules are moved.
