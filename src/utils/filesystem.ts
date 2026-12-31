import config from '../../config.json';
import { getLang, t } from './i18n';
import { links, profile } from './profile';

// Paths are relative to the home folder, which itself is ''.
const files: Record<string, () => string> = {
  'about.md': () => {
    const { intro, summary } = profile[getLang()];
    return `${intro}\n\n${summary}`;
  },
  'contact.md': () => `# ${t('contact')}

- Email: ${config.email}
- GitHub: ${links.github}
- LinkedIn: ${links.linkedin}`,
  'work/qnb-sigorta.md': () =>
    `# ${t('experience')}\n\n${profile[getLang()].experience}`,
  'education/uskudar-university.md': () =>
    `# ${t('education')}\n\n${profile[getLang()].education}`,
};

const folders = [
  '',
  ...new Set(
    Object.keys(files)
      .filter((path) => path.includes('/'))
      .map((path) => path.slice(0, path.lastIndexOf('/'))),
  ),
];

let cwd = '';

export const getCwd = () => cwd;
export const setCwd = (path: string) => {
  cwd = path;
};

export const promptPath = (path: string) => (path ? `~/${path}` : '~');

export const resolvePath = (input: string): string => {
  const fromHome = /^[~/]/.test(input);
  const parts = fromHome || !cwd ? [] : cwd.split('/');
  for (const part of input.replace(/^~/, '').split('/')) {
    if (part === '..') parts.pop();
    else if (part && part !== '.') parts.push(part);
  }
  return parts.join('/');
};

export const isFolder = (path: string) => folders.includes(path);

export const readFile = (path: string): string | null =>
  Object.hasOwn(files, path) ? files[path]() : null;

// Folders first, marked with a trailing slash.
export const listFolder = (path: string): string[] => {
  const prefix = path ? `${path}/` : '';
  const children = (paths: string[]) =>
    paths
      .filter((entry) => entry && entry.startsWith(prefix))
      .map((entry) => entry.slice(prefix.length))
      .filter((name) => name && !name.includes('/'))
      .sort();
  return [
    ...children(folders).map((name) => `${name}/`),
    ...children(Object.keys(files)),
  ];
};
