import themes from '../../themes.json';
import { commandNames } from './commandExists';
import { listFolder, resolvePath } from './filesystem';
import { languages } from './i18n';
import { shareable } from './shareLink';

const paths = (typed: string, foldersOnly: boolean) => {
  const folder = typed.slice(0, typed.lastIndexOf('/') + 1);
  return listFolder(resolvePath(folder))
    .filter((name) => !foldersOnly || name.endsWith('/'))
    .map((name) => folder + name);
};

const options: Record<string, (typed: string) => readonly string[]> = {
  theme: () => Object.keys(themes),
  mode: () => ['light', 'dark', 'auto'],
  lang: () => languages,
  help: commandNames,
  share: () => shareable,
  cat: (typed) => paths(typed, false),
  ls: (typed) => paths(typed, true),
  cd: (typed) => paths(typed, true),
};

const onlyMatch = (candidates: readonly string[], typed: string) => {
  const matches = candidates.filter((candidate) =>
    candidate.startsWith(typed.toLowerCase()),
  );
  return matches.length === 1 ? matches[0] : null;
};

export const complete = (command: string): string => {
  const [name, typed, ...rest] = command.trimStart().split(/\s+/);
  if (typed === undefined) return onlyMatch(commandNames(), name) ?? command;
  if (rest.length || !Object.hasOwn(options, name)) return command;
  const match = onlyMatch(options[name](typed), typed);
  return match ? `${name} ${match}` : command;
};
