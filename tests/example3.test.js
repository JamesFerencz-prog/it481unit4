const { example3 } = require('../src/example3');

test('trims and uppercases', () => {
  expect(example3('  hello  ')).toBe('HELLO');
});

test('non-string returns empty', () => {
  expect(example3(42)).toBe('');
});
