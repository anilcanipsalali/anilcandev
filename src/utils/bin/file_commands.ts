import { escapeHtml } from '../escapeHtml';
import {
  getCwd,
  isFolder,
  listFolder,
  promptPath,
  readFile,
  resolvePath,
  setCwd,
} from '../filesystem';
import { t } from '../i18n';
import { usage } from '../usage';

export const pwd = async () => promptPath(getCwd());

export const ls = async (args: string[]) => {
  const typed = args[0] ?? '.';
  const path = resolvePath(typed);
  if (isFolder(path)) {
    return listFolder(path)
      .map((name) =>
        name.endsWith('/')
          ? `<span class="text-light-blue dark:text-dark-blue">${name}</span>`
          : name,
      )
      .join('\n');
  }
  const shown = escapeHtml(typed);
  return readFile(path) === null
    ? `ls: ${t('noSuchFile', { path: shown })}`
    : shown;
};

export const cd = async (args: string[]) => {
  const typed = args[0] ?? '~';
  const path = resolvePath(typed);
  if (isFolder(path)) {
    setCwd(path);
    return '';
  }
  const key = readFile(path) === null ? 'noSuchDirectory' : 'notADirectory';
  return `cd: ${t(key, { path: escapeHtml(typed) })}`;
};

export const cat = async (args: string[]) => {
  if (!args.length) return usage('cat');
  const path = resolvePath(args[0]);
  const shown = escapeHtml(args[0]);
  if (isFolder(path)) return `cat: ${t('isADirectory', { path: shown })}`;
  const content = readFile(path);
  return content === null
    ? `cat: ${t('noSuchFile', { path: shown })}`
    : escapeHtml(content);
};
