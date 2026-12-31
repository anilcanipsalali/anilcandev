import { readStorage, writeStorage } from './storage';

export const MAX_LOG = 100;

export const readLog = (): string[] => {
  try {
    const log: unknown = JSON.parse(readStorage('history') ?? '[]');
    return Array.isArray(log) && log.every((entry) => typeof entry === 'string')
      ? log
      : [];
  } catch {
    return [];
  }
};

export const addToLog = (command: string) => {
  const log = readLog();
  if (!command.trim() || log.at(-1) === command) return;
  writeStorage('history', JSON.stringify([...log, command].slice(-MAX_LOG)));
};

export const clearLog = () => writeStorage('history', '[]');

// Newest match first, each command once.
export const searchLog = (query: string): string[] =>
  query
    ? [...new Set(readLog().reverse())].filter((entry) => entry.includes(query))
    : [];
