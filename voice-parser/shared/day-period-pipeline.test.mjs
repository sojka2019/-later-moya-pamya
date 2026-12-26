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

test('до полудня: 9:30 залишається 09:30', () => {
  assert.deepEqual(
    run(9, 'before_noon', 'period', 30).time,
    { hour: 9, minute: 30 }
  );
});

test('до полудня: 11:45 залишається 11:45', () => {
  assert.deepEqual(
    run(11, 'before_noon', 'period', 45).time,
    { hour: 11, minute: 45 }
  );
});

test('до полудня: 12:00 повертає конфлікт', () => {
  assert.equal(run(12, 'before_noon').status, 'conflict');
});

test('до полудня: 18:00 повертає конфлікт', () => {
  assert.equal(run(18, 'before_noon').status, 'conflict');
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

test('період без конкретного часу підставляє стандартну годину', () => {
  const cases = [
    { category: 'morning', kind: 'period', hour: 9 },
    { category: 'before_noon', kind: 'period', hour: 11 },
    { category: 'afternoon', kind: 'period', hour: 14 },
    { category: 'evening', kind: 'period', hour: 19 },
    { category: 'night', kind: 'period', hour: 23 },
    { category: 'noon', kind: 'exact', hour: 12 },
    { category: 'midnight', kind: 'exact', hour: 0 },
    { category: 'workday_end', kind: 'special', hour: 17 },
    { category: 'after_school', kind: 'special', hour: 15 }
  ];

  for (const item of cases) {
    const result = runDayPeriodPipeline({
      clockTime: null,
      dayPeriods: [marker(item.category, item.kind)]
    });

    assert.equal(result.status, 'ok', item.category);
    assert.deepEqual(
      result.time,
      { hour: item.hour, minute: 0 },
      item.category
    );
  }
});

test('без маркерів повертається початковий час', () => {
  const result = runDayPeriodPipeline({
    clockTime: { hour: 18, minute: 30 },
    dayPeriods: []
  });

  assert.deepEqual(result.time, { hour: 18, minute: 30 });
  assert.equal(result.applied, false);
});

test('конкретний час 19:37 без періоду зберігається', () => {
  const result = runDayPeriodPipeline({
    clockTime: { hour: 19, minute: 37 },
    dayPeriods: []
  });

  assert.equal(result.status, 'ok');
  assert.deepEqual(result.time, { hour: 19, minute: 37 });
});

test('ранок: 7:18 залишається 07:18', () => {
  assert.deepEqual(
    run(7, 'morning', 'period', 18).time,
    { hour: 7, minute: 18 }
  );
});

test('вечір: 7:37 перетворюється на 19:37', () => {
  assert.deepEqual(
    run(7, 'evening', 'period', 37).time,
    { hour: 19, minute: 37 }
  );
});

test('конкретний час 16:25 має пріоритет над workday_end', () => {
  const result = runDayPeriodPipeline({
    clockTime: { hour: 16, minute: 25 },
    dayPeriods: [marker('workday_end', 'special')]
  });

  assert.equal(result.status, 'ok');
  assert.deepEqual(result.time, { hour: 16, minute: 25 });
});

test('конкретний час 14:35 має пріоритет над after_school', () => {
  const result = runDayPeriodPipeline({
    clockTime: { hour: 14, minute: 35 },
    dayPeriods: [marker('after_school', 'special')]
  });

  assert.equal(result.status, 'ok');
  assert.deepEqual(result.time, { hour: 14, minute: 35 });
});

test('конкретний час 19:37 має пріоритет над workday_end', () => {
  const result = runDayPeriodPipeline({
    clockTime: { hour: 19, minute: 37 },
    dayPeriods: [marker('workday_end', 'special')]
  });

  assert.equal(result.status, 'ok');
  assert.deepEqual(result.time, { hour: 19, minute: 37 });
});
