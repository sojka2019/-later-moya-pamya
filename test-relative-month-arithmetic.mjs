import assert from 'node:assert/strict';
import { resolveRelativeMonthDate } from './shared/date-utils.js';

const local = (y, m, d, h = 14, min = 25) => new Date(y, m - 1, d, h, min, 0, 0);
const fmt = d => d && [d.getFullYear(), d.getMonth() + 1, d.getDate(), d.getHours(), d.getMinutes()];

assert.deepEqual(fmt(resolveRelativeMonthDate(local(2027, 1, 31), 1)), [2027, 2, 28, 14, 25]);
assert.deepEqual(fmt(resolveRelativeMonthDate(local(2028, 1, 31), 1)), [2028, 2, 29, 14, 25]);
assert.deepEqual(fmt(resolveRelativeMonthDate(local(2027, 1, 31), 2)), [2027, 3, 31, 14, 25]);
assert.deepEqual(fmt(resolveRelativeMonthDate(local(2027, 1, 31), 1, { mode: 'firstDay' })), [2027, 2, 1, 14, 25]);
assert.deepEqual(fmt(resolveRelativeMonthDate(local(2027, 1, 31), 1, { mode: 'explicitDay', day: 15 })), [2027, 2, 15, 14, 25]);
assert.equal(resolveRelativeMonthDate(local(2027, 1, 31), 1, { mode: 'explicitDay', day: 30 }), null);
assert.deepEqual(fmt(resolveRelativeMonthDate(local(2028, 1, 31), 1, { mode: 'explicitDay', day: 29 })), [2028, 2, 29, 14, 25]);
assert.throws(() => resolveRelativeMonthDate(local(2027, 1, 31), 0), RangeError);
console.log('Relative month arithmetic: 8/8');
