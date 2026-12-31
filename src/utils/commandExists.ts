import * as bin from './bin';

export const commandNames = () => ['clear', 'cls', ...Object.keys(bin)];

export const commandExists = (command: string) =>
  commandNames().includes(command.trim().split(/\s+/)[0].toLowerCase());
