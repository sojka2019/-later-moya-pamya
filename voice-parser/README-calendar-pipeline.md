# Calendar pipeline

`shared/calendar-pipeline.js` coordinates calendar extraction without changing
language-specific parsing rules or mutating application state.

## Usage

```js
import { getVoiceParser, runCalendarPipeline } from './index.js';

const parser = getVoiceParser('en');
const result = runCalendarPipeline('next week Monday at 18:00', parser);
```

The result contains:

- `matches`: recognized calendar expressions with positions in the original input;
- `remainingText`: input with recognized calendar spans removed (connector words may remain);
- `primaryDate`: the single date expression the caller should resolve first;
- `weekday`: separately recognized weekday expression;
- `context.nextWeek`: true when a relative-week expression accompanied a weekday;
- `invalidCalendarDate`: an explicit invalid date, which blocks fallback date selection.

## Ordering and safeguards

1. Explicit calendar date.
2. Relative days.
3. Relative weeks (including fractional-week methods).
4. Relative months.
5. Relative years.
6. Weekday expression, after relative-week text has been removed.

Each successful span is removed from the working text before the next stage.
A source-index map preserves positions against the original input. When a
weekday accompanies a relative-week expression, the weekday is the concrete
target and the week expression is context only; callers must not apply both as
independent date offsets. An explicit calendar date remains primary and is not
overwritten by a later weekday match.

The pipeline only extracts and classifies. The application remains responsible
for resolving the selected expression to a Date and for merging an independently
recognized clock time. This keeps the module safe to test before integration.


## Interaction with the existing clock parser

`runCalendarPipeline(text, parser, { clockTime })` optionally accepts an already
normalized `clockTime` result from the existing clock parser. It validates the
original-text range, preserves the hour/minute and source position, and removes
the time phrase from `remainingText` without trying to parse clock syntax itself.
This keeps calendar and clock parsing separate until the clock rules for all
languages have been migrated.

`applyClockTimeToDate(calendarDate, clockTime)` in `shared/date-utils.js`
combines a resolved calendar date with the independently parsed hour/minute,
without changing the calendar day.
