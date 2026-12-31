import { expect, test } from 'vitest';
import { calculate } from './calculate';

test.each([
  ['10 * 5', 50],
  ['2 + 3 * 4', 14],
  ['-(2 + 3) * 4', -20],
  ['2**3**2', 512],
  ['010 + 1', 11],
  ['0.1 + 0.2', 0.3],
  ['2**53', 9007199254740992],
])('calculates %s', (expression, expected) => {
  expect(calculate(expression)).toBe(expected);
});

test.each(['', '(', '1 2', '1.2.3', '1 // 2', '/1/', 'alert(1)', '5 +'])(
  'rejects %j',
  (expression) => {
    expect(calculate(expression)).toBeNull();
  },
);
