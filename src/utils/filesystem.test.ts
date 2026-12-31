import { expect, test } from 'vitest';
import { getCwd, promptPath } from './filesystem';
import { execute } from './shell';

const text = async (command: string) => {
  const element = document.createElement('div');
  element.innerHTML = (await execute(command)) ?? '';
  return element.textContent;
};

test('ls lists files and folders in the home folder', async () => {
  expect((await text('ls'))!.split('\n')).toEqual([
    'education/',
    'work/',
    'about.md',
    'contact.md',
  ]);
});

test('cd moves into a folder and back', async () => {
  await execute('cd work');
  expect(promptPath(getCwd())).toBe('~/work');
  expect(await text('ls')).toBe('qnb-sigorta.md');
  expect(await text('pwd')).toBe('~/work');
  await execute('cd ../education/');
  expect(promptPath(getCwd())).toBe('~/education');
  await execute('cd');
  expect(promptPath(getCwd())).toBe('~');
});

test('cd cannot leave the home folder', async () => {
  await execute('cd ../../..');
  expect(promptPath(getCwd())).toBe('~');
});

test('cd rejects files and missing folders', async () => {
  expect(await text('cd about.md')).toContain('about.md');
  expect(await text('cd nope')).toContain('hire me');
  expect(promptPath(getCwd())).toBe('~');
});

test('cat prints a file by relative or home path', async () => {
  expect(await text('cat work/qnb-sigorta.md')).toContain('QNB Sigorta');
  await execute('cd work');
  expect(await text('cat ~/about.md')).toContain('Anılcan İpsalalı');
});

test('cat rejects folders, missing files and missing arguments', async () => {
  expect(await text('cat work')).toContain('is a directory');
  expect(await text('cat nope')).toContain('no such file');
  expect(await text('cat')).toContain('Usage');
});
