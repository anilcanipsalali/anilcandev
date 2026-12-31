import { expect, test, vi } from 'vitest';
import { execute } from './shell';

const system = (dark: boolean) =>
  vi.stubGlobal('matchMedia', () => ({ matches: dark }));
const isDark = () => document.documentElement.classList.contains('dark');

test.each([true, false])(
  'mode auto follows the system (dark: %s)',
  async (dark) => {
    system(dark);
    await execute(dark ? 'mode light' : 'mode dark');
    await execute('mode auto');
    expect(isDark()).toBe(dark);
    expect(localStorage.getItem('mode')).toBe('auto');
  },
);

test('mode light and dark ignore the system', async () => {
  system(false);
  await execute('mode dark');
  expect(isDark()).toBe(true);
  await execute('mode light');
  expect(isDark()).toBe(false);
});
