import { expect, test } from 'vitest';
import { sharedCommand } from './shareLink';
import { execute } from './shell';

test.each([
  ['?cmd=projects', 'projects'],
  ['?cmd=weather%20new%20york', 'weather new york'],
  ['?cmd=%20About', 'About'],
])('accepts %s', (search, expected) => {
  expect(sharedCommand(search)).toBe(expected);
});

test.each([
  '',
  '?cmd=',
  '?cmd=google%20x',
  '?cmd=email',
  '?cmd=theme%20nord',
  '?cmd=history%20-c',
  '?cmd=echo%20hello',
  '?cmd=nope',
  `?cmd=weather%20${'a'.repeat(200)}`,
])('ignores %s', (search) => {
  expect(sharedCommand(search)).toBeNull();
});

test('share prints a link that runs the command', async () => {
  const output = await execute('share weather new york');
  const url = output!.match(/https:\S+?cmd=[^\s"<]+/)![0];
  expect(sharedCommand(new URL(url).search)).toBe('weather new york');
});

test('share refuses commands that cannot be shared', async () => {
  expect(await execute('share google x')).not.toContain('cmd=');
});
