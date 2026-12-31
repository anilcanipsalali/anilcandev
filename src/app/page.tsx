'use client';

import React from 'react';
import { Input } from '../components/input';
import { CommandLine } from '../components/history/CommandLine';
import { History } from '../components/history/History';
import { useTerminal } from '../components/history/useTerminal';
import { banner } from '../utils/bin';
import { getCwd } from '../utils/filesystem';
import { t } from '../utils/i18n';
import { sharedCommand } from '../utils/shareLink';

export default function HomePage() {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const started = React.useRef(false);
  const { history, running, print, clear, run, cancel } = useTerminal();

  React.useEffect(() => {
    // React runs effects twice in development.
    if (started.current) return;
    started.current = true;

    print({ command: '', cwd: getCwd() }, banner());
    const command = sharedCommand(window.location.search);
    if (command) run(command);
  }, [print, run]);

  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.scrollIntoView();
      inputRef.current.focus({ preventScroll: true });
    }
  }, [history, running]);

  const onClickAnywhere = () => {
    // Focusing the input would drop the text the visitor just selected.
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus();
  };

  return (
    <div className="text-xs md:text-base h-screen" onClick={onClickAnywhere}>
      <main className="w-full h-full p-2">
        <div className="p-3 md:p-8 overflow-hidden h-full border-2 rounded border-light-yellow dark:border-dark-yellow">
          <div className="overflow-y-auto h-full [overflow-wrap:anywhere]">
            <History history={history} />

            {running && (
              <div>
                <CommandLine {...running} />
                <div
                  role="status"
                  className="spinner"
                  aria-label={t('running')}
                />
              </div>
            )}

            <Input
              inputRef={inputRef}
              isRunning={running !== null}
              onRun={run}
              onCancel={cancel}
              onClear={clear}
              onDiscard={(command) => print({ command, cwd: getCwd() }, '')}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
