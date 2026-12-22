# Relative weeks stage

This update adds `parseRelativeWeeks(text)` to all eight language modules and exposes it through `getVoiceParser(code).runRelativeStage('relativeWeeks', text)`.

The parser returns `{ match, weeks }`; the adapter wraps it as a normalized `relativeWeeks` result while retaining the raw object. The existing `parseFractionalWeeks` methods in Ukrainian and Russian remain unchanged and available as their own legacy stages.

No changes were made to `index.html`, the Android workflow, or the stable APK configuration. This stage is not yet wired into the application's live reminder flow.
