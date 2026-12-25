import test from 'node:test';
import assert from 'node:assert/strict';

import { runDayPeriodPipeline } from './day-period-pipeline.js';

function marker(category, kind = 'period', token = category) {
  return {
    match: token,
    index: 0,
    end: token.length,
    token,
    category,
    kind
  };
}

function run(hour, category, kind = 'period', minute = 0) {
  return runDayPeriodPipeline({
    clockTime: { hour, minute },
    dayPeriods: [marker(category, kind)]
  });
}

test('ранок: 7 ранку залишається 07:00', () => {
  assert.deepEqual(run(7, 'morning').time, { hour: 7, minute: 0 });
});

test('ранок: 12 ранку перетворюється на 00:00', () => {
  assert.deepEqual(run(12, 'morning').time, { hour: 0, minute: 0 });
});

test('день: 2 дня перетворюється на 14:00', () => {
  assert.deepEqual(run(2, 'afternoon').time, { hour: 14, minute: 0 });
});

test('день: 7 дня перетворюється на 19:00', () => {
  assert.deepEqual(run(7, 'afternoon').time, { hour: 19, minute: 0 });
});

test('вечір: 7 вечора перетворюється на 19:00', () => {
  assert.deepEqual(run(7, 'evening').time, { hour: 19, minute: 0 });
});

test('вечір: 12 вечора повертає конфлікт', () => {
  assert.equal(run(12, 'evening').status, 'conflict');
});

test('ніч: 3 ночі залишається 03:00', () => {
  assert.deepEqual(run(3, 'night').time, { hour: 3, minute: 0 });
});

test('ніч: 7 ночі перетворюється на 19:00', () => {
  assert.deepEqual(run(7, 'night').time, { hour: 19, minute: 0 });
});

test('ніч: 12 ночі перетворюється на 00:00', () => {
  assert.deepEqual(run(12, 'night').time, { hour: 0, minute: 0 });
});

test('точний маркер: полудень', () => {
  assert.deepEqual(run(12, 'noon', 'exact').time, { hour: 12, minute: 0 });
});

test('точний маркер: опівніч', () => {
  assert.deepEqual(run(12, 'midnight', 'exact').time, { hour: 0, minute: 0 });
});

test('AM: 12 AM перетворюється на 00:00', () => {
  assert.deepEqual(run(12, 'am', 'meridiem').time, { hour: 0, minute: 0 });
});

test('PM: 7 PM перетворюється на 19:00', () => {
  assert.deepEqual(run(7, 'pm', 'meridiem').time, { hour: 19, minute: 0 });
});

test('PM: 12 PM залишається 12:00', () => {
  assert.deepEqual(run(12, 'pm', 'meridiem').time, { hour: 12, minute: 0 });
});

test('конкретний час, несумісний з ранком, повертає конфлікт', () => {
  assert.equal(run(18, 'morning').status, 'conflict');
});

test('два різні періоди повертають неоднозначність', () => {
  const result = runDayPeriodPipeline({
    clockTime: { hour: 7, minute: 0 },
    dayPeriods: [
      marker('morning'),
      marker('evening', 'period', 'вечора')
    ]
  });

  assert.equal(result.status, 'ambiguous');
});

test('повтор одного періоду повертає неоднозначність', () => {
  const result = runDayPeriodPipeline({
    clockTime: { hour: 7, minute: 0 },
    dayPeriods: [
      marker('morning'),
      marker('morning', 'period', 'зранку')
    ]
  });

  assert.equal(result.status, 'ambiguous');
});

test('без конкретного часу період не вигадує годину', () => {
  const result = runDayPeriodPipeline({
    clockTime: null,
    dayPeriods: [marker('morning')]
  });

  assert.equal(result.status, 'no-clock-time');
  assert.equal(result.time, undefined);
});

test('без маркерів повертається початковий час', () => {
  const result = runDayPeriodPipeline({
    clockTime: { hour: 18, minute: 30 },
    dayPeriods: []
  });

  assert.deepEqual(result.time, { hour: 18, minute: 30 });
  assert.equal(result.applied, false);
});
