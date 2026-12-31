import {
  getAscii,
  getProjects,
  getQuote,
  getWeather,
  type Project,
} from '../api';
import { escapeHtml } from '../escapeHtml';
import { t } from '../i18n';
import { usage } from '../usage';

const pre = (text: string) =>
  `<pre class="overflow-x-auto">${escapeHtml(text)}</pre>`;

const describe = (project: Project) => {
  const details = [
    project.language,
    `★ ${project.stars}`,
    project.fork && 'fork',
    project.updated,
  ];
  const lines = [
    `<a class="text-light-blue dark:text-dark-blue underline" href="${escapeHtml(project.url)}" target="_blank">${escapeHtml(project.name)}</a>  <span class="text-light-gray dark:text-dark-gray">${escapeHtml(details.filter(Boolean).join(' · '))}</span>`,
  ];
  if (project.description) lines.push(`  ${escapeHtml(project.description)}`);
  return lines.join('\n');
};

export const projects = async (args: string[], signal?: AbortSignal) => {
  const list = await getProjects(signal);
  return list.map(describe).join('\n') || t('noProjects');
};

export const quote = async (args: string[], signal?: AbortSignal) =>
  escapeHtml((await getQuote(signal)).quote);

export const weather = async (args: string[], signal?: AbortSignal) =>
  args.length
    ? pre(await getWeather(args.join(' '), signal))
    : usage('weather');

export const ascii = async (args: string[], signal?: AbortSignal) =>
  args.length ? pre(await getAscii(args.join(' '), signal)) : usage('ascii');
