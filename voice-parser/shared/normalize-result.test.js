import test from 'node:test';
import assert from 'node:assert/strict';

import { createLanguageAdapter } from './normalize-result.js';

function marker(source, match, category, kind) {
  const index = source.indexOf(match);

  return {
    match,
    index,
    end: index + match.length,
    token: category,
    category,
    kind
  };
}

function createAdapter(parseDayPeriods) {
  return createLanguageAdapter({ parseDayPeriods });
}

test('один маркер періоду доби', () => {
  const source = 'завтра ввечері';

  const adapter = createAdapter(() => [
    marker(source, 'ввечері', 'evening', 'period')
  ]);

  const result = adapter.parseDayPeriods(source);

  assert.equal(result.length, 1);
  assert.equal(result[0].category, 'evening');
  assert.equal(result[0].kind, 'period');
  assert.equal(result[0].index, 7);
});

test('два маркери повертаються у правильному порядку', () => {
  const source = 'вранці, а потім ввечері';

  const adapter = createAdapter(() => [
    marker(source, 'ввечері', 'evening', 'period'),
    marker(source, 'вранці', 'morning', 'period')
  ]);

  const result = adapter.parseDayPeriods(source);

  assert.equal(result.length, 2);
  assert.equal(result[0].category, 'morning');
  assert.equal(result[1].category, 'evening');
});

test('AM/PM зберігає окремий тип meridiem', () => {
  const source = 'at 8 PM';

  const adapter = createAdapter(() => [
    marker(source, 'PM', 'pm', 'meridiem')
  ]);

  const result = adapter.parseDayPeriods(source);

  assert.equal(result.length, 1);
  assert.equal(result[0].category, 'pm');
  assert.equal(result[0].kind, 'meridiem');
});

test('неправильна комбінація category і kind відхиляється', () => {
  const source = 'опівдні';

  const adapter = createAdapter(() => [
    marker(source, 'опівдні', 'noon', 'period')
  ]);

  assert.deepEqual(adapter.parseDayPeriods(source), []);
});

test('маркери, які накладаються, відхиляються', () => {
  const source = 'вечір';

  const adapter = createAdapter(() => [
    {
      match: 'веч',
      index: 0,
      end: 3,
      token: 'evening',
      category: 'evening',
      kind: 'period'
    },
    {
      match: 'чір',
      index: 2,
      end: 5,
      token: 'night',
      category: 'night',
      kind: 'period'
    }
  ]);

  assert.deepEqual(adapter.parseDayPeriods(source), []);
});

test('неправильний індекс відхиляється', () => {
  const source = 'вечір';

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

  assert.deepEqual(adapter.parseDayPeriods(source), []);
});
