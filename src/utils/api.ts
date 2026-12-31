import config from '../../config.json';

export const getProjects = async () => {
  const res = await fetch(
    `https://api.github.com/users/${config.social.github}/repos?per_page=100&sort=updated`,
    { next: { revalidate: 3600 } },
  );
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
};

export const getWeather = async (city: string): Promise<string> => {
  const res = await fetch(
    `https://wttr.in/${encodeURIComponent(city)}?ATm`,
  );
  if (!res.ok) throw new Error(`Weather API error: ${res.status}`);
  return res.text();
};

export const getAscii = async (text: string): Promise<string> => {
  const res = await fetch(`/api/ascii?text=${encodeURIComponent(text)}`);
  const body = await res.text();
  if (!res.ok) throw new Error(body);
  return body;
};

export const getQuote = async (): Promise<{ quote: string }> => {
  const res = await fetch('/api/quote');
  if (!res.ok) throw new Error(`Quote API error: ${res.status}`);
  return res.json();
};
