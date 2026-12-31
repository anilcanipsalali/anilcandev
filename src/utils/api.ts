import { getLang, t } from './i18n';

export interface Project {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  fork: boolean;
  updated: string;
}

const failure = (service: string, status: number) =>
  new Error(t('requestFailed', { service, status }));

export const getProjects = async (signal?: AbortSignal): Promise<Project[]> => {
  const res = await fetch('/api/projects', { signal });
  if (!res.ok) throw failure('GitHub', res.status);
  return res.json();
};

export const getWeather = async (
  city: string,
  signal?: AbortSignal,
): Promise<string> => {
  const lang = getLang() === 'en' ? '' : `&lang=${getLang()}`;
  const res = await fetch(
    `https://wttr.in/${encodeURIComponent(city)}?ATm${lang}`,
    { signal },
  );
  if (!res.ok) throw failure('wttr.in', res.status);
  return res.text();
};

export const getAscii = async (
  text: string,
  signal?: AbortSignal,
): Promise<string> => {
  const res = await fetch(`/api/ascii?text=${encodeURIComponent(text)}`, {
    signal,
  });
  const body = await res.text();
  if (!res.ok) throw new Error(body);
  return body;
};

export const getQuote = async (
  signal?: AbortSignal,
): Promise<{ quote: string }> => {
  const res = await fetch('/api/quote', { signal });
  if (!res.ok) throw failure('ZenQuotes', res.status);
  return res.json();
};
