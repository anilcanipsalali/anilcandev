import { expect, test } from 'vitest';
import { setCwd } from './filesystem';
import { complete } from './tabCompletion';

test.each([
  ['cle', 'clear'],
  ['WEA', 'weather'],
  ['theme drac', 'theme dracula'],
  ['mode a', 'mode auto'],
  ['lang t', 'lang tr'],
  ['help wea', 'help weather'],
  ['share proj', 'share projects'],
  ['cat ab', 'cat about.md'],
  ['cat wo', 'cat work/'],
  ['cat work/q', 'cat work/qnb-sigorta.md'],
  ['cat ~/work/q', 'cat ~/work/qnb-sigorta.md'],
  ['cd ed', 'cd education/'],
])('completes %j to %j', (input, expected) => {
  expect(complete(input)).toBe(expected);
});

test.each(['c', 'zzz', 'cd ab', 'echo cle', ''])('leaves %j alone', (input) => {
  expect(complete(input)).toBe(input);
});

test('completes paths from the current folder', () => {
  setCwd('work');
  expect(complete('cat q')).toBe('cat qnb-sigorta.md');
});
