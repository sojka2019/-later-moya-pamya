# Spanish absolute clock time

`esLanguage` now owns Spanish-only absolute clock parsing through `parseAbsoluteTime(text)`.

Supported forms include digital times (`a las 7:30`, `18h05`), spoken hours (`a las ocho`), minutes after (`ocho y cuarto`, `ocho y veinte`), half past (`ocho y media`), quarter to (`ocho menos cuarto`), and day periods (`de la mañana`, `de la tarde`, `de la noche`). `mediodía` and `medianoche` are handled explicitly.

The method returns the common `clockTime` shape with source `match`, `index`, `end`, `hour`, `minute`, `period`, and `value`. Shared validation remains in `shared/clock-time-pipeline.js`; Spanish words and grammar remain in this language module.
