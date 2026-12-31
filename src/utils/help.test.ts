import { expect, test } from 'vitest';
import { commandNames } from './commandExists';
import { commandInfo } from './commandInfo';
import { execute } from './shell';

test('every command has a description', () => {
  expect(Object.keys(commandInfo).sort()).toEqual(commandNames().sort());
});

test('help lists every command', async () => {
  const words = (await execute('help'))!.split(/\s+/);
  for (const name of commandNames()) expect(words).toContain(name);
});

test('help explains a single command', async () => {
  const output = await execute('help weather');
  expect(output).toContain('weather &lt;city&gt;');
  expect(output).toContain(commandInfo.weather.en);
});

test('help reports an unknown command', async () => {
  expect(await execute('help nope')).toContain('nope');
});
