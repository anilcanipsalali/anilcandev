import { expect, test, vi } from 'vitest';
import { getLang } from './i18n';
import { execute } from './shell';

test('is English by default', () => {
  expect(getLang()).toBe('en');
});

test('lang tr switches command output to Turkish and remembers it', async () => {
  await execute('lang tr');
  expect(localStorage.getItem('lang')).toBe('tr');
  expect(document.documentElement.lang).toBe('tr');
  expect(await execute('nope')).toContain('komut bulunamadı');
  expect(await execute('about')).toContain('Merhaba');
  expect(await execute('cat about.md')).toContain('Merhaba');
});

test('rejects unknown languages', async () => {
  expect(await execute('lang xx')).toContain('xx');
  expect(getLang()).toBe('en');
});

test('asks for the weather in the selected language', async () => {
  const fetchMock = vi.fn(async (_url: string) => new Response('ok'));
  vi.stubGlobal('fetch', fetchMock);
  await execute('lang tr');
  await execute('weather new york');
  expect(fetchMock.mock.calls[0][0]).toBe(
    'https://wttr.in/new%20york?ATm&lang=tr',
  );
});
