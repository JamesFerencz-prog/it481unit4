const { example1 } = require('../src/example1');

test('adds 2 + 3 = 5', () => {
  expect(example1(2, 3)).toBe(5);
});

test('invalid inputs return null', () => {
  expect(example1('2', 3)).toBeNull();
  expect(example1(2, null)).toBeNull();
});
