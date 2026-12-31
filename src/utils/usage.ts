import { commandInfo } from './commandInfo';
import { escapeHtml } from './escapeHtml';
import { getLang, t } from './i18n';

export const usage = (name: string): string => {
  const info = commandInfo[name];
  return escapeHtml(
    `${t('usage', { usage: info.usage ?? name })}\n${info[getLang()]}`,
  );
};
