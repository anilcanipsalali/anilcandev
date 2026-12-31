import { expect, test } from 'vitest';
import { addToLog, MAX_LOG, readLog, searchLog } from './commandLog';
import { execute } from './shell';

test('keeps commands in storage, oldest first', () => {
  addToLog('help');
  addToLog('about');
  expect(readLog()).toEqual(['help', 'about']);
});

test('skips blank commands and direct repeats', () => {
  for (const command of ['help', 'help', '  ', 'about', 'help'])
    addToLog(command);
  expect(readLog()).toEqual(['help', 'about', 'help']);
});

test('drops the oldest commands over the limit', () => {
  for (let i = 0; i < MAX_LOG + 2; i++) addToLog(`echo ${i}`);
  expect(readLog()).toHaveLength(MAX_LOG);
  expect(readLog()[0]).toBe('echo 2');
});

test.each(['not json', '{"a":1}', '[1,2]'])(
  'ignores damaged storage %j',
  (value) => {
    localStorage.setItem('history', value);
    expect(readLog()).toEqual([]);
  },
);

test('searches newest first without duplicates', () => {
  for (const c of [
    'weather london',
    'help',
    'weather paris',
    'help',
    'weather london',
  ])
    addToLog(c);
  expect(searchLog('weather')).toEqual(['weather london', 'weather paris']);
  expect(searchLog('')).toEqual([]);
});

test('history lists and clears past commands', async () => {
  addToLog('echo <b>');
  addToLog('help');
  expect(await execute('history')).toBe('  1  echo &lt;b&gt;\n  2  help');
  await execute('history -c');
  expect(readLog()).toEqual([]);
});
