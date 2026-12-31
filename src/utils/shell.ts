import * as bin from './bin';
import { calculate } from './calculate';
import { commandNames } from './commandExists';
import { escapeHtml } from './escapeHtml';
import { t } from './i18n';
import { suggest } from './suggest';

type BinCommand = (
  args: string[],
  signal?: AbortSignal,
) => string | Promise<string>;

const notFound = (name: string) => {
  const message = t('notFound', { name: escapeHtml(name) });
  const closest = suggest(name, commandNames());
  return closest
    ? `${message}\n${t('didYouMean', { name: closest })}`
    : message;
};

// Returns the output as HTML, or null when the screen should be cleared.
export const execute = async (
  command: string,
  signal?: AbortSignal,
): Promise<string | null> => {
  const [typedName, ...args] = command.trim().split(/\s+/);
  const name = typedName.toLowerCase();

  if (name === '') return '';
  if (name === 'clear' || name === 'cls') return null;

  if (Object.hasOwn(bin, name)) {
    try {
      const run = (bin as unknown as Record<string, BinCommand>)[name];
      return await run(args, signal);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : t('unknownError');
      return escapeHtml(`${name}: ${message}`);
    }
  }

  const result = calculate(command);
  return result === null ? notFound(name) : String(result);
};
