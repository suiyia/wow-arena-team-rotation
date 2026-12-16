const test = require('node:test');
const assert = require('node:assert/strict');
const run = require('./calculator.js');
test('all included examples return a complete table', () => {
  for (const sample of [
    'Ada, Bo, Cy, Di',
    'Fox, Owl, Bee, Elk',
    'Red, Blue, Gold, Green',
  ]) {
    const result = run(sample);
    assert.ok(result.value && result.caption && result.rows.length);
    assert.ok(result.rows.every((row) => row.length === result.columns.length));
    assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
  }
});
test('invalid input cannot reuse a previous result', () => {
  for (const sample of ['', null, '   ', '1'.repeat(501), 'Ada, ada, Cy, Di'])
    assert.throws(() => run(sample));
});
test('2v2 team rotation boundaries', () => {
  const rows = run('A,B,C,D').rows;
  assert.equal(new Set(rows.flatMap((r) => r.slice(1))).size, 6);
  assert.throws(() => run('A,B,C'));
});
