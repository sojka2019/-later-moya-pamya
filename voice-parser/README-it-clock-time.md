# Italian absolute clock-time module

`languages/it.js` now owns Italian absolute-time grammar and dictionaries through `parseAbsoluteTime(text)`.

Supported forms include digital `alle 7:30` / `7h30`, spoken hours (`alle otto`, `otto ore`), `e mezza` / `e mezzo`, `e un quarto`, colloquial `un quarto alle otto` and `dieci alle otto`, day periods, `mezzogiorno`, and `mezzanotte`.

The shared `runClockTimePipeline(text, language)` validates the returned source range and numeric time. No Italian words or grammar are stored in shared utilities.
