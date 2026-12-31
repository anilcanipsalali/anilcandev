import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';
import { readLog } from '../utils/commandLog';
import HomePage from './page';

let root: Root;
let container: HTMLDivElement;

const open = async (url = '/') => {
  window.history.replaceState(null, '', url);
  container = document.body.appendChild(document.createElement('div'));
  root = createRoot(container);
  await act(async () => root.render(<HomePage />));
};

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

const input = () => container.querySelector<HTMLInputElement>('#prompt')!;

const type = (value: string) =>
  act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value',
    )!.set!.call(input(), value);
    input().dispatchEvent(new Event('input', { bubbles: true }));
  });

const press = (key: string, ctrlKey = false) =>
  act(async () => {
    input().dispatchEvent(
      new KeyboardEvent('keydown', {
        key,
        ctrlKey,
        bubbles: true,
        cancelable: true,
      }),
    );
  });

const run = async (command: string) => {
  await type(command);
  await press('Enter');
};

const pendingFetch = () =>
  vi.stubGlobal(
    'fetch',
    (_url: string, init?: RequestInit) =>
      new Promise((_resolve, reject) =>
        init?.signal?.addEventListener('abort', () =>
          reject(new Error('aborted')),
        ),
      ),
  );

test('shows the banner, runs a command and empties the prompt', async () => {
  await open();
  expect(container.textContent).toContain("Type 'help'");
  await run('echo hello there');
  expect(container.textContent).toContain('hello there');
  expect(input().value).toBe('');
});

test('runs an allowed command from the link without logging it', async () => {
  await open('/?cmd=pwd%20x');
  expect(container.querySelectorAll('p')).toHaveLength(1);
  await act(async () => root.unmount());
  await open('/?cmd=about');
  expect(container.textContent).toContain('Hi, I am');
  expect(readLog()).toEqual([]);
});

test('arrow keys still reach old commands after clear', async () => {
  await open();
  await run('echo one');
  await run('echo two');
  await run('clear');
  expect(container.textContent).not.toContain('one');
  await press('ArrowUp');
  expect(input().value).toBe('clear');
  await press('ArrowUp');
  await press('ArrowUp');
  expect(input().value).toBe('echo one');
  await press('ArrowDown');
  expect(input().value).toBe('echo two');
});

test('shows a running command and cancels it with Ctrl+C', async () => {
  pendingFetch();
  await open();
  await run('weather london');
  expect(container.querySelector('[role="status"]')).not.toBeNull();
  await press('Enter');
  await press('c', true);
  expect(container.querySelector('[role="status"]')).toBeNull();
  expect(container.textContent).toContain('^C');
  expect(container.textContent!.split('weather london')).toHaveLength(2);
  await run('echo next');
  expect(container.textContent).toContain('next');
});

test('keeps the old folder in the prompt of earlier commands', async () => {
  await open();
  await run('cd work');
  const prompts = [...container.querySelectorAll('[data-prompt]')].map(
    (p) => p.textContent,
  );
  expect(prompts[1]).not.toContain('~/work');
  expect(prompts[2]).toContain('~/work');
});

test('Ctrl+R finds and runs an earlier command', async () => {
  await open();
  await run('echo first match');
  await run('echo second match');
  await press('r', true);
  await type('match');
  expect(container.textContent).toContain('→ echo second match');
  await press('r', true);
  expect(container.textContent).toContain('→ echo first match');
  await press('Enter');
  expect(readLog().at(-1)).toBe('echo first match');
  expect(container.textContent).not.toContain('→');
});

test('Ctrl+R can be left with Escape or edited with Tab', async () => {
  await open();
  await run('echo word');
  await press('r', true);
  await type('wor');
  await press('Escape');
  expect(input().value).toBe('');
  await press('r', true);
  await type('wor');
  await press('Tab');
  expect(input().value).toBe('echo word');
});
