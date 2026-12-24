import test from 'node:test';
import assert from 'node:assert/strict';

import { createLanguageAdapter } from './normalize-result.js';

function createAdapter(parseDayPeriods) {
  return createLanguageAdapter({
    parseDayPeriods
  });
}

function marker(text, category, kind, index = 0, end = text.length) {
  return {
    match: text.slice(index, end),
    index,
    end,
    token: category,
    category,
    kind
  };
}

test('один маркер періоду доби', () => {
  const adapter = createAdapter((text) => [
    marker('ввечері', 'evening', 'period', 7, 14)
  ]);

  const result = adapter.parseDayPeriods('завтра ввечері');

  assert.equal(result.length, 1);
  assert.equal(result[0].category, 'evening');
  assert.equal(result[0].kind, 'period');
  assert.equal(result[0].index, 7);
});

test('два маркери повертаються у правильному порядку', () => {
  const adapter = createAdapter(() => [
    marker('ввечері', 'evening', 'period', 15, 22),
    marker('вранці', 'morning', 'period', 0, 6)
  ]);

  const result = adapter.parseDayPeriods('вранці, а потім ввечері');

  assert.equal(result.length, 2);
  assert.equal(result[0].category, 'morning');
  assert.equal(result[1].category, 'evening');
});

test('AM/PM зберігає окремий тип meridiem', () => {
  const adapter = createAdapter(() => [
    marker('PM', 'pm', 'meridiem', 6, 8)
  ]);

  const result = adapter.parseDayPeriods('at 8 PM');

  assert.equal(result.length, 1);
  assert.equal(result[0].category, 'pm');
  assert.equal(result[0].kind, 'meridiem');
});

test('неправильна комбінація category і kind відхиляється', () => {
  const adapter = createAdapter(() => [
    marker('опівдні', 'noon', 'period', 0, 7)
  ]);

  assert.deepEqual(adapter.parseDayPeriods('опівдні'), []);
});

test('маркери, які накладаються, відхиляються', () => {
  const adapter = createAdapter(() => [
    marker('веч', 'evening', 'period', 0, 3),
    marker('чір', 'night', 'period', 2, 5)
  ]);

  assert.deepEqual(adapter.parseDayPeriods('вечір'), []);
});

test('неправильний індекс відхиляється', () => {
  const adapter = createAdapter(() => [
    {
      match: 'вечір',
      index: 1,
      end: 6,
      token: 'evening',
      category: 'evening',
      kind: 'period'
    }
  ]);

  assert.deepEqual(adapter.parseDayPeriods('вечір'), []);
});
