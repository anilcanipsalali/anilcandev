import type { Lang } from './i18n';

type CommandInfo = Record<Lang, string> & { usage?: string };

export const commandInfo: Record<string, CommandInfo> = {
  about: { en: 'Short bio.', tr: 'Kısa tanıtım.' },
  ascii: {
    usage: 'ascii <text>',
    en: 'Draws text as ASCII art.',
    tr: 'Yazıyı ASCII harflerle çizer.',
  },
  banner: {
    en: 'Shows the welcome screen.',
    tr: 'Karşılama ekranını gösterir.',
  },
  cat: {
    usage: 'cat <file>',
    en: 'Prints a file. Example: cat about.md',
    tr: 'Bir dosyayı yazdırır. Örnek: cat about.md',
  },
  cd: {
    usage: 'cd [folder]',
    en: 'Changes the folder. Without a folder it goes home.',
    tr: 'Klasör değiştirir. Klasör yazılmazsa ana klasöre döner.',
  },
  clear: { en: 'Clears the terminal.', tr: 'Terminali temizler.' },
  cls: { en: 'Same as clear.', tr: 'clear ile aynıdır.' },
  coffee: { en: 'Serves a cup of coffee.', tr: 'Bir fincan kahve ikram eder.' },
  date: { en: 'Shows the date and time.', tr: 'Tarihi ve saati gösterir.' },
  echo: { usage: 'echo <text>', en: 'Prints text.', tr: 'Yazıyı yazdırır.' },
  email: { en: 'Opens your mail client.', tr: 'E-posta uygulamanızı açar.' },
  github: { en: 'Opens my GitHub profile.', tr: 'GitHub profilimi açar.' },
  google: {
    usage: 'google <query>',
    en: 'Searches Google.',
    tr: "Google'da arar.",
  },
  help: {
    usage: 'help [command]',
    en: 'Lists all commands or explains one.',
    tr: 'Bütün komutları listeler ya da birini açıklar.',
  },
  history: {
    usage: 'history [-c]',
    en: 'Lists previous commands. -c deletes them. They are kept only in your browser.',
    tr: 'Önceki komutları listeler. -c hepsini siler. Yalnızca tarayıcınızda tutulurlar.',
  },
  lang: {
    usage: 'lang <en|tr>',
    en: 'Changes the language.',
    tr: 'Dili değiştirir.',
  },
  linkedin: {
    en: 'Opens my LinkedIn profile.',
    tr: 'LinkedIn profilimi açar.',
  },
  ls: {
    usage: 'ls [folder]',
    en: 'Lists files and folders.',
    tr: 'Dosyaları ve klasörleri listeler.',
  },
  mode: {
    usage: 'mode <light|dark|auto>',
    en: 'Switches between light and dark. auto follows your system.',
    tr: 'Açık ve koyu görünüm arasında geçer. auto sisteminizi izler.',
  },
  projects: {
    en: 'Lists my public GitHub repositories.',
    tr: 'Herkese açık GitHub depolarımı listeler.',
  },
  pwd: { en: 'Shows the current folder.', tr: 'Bulunulan klasörü gösterir.' },
  quote: { en: 'Shows a random quote.', tr: 'Rastgele bir alıntı gösterir.' },
  repo: { en: 'Opens my repositories.', tr: 'Depolarımı açar.' },
  resume: { en: 'Opens my resume.', tr: 'Özgeçmişimi açar.' },
  share: {
    usage: 'share <command>',
    en: 'Creates a link that runs a command. Example: share projects',
    tr: 'Bir komutu çalıştıran bağlantı oluşturur. Örnek: share projects',
  },
  sumfetch: { en: 'Displays a summary.', tr: 'Özet gösterir.' },
  theme: {
    usage: 'theme <name>',
    en: 'Changes the color theme.',
    tr: 'Renk temasını değiştirir.',
  },
  weather: {
    usage: 'weather <city>',
    en: 'Shows the weather for a city. Example: weather london',
    tr: 'Bir şehrin hava durumunu gösterir. Örnek: weather istanbul',
  },
  whoami: { en: 'Shows the current user.', tr: 'Kullanıcı adını gösterir.' },
  zulal: { en: 'A special message.', tr: 'Özel bir mesaj.' },
};
