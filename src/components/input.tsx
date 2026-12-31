'use client';

import type {Dispatch, SetStateAction} from 'react';
import React from 'react';
import {commandExists} from '@/utils/commandExists';
import {shell} from '@/utils/shell';
import {handleTabCompletion} from '@/utils/tabCompletion';
import {Ps1} from './Ps1';
import type {History} from './history/interface';

interface InputProps {
    inputRef: React.RefObject<HTMLInputElement | null>;
    containerRef: React.RefObject<HTMLDivElement | null>;
    command: string;
    history: Array<History>;
    lastCommandIndex: number;
    setCommand: Dispatch<SetStateAction<string>>;
    setHistory: (value: string) => void;
    setLastCommandIndex: Dispatch<SetStateAction<number>>;
    clearHistory: () => void;
}

export const Input: React.FC<InputProps> = ({
                                                inputRef,
                                                containerRef,
                                                command,
                                                history,
                                                lastCommandIndex,
                                                setCommand,
                                                setHistory,
                                                setLastCommandIndex,
                                                clearHistory,
                                            }) => {
    const onSubmit = async (event: React.KeyboardEvent<HTMLInputElement>) => {
        const commands = history
            .map(({command}) => command)
            .filter((command: string) => command);

        const { selectionStart, selectionEnd } = event.currentTarget;
        const hasSelection = selectionStart !== selectionEnd;

        // With text selected, leave Ctrl+C to the browser's copy.
        if (event.key === 'c' && event.ctrlKey && !hasSelection) {
            event.preventDefault();
            setCommand('');
            setHistory('');
            setLastCommandIndex(0);
        }

        if (event.key === 'l' && event.ctrlKey) {
            event.preventDefault();
            clearHistory();
        }

        if (event.key === 'Tab') {
            event.preventDefault();
            handleTabCompletion(command, setCommand);
        }

        if (event.key === 'Enter' || event.code === 'Enter') {
            event.preventDefault();
            setLastCommandIndex(0);
            await shell(command, setHistory, clearHistory, setCommand);
            containerRef.current?.scrollTo(0, containerRef.current.scrollHeight);
        }

        if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (!commands.length) return;
            const index = lastCommandIndex + 1;
            if (index <= commands.length) {
                setLastCommandIndex(index);
                setCommand(commands[commands.length - index]);
            }
        }

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (!commands.length) return;
            const index = lastCommandIndex - 1;
            if (index > 0) {
                setLastCommandIndex(index);
                setCommand(commands[commands.length - index]);
            } else {
                setLastCommandIndex(0);
                setCommand('');
            }
        }
    };

    const onChange = ({
                          target: {value},
                      }: React.ChangeEvent<HTMLInputElement>) => {
        setCommand(value);
    };

    return (
        <div className="flex flex-row space-x-2">
            <label htmlFor="prompt" className="flex-shrink">
                <Ps1/>
            </label>

            <input
                ref={inputRef}
                id="prompt"
                type="text"
                className={`bg-light-background dark:bg-dark-background focus:outline-none flex-grow ${
                    commandExists(command) || command === ''
                        ? 'text-light-green dark:text-dark-green'
                        : 'text-light-red dark:text-dark-red'
                }`}
                value={command}
                onChange={onChange}
                autoFocus
                onKeyDown={onSubmit}
                autoComplete="off"
                spellCheck="false"
            />
        </div>
    );
};

export default Input;
