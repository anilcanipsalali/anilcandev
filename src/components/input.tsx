'use client';

import React, { useState } from 'react';
import { commandExists } from '@/utils/commandExists';
import { addToLog, readLog, searchLog } from '@/utils/commandLog';
import { getCwd } from '@/utils/filesystem';
import { complete } from '@/utils/tabCompletion';
import { Ps1 } from './Ps1';

interface InputProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  isRunning: boolean;
  onRun: (command: string) => void;
  onCancel: () => boolean;
  onClear: () => void;
  onDiscard: (command: string) => void;
}

export const Input: React.FC<InputProps> = ({
  inputRef,
  isRunning,
  onRun,
  onCancel,
  onClear,
  onDiscard,
}) => {
  const [value, setValue] = useState('');
  // How many commands back the arrow keys are, 0 is the line being typed.
  const [logOffset, setLogOffset] = useState(0);
  // Which match Ctrl+R shows, null when not searching.
  const [searchIndex, setSearchIndex] = useState<number | null>(null);

  const isSearching = searchIndex !== null;
  const matches = isSearching ? searchLog(value) : [];
  const match = matches[Math.min(searchIndex ?? 0, matches.length - 1)];

  const reset = (nextValue = '') => {
    setValue(nextValue);
    setLogOffset(0);
    setSearchIndex(null);
  };

  const submit = (command: string) => {
    addToLog(command);
    reset();
    onRun(command);
  };

  const browseLog = (offset: number) => {
    const log = readLog();
    if (offset > log.length) return;
    const next = Math.max(offset, 0);
    setLogOffset(next);
    setValue(next ? log[log.length - next] : '');
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const { selectionStart, selectionEnd } = event.currentTarget;
    const hasSelection = selectionStart !== selectionEnd;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;

    // With text selected, leave Ctrl+C to the browser's copy.
    if (key === 'c' && event.ctrlKey && !event.shiftKey && !hasSelection) {
      event.preventDefault();
      if (onCancel()) return;
      if (!isSearching) onDiscard(value);
      reset();
      return;
    }

    if (isRunning) {
      if (key === 'Enter' || key === 'Tab') event.preventDefault();
      return;
    }

    if (key === 'l' && event.ctrlKey) {
      event.preventDefault();
      onClear();
    } else if (key === 'r' && event.ctrlKey && !event.shiftKey) {
      event.preventDefault();
      if (!isSearching) {
        reset();
        setSearchIndex(0);
      } else if (searchIndex < matches.length - 1) {
        setSearchIndex(searchIndex + 1);
      }
    } else if (key === 'Enter') {
      event.preventDefault();
      if (!isSearching) submit(value);
      else if (match) submit(match);
      else reset();
    } else if (key === 'Escape' && isSearching) {
      event.preventDefault();
      reset();
    } else if (key === 'Tab' && !event.shiftKey) {
      event.preventDefault();
      if (isSearching) reset(match);
      else setValue(complete(value));
    } else if (key === 'ArrowUp' && !isSearching) {
      event.preventDefault();
      browseLog(logOffset + 1);
    } else if (key === 'ArrowDown' && !isSearching) {
      event.preventDefault();
      browseLog(logOffset - 1);
    }
  };

  const isKnown = isSearching
    ? !value || match !== undefined
    : !value.trim() || commandExists(value);

  return (
    // While a command runs the prompt is hidden but keeps focus for Ctrl+C.
    <div className={isRunning ? 'opacity-0' : undefined}>
      <div className="flex flex-row space-x-2">
        <label htmlFor="prompt" className="flex-shrink">
          {isSearching ? '(reverse-i-search):' : <Ps1 cwd={getCwd()} />}
        </label>

        <input
          ref={inputRef}
          id="prompt"
          type="text"
          className={`bg-light-background dark:bg-dark-background focus:outline-none flex-grow min-w-0 ${
            isKnown
              ? 'text-light-green dark:text-dark-green'
              : 'text-light-red dark:text-dark-red'
          }`}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (isSearching) setSearchIndex(0);
          }}
          readOnly={isRunning}
          autoFocus
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
        />
      </div>

      {match && <div>→ {match}</div>}
    </div>
  );
};

export default Input;
