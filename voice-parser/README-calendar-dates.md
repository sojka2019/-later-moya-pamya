# Calendar date parser — stage

Added `parseCalendarDate(text)` to all eight language modules. The shared implementation is in `shared/calendar-date-parser.js` and reads only the selected module's `months` and `dayWords` dictionaries.

Supported formats in this stage:
- locale dictionary month names with day-first dates (for example `15 березня 2027`, `15 de marzo de 2027`);
- month-first dates (for example `March 15, 2027`);
- ISO `YYYY-MM-DD`;
- numeric day/month forms using `.` and unambiguous `/` forms;
- leap-day and real-calendar-date validation;
- automatic next-year selection for dates without an explicit year when the date has already passed;
- guards for common weight/volume units, Ukrainian `о/об` time prefixes, and German half-digital spoken-time expressions.

The result carries `match`, `index`, `end`, `valid`, `year`, `month` (1–12), `day`, and `format`. The adapter exposes it as `type: 'calendarDate'`.

Not yet ported from the legacy `index.html` block: fuzzy month-name correction (edit-distance suggestions) and the full quantity/packaging false-positive dictionary. Keep the legacy date parser active until these are ported and regression-tested. No `index.html` or Android workflow integration has been performed.

Run the isolated checks from this folder:
- `node test-calendar-dates.mjs`
- `node test-calendar-date-guards.mjs`
