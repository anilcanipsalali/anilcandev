import type { Dispatch, SetStateAction } from 'react';
import * as bin from './bin';
import { calculate } from './calculate';
import { escapeHtml } from './escapeHtml';

type BinCommand = (args: string[]) => string | Promise<string>;

export const shell = async (
  command: string,
  setHistory: (value: string) => void,
  clearHistory: () => void,
  setCommand: Dispatch<SetStateAction<string>>,
) => {
  const args = command.trim().split(/\s+/);
  args[0] = args[0].toLowerCase();

  if (args[0] === 'clear' || args[0] === 'cls') {
    clearHistory();
  } else if (args[0] === '') {
    setHistory('');
  } else if (Object.hasOwn(bin, args[0])) {
    try {
      const run = (bin as unknown as Record<string, BinCommand>)[args[0]];
      setHistory(await run(args.slice(1)));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'unknown error';
      setHistory(escapeHtml(`${args[0]}: ${message}`));
    }
  } else {
    const result = calculate(command);
    setHistory(
      result === null
        ? `shell: command not found: ${escapeHtml(args[0])}. Try 'help' to get started.`
        : String(result),
    );
  }

  setCommand('');
};
