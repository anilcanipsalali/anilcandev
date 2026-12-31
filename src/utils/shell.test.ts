import { expect, test, vi } from 'vitest';
import { execute } from './shell';

const PAYLOAD = '<img/src=x/onerror=alert(1)>';

const render = (html: string | null) => {
  const element = document.createElement('div');
  element.innerHTML = html ?? '';
  return element;
};

test.each([
  'echo',
  'theme',
  'mode',
  'lang',
  'google',
  'help',
  'cat',
  'cd',
  'ls',
  'share',
  '',
])('shows markup typed after "%s" as text', async (name) => {
  vi.stubGlobal('open', vi.fn());
  const result = render(await execute(`${name} ${PAYLOAD}`));
  expect(result.querySelector('img')).toBeNull();
  expect(result.textContent).toContain('<img');
});

test.each([
  ['weather london', PAYLOAD],
  ['ascii hi', PAYLOAD],
  ['quote', JSON.stringify({ quote: PAYLOAD })],
  [
    'projects',
    JSON.stringify([
      {
        name: PAYLOAD,
        url: `"${PAYLOAD}`,
        description: PAYLOAD,
        language: PAYLOAD,
        stars: 1,
        fork: false,
        updated: '2026-01-02',
      },
    ]),
  ],
])(
  'shows markup returned by a service for "%s" as text',
  async (command, body) => {
    vi.stubGlobal('fetch', async () => new Response(body));
    const result = render(await execute(command));
    expect(result.querySelector('img')).toBeNull();
    expect(result.textContent).toContain('<img');
  },
);

test('reports a failing command instead of throwing', async () => {
  vi.stubGlobal('fetch', async () => new Response('', { status: 502 }));
  expect(await execute('projects')).toContain('projects: ');
});

test('returns null when the screen should be cleared', async () => {
  expect(await execute('clear')).toBeNull();
  expect(await execute('CLS')).toBeNull();
});

test('ignores extra spaces around a command', async () => {
  expect(await execute('  echo   a  b ')).toBe('a b');
});

test('does not run inherited object members as commands', async () => {
  expect(await execute('constructor')).toContain('command not found');
});

test('calculates math expressions', async () => {
  expect(await execute('10 * 5')).toBe('50');
});

test('suggests the closest command for a typo', async () => {
  expect(render(await execute('wether')).textContent).toContain(
    "Did you mean 'weather'?",
  );
});

test('does not suggest anything for unrelated input', async () => {
  expect(render(await execute('qqqqqqqq')).textContent).not.toContain(
    'Did you mean',
  );
});

test('passes the abort signal to requests', async () => {
  const fetchMock = vi.fn(
    async (_url: string, _init?: RequestInit) => new Response('ok'),
  );
  vi.stubGlobal('fetch', fetchMock);
  const { signal } = new AbortController();
  for (const command of ['weather x', 'ascii x'])
    await execute(command, signal);
  expect(fetchMock.mock.calls.map(([, init]) => init?.signal)).toEqual([
    signal,
    signal,
  ]);
});

test('lists project details', async () => {
  const project = {
    name: 'demo',
    url: 'https://github.com/a/demo',
    description: 'A demo',
    language: 'Go',
    stars: 3,
    fork: true,
    updated: '2026-01-02',
  };
  vi.stubGlobal('fetch', async () => new Response(JSON.stringify([project])));
  const result = render(await execute('projects'));
  expect(result.querySelector('a')?.getAttribute('href')).toBe(project.url);
  for (const text of ['demo', 'A demo', 'Go', '★ 3', 'fork', '2026-01-02']) {
    expect(result.textContent).toContain(text);
  }
});
