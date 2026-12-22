# English absolute clock-time adapter

`languages/en.js` now owns the English absolute-time vocabulary and grammar through `clockHours`, `parseDayPeriod`, `applyDayPeriod`, and `parseAbsoluteTime`.

Supported forms include numeric `H:MM`, spoken hour/minute pairs, `past` and `to` expressions (`quarter past eight`, `ten to eight`), and AM/PM or day-period markers. The module returns the common `clockTime` shape and is validated by `shared/clock-time-pipeline.js`.

The parser is registered in `index.js` as the English `absoluteTime` clock stage. This change does not edit the app's `index.html` or Android workflow.
