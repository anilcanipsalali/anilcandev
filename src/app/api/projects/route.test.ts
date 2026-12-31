import { expect, test, vi } from 'vitest';
import { GET } from './route';

test('returns only the fields the terminal shows', async () => {
  const repo = {
    id: 1,
    name: 'demo',
    html_url: 'https://github.com/a/demo',
    description: null,
    language: 'Go',
    stargazers_count: 3,
    fork: false,
    pushed_at: '2026-01-02T03:04:05Z',
  };
  vi.stubGlobal('fetch', async () => Response.json([repo]));
  expect(await (await GET()).json()).toEqual([
    {
      name: 'demo',
      url: 'https://github.com/a/demo',
      description: null,
      language: 'Go',
      stars: 3,
      fork: false,
      updated: '2026-01-02',
    },
  ]);
});

test('answers 502 when GitHub fails', async () => {
  vi.stubGlobal('fetch', async () => new Response('', { status: 403 }));
  expect((await GET()).status).toBe(502);
});
