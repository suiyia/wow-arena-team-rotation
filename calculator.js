'use strict';

// Keep the UI, exported JSON and command-line examples in sync.
function result(value, caption, columns, rows) {
  return { value, caption, columns, rows };
}
// Organize three rounds for four players so that every pair plays on the same side once.
function calculate(input) {
  if (typeof input !== 'string' || !input.trim() || input.length > 500)
    throw Error('Enter between 1 and 500 characters.');
  input = input.trim();
  const names = input.split(',').map((x) => x.trim());
  if (
    names.length !== 4 ||
    names.some((x) => !x || x.length > 32) ||
    new Set(names.map((x) => x.toLowerCase())).size !== 4
  )
    throw Error('Enter four different names, up to 32 characters each.');
  const [first, ...others] = names;
  const rows = others.map((name, i) => [
    String(i + 1),
    first + ' + ' + name,
    others.filter((x) => x !== name).join(' + '),
  ]);
  return result(
    '3 rounds',
    'Six different partnerships · no repeats',
    ['Round', 'Team A', 'Team B'],
    rows,
  );
}
if (typeof module !== 'undefined') module.exports = calculate;
