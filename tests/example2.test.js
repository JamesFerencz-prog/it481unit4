const { example2 } = require('../src/example2');

test('counts non-null/undefined items', () => {
  expect(example2([1, null, 2, undefined, 3])).toBe(3);
});

test('non-array returns 0', () => {
  expect(example2('nope')).toBe(0);
});
