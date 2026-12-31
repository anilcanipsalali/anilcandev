'use client';

import { useCallback, useRef, useState } from 'react';
import { getCwd } from '../../utils/filesystem';
import { execute } from '../../utils/shell';
import type { HistoryEntry } from './interface';

type Line = Pick<HistoryEntry, 'command' | 'cwd'>;

export const useTerminal = () => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [running, setRunning] = useState<Line | null>(null);
  const active = useRef<{ controller: AbortController; line: Line } | null>(
    null,
  );
  const nextId = useRef(0);

  const print = useCallback((line: Line, output: string) => {
    const entry = { id: nextId.current++, ...line, output };
    setHistory((entries) => [...entries, entry]);
  }, []);

  const clear = useCallback(() => setHistory([]), []);

  const run = useCallback(
    async (command: string) => {
      if (active.current) return;
      const line = { command, cwd: getCwd() };
      const controller = new AbortController();
      active.current = { controller, line };
      setRunning(line);

      const output = await execute(command, controller.signal);
      if (controller.signal.aborted) return;

      active.current = null;
      setRunning(null);
      if (output === null) clear();
      else print(line, output);
    },
    [clear, print],
  );

  // Stops the running command. Returns false when there is none.
  const cancel = useCallback(() => {
    if (!active.current) return false;
    const { controller, line } = active.current;
    controller.abort();
    active.current = null;
    setRunning(null);
    print(line, '^C');
    return true;
  }, [print]);

  return { history, running, print, clear, run, cancel };
};
