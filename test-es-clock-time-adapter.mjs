import assert from 'node:assert/strict';
import { getVoiceParser } from './index.js';
const parser = getVoiceParser('es');
const cases = [
  ['a las 7:30',7,30], ['a las 18:05',18,5], ['a las 7h30',7,30],
  ['a las ocho',8,0], ['ocho horas',8,0], ['a la una',1,0],
  ['a las ocho y media',8,30], ['a las ocho y cuarto',8,15],
  ['a las ocho y cinco',8,5], ['a las ocho y veinte',8,20],
  ['a las ocho menos cuarto',7,45], ['a las ocho de la mañana',8,0],
  ['a las siete de la tarde',19,0], ['a las siete de la noche',19,0],
  ['a las doce de la noche',0,0], ['a las doce de la mañana',12,0],
  ['mediodía',12,0], ['medianoche',0,0]
];
for (const [text,h,m] of cases) {
  const result = parser.runClockStage('absoluteTime', text);
  assert.ok(result, `No parse: ${text}`);
  assert.equal(result.value.hour,h,`${text} hour`);
  assert.equal(result.value.minute,m,`${text} minute`);
  assert.equal(text.slice(result.index,result.end),result.match,`${text} range`);
}
for (const text of ['a las 7:99','a las 25:10','a las 24h15']) {
  assert.equal(parser.runClockStage('absoluteTime',text),null,`Should reject ${text}`);
}
console.log(`Spanish clock adapter: ${cases.length+3}/${cases.length+3} PASS`);
