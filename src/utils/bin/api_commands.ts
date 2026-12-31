import {getAscii, getProjects, getQuote, getWeather} from '../api';
import {escapeHtml} from '../escapeHtml';

interface GitHubRepo {
    name: string;
    html_url: string;
}

export const projects = async (args: string[]): Promise<string> => {
    const repos = await getProjects();
    return (repos as GitHubRepo[])
        .map(
            (repo) =>
                `${escapeHtml(repo.name)} - <a class="text-light-blue dark:text-dark-blue underline" href="${escapeHtml(repo.html_url)}" target="_blank">${escapeHtml(repo.html_url)}</a>`,
        )
        .join('\n');
};

export const quote = async (args: string[]): Promise<string> => {
    const data = await getQuote();
    return escapeHtml(data.quote);
};

export const weather = async (args: string[]): Promise<string> => {
    const city = args.join(' ');
    if (!city) {
        return 'Usage: weather [city]. Example: weather london';
    }
    return `<pre class="overflow-x-auto">${escapeHtml(await getWeather(city))}</pre>`;
};

export const ascii = async (args: string[]): Promise<string> => {
    if (args.length === 0) {
        return 'Usage: ascii [text]\nExample: ascii hello';
    }
    return `<pre class="overflow-x-auto">${escapeHtml(await getAscii(args.join(' ')))}</pre>`;
};
