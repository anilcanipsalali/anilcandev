import config from '../../../config.json';
import themes from '../../../themes.json';
import { commandNames } from '../commandExists';
import { commandInfo } from '../commandInfo';
import { clearLog, readLog } from '../commandLog';
import { escapeHtml } from '../escapeHtml';
import { getLang, languages, setLang, t, type Lang } from '../i18n';
import { links, profile } from '../profile';
import { isShareable, shareable } from '../shareLink';
import { writeStorage } from '../storage';
import { usage } from '../usage';

const openTab = (url: string, name: string) => {
  window.open(url, '_blank', 'noopener');
  return t('opening', { name });
};

export const help = async (args: string[]) => {
  if (args.length) {
    const name = args[0].toLowerCase();
    return Object.hasOwn(commandInfo, name)
      ? usage(name)
      : t('helpUnknown', { name: escapeHtml(args[0]) });
  }
  const names = commandNames().sort();
  const rows = [];
  for (let i = 0; i < names.length; i += 7) {
    rows.push(names.slice(i, i + 7).join(' '));
  }
  return t('help', { commands: rows.join('\n') });
};

export const about = async () => {
  const { intro, summary, experience, education } = profile[getLang()];
  return `${intro}

<b>${t('summary')}:</b>
${summary}

<b>${t('experience')}:</b>
${experience}

<b>${t('education')}:</b>
${education}

${t('aboutHints')}`;
};

export const repo = async () => openTab(config.repo, 'GitHub');

export const resume = async () => openTab(config.resume_url, t('resume'));

export const email = async () => openTab(links.email, links.email);

export const github = async () => openTab(links.github, 'GitHub');

export const linkedin = async () => openTab(links.linkedin, 'LinkedIn');

export const google = async (args: string[]) => {
  if (!args.length) return usage('google');
  const query = args.join(' ');
  openTab(`https://google.com/search?q=${encodeURIComponent(query)}`, 'Google');
  return t('searching', { query: escapeHtml(query) });
};

export const echo = async (args: string[]) => escapeHtml(args.join(' '));

export const whoami = async () => config.ps1_username;

export const date = async () => new Date().toString();

export const history = async (args: string[]) => {
  if (args[0] === '-c') {
    clearLog();
    return t('historyCleared');
  }
  return readLog()
    .map((entry, i) => `${String(i + 1).padStart(3)}  ${escapeHtml(entry)}`)
    .join('\n');
};

export const share = async (args: string[]) => {
  if (!args.length) return usage('share');
  const command = args.join(' ');
  if (!isShareable(command)) {
    return t('notShareable', {
      name: escapeHtml(command),
      commands: shareable.join(', '),
    });
  }
  const url = escapeHtml(
    `${window.location.origin}/?cmd=${encodeURIComponent(command)}`,
  );
  return `${t('shareLink')}\n<a class="text-light-blue dark:text-dark-blue underline" href="${url}">${url}</a>`;
};

export const lang = async (args: string[]) => {
  if (!args.length) return usage('lang');
  const name = args[0].toLowerCase();
  if (!languages.includes(name as Lang)) {
    return t('langInvalid', { name: escapeHtml(args[0]) });
  }
  setLang(name as Lang);
  return t('langChanged');
};

export const theme = async (args: string[]) => {
  const available = t('availableThemes', {
    themes: Object.keys(themes).join(', '),
  });
  if (!args.length) return `${usage('theme')}\n${available}`;

  const name = args[0];
  if (!Object.hasOwn(themes, name)) {
    return `${t('themeNotFound', { name: escapeHtml(name) })} ${available}`;
  }

  const colors = themes[name as keyof typeof themes];
  const { style } = document.documentElement;
  for (const [key, value] of Object.entries(colors.light)) {
    style.setProperty('--theme-light-' + key, value);
  }
  for (const [key, value] of Object.entries(colors.dark)) {
    style.setProperty('--theme-dark-' + key, value);
  }
  writeStorage('theme', name);
  return t('themeChanged', { name });
};

export const mode = async (args: string[]) => {
  if (!args.length) return usage('mode');
  const name = args[0].toLowerCase();
  if (!['light', 'dark', 'auto'].includes(name)) {
    return t('modeInvalid', { name: escapeHtml(args[0]) });
  }
  // The script in layout.tsx keeps auto up to date when the system changes.
  const dark =
    name === 'auto'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : name === 'dark';
  document.documentElement.classList.toggle('dark', dark);
  writeStorage('mode', name);
  return t('modeChanged', { name });
};

export const zulal = async () => `<div class="text-red-500 dark:text-red-400">
  <pre class="m-0 p-0 leading-tight">   ****     ****
  ******   ******
 ******** ********
 *****************
  ***************
   *************
    ***********
     *********
      *******
       *****
        ***
         *</pre>
  <p class="mt-2 mb-0 font-bold text-lg">Zülal'im, hayatımın anlamı, seni çok seviyorum! ❤️</p>
</div>`;

export const coffee =
  async () => `<div class="text-yellow-700 dark:text-yellow-400">
  <pre>
      )  (
     (   ) )
      ) ( (
    _______)_
 .-'---------|  
( C|/\\/\\/\\/\\/|
 '-./\\/\\/\\/\\/|
   '_________'
    '-------'
</pre><p class="mt-2 italic">${t('coffee')}</p></div>`;

export const banner = () => `<pre class="overflow-x-auto">
 █████╗ ███╗   ██╗██╗██╗      ██████╗ █████╗ ███╗   ██╗    ██╗██████╗ ███████╗ █████╗ ██╗      █████╗ ██╗     ██╗
██╔══██╗████╗  ██║██║██║     ██╔════╝██╔══██╗████╗  ██║    ██║██╔══██╗██╔════╝██╔══██╗██║     ██╔══██╗██║     ██║ 
███████║██╔██╗ ██║██║██║     ██║     ███████║██╔██╗ ██║    ██║██████╔╝███████╗███████║██║     ███████║██║     ██║
██╔══██║██║╚██╗██║██║██║     ██║     ██╔══██║██║╚██╗██║    ██║██╔═══╝ ╚════██║██╔══██║██║     ██╔══██║██║     ██║
██║  ██║██║ ╚████║██║███████╗╚██████╗██║  ██║██║ ╚████║    ██║██║     ███████║██║  ██║███████╗██║  ██║███████╗██║ 
╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝╚══════╝ ╚═════╝╚═╝  ╚═╝╚═╝  ╚═══╝    ╚═╝╚═╝     ╚══════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝╚═╝</pre>
${t('banner', {
  link: `<u><a class="text-light-blue dark:text-dark-blue underline" href="${config.repo}" target="_blank">${t('here')}</a></u>`,
})}`;
