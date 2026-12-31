import { readStorage, writeStorage } from './storage';

export const languages = ['en', 'tr'] as const;
export type Lang = (typeof languages)[number];

const messages = {
  notFound: {
    en: "shell: command not found: {name}. Try 'help' to get started.",
    tr: "shell: komut bulunamadı: {name}. Başlamak için 'help' yazın.",
  },
  didYouMean: {
    en: "Did you mean '{name}'?",
    tr: "Bunu mu demek istediniz: '{name}'?",
  },
  unknownError: { en: 'unknown error', tr: 'bilinmeyen hata' },
  requestFailed: {
    en: '{service} did not respond as expected ({status}).',
    tr: '{service} beklenen yanıtı vermedi ({status}).',
  },
  usage: { en: 'Usage: {usage}', tr: 'Kullanım: {usage}' },
  help: {
    en: `Welcome! Here are all the available commands:

{commands}

[Tab]: Trigger completion.
[Up] / [Down]: Browse previous commands.
[Ctrl+R]: Search previous commands.
[Ctrl+C]: Cancel the running command.
[Ctrl+L] /clear /cls: Clear terminal.

Type 'help [command]' to learn more about a command.
Type 'sumfetch' to display summary.
`,
    tr: `Hoş geldiniz! Kullanılabilir komutlar:

{commands}

[Tab]: Komutu tamamlar.
[Yukarı] / [Aşağı]: Önceki komutlarda gezinir.
[Ctrl+R]: Önceki komutlarda arar.
[Ctrl+C]: Çalışan komutu iptal eder.
[Ctrl+L] /clear /cls: Terminali temizler.

Bir komutu tanımak için 'help [komut]' yazın.
Özet için 'sumfetch' yazın.
`,
  },
  helpUnknown: {
    en: "help: no such command: {name}. Type 'help' to list all commands.",
    tr: "help: böyle bir komut yok: {name}. Hepsini görmek için 'help' yazın.",
  },
  banner: {
    en: `Type 'help' to see the list of available commands.
Type 'sumfetch' to display summary.
Type 'repo' or click {link} for the Github repository.
Türkçe için 'lang tr' yazın.
`,
    tr: `Komut listesi için 'help' yazın.
Özet için 'sumfetch' yazın.
Github deposu için 'repo' yazın ya da {link} tıklayın.
Type 'lang en' for English.
`,
  },
  here: { en: 'here', tr: 'buraya' },
  aboutHints: {
    en: `Type 'sumfetch' for a short summary.
Type 'resume' to view my full resume.`,
    tr: `Kısa özet için 'sumfetch' yazın.
Özgeçmişimin tamamı için 'resume' yazın.`,
  },
  summary: { en: 'Summary', tr: 'Özet' },
  experience: { en: 'Experience', tr: 'Deneyim' },
  education: { en: 'Education', tr: 'Eğitim' },
  about: { en: 'ABOUT', tr: 'HAKKIMDA' },
  contact: { en: 'CONTACT', tr: 'İLETİŞİM' },
  resume: { en: 'Resume', tr: 'Özgeçmiş' },
  repository: { en: 'Github Repository', tr: 'Github Deposu' },
  opening: { en: 'Opening {name}...', tr: '{name} açılıyor...' },
  searching: {
    en: 'Searching google for {query}...',
    tr: "Google'da aranıyor: {query}...",
  },
  coffee: {
    en: 'A nice hot cup of coffee... Enjoy! ☕',
    tr: 'Sıcacık bir fincan kahve... Afiyet olsun! ☕',
  },
  availableThemes: {
    en: 'Available themes: {themes}',
    tr: 'Kullanılabilir temalar: {themes}',
  },
  themeNotFound: {
    en: "Theme '{name}' not found.",
    tr: "'{name}' teması bulunamadı.",
  },
  themeChanged: {
    en: "Theme successfully changed to '{name}'.",
    tr: "Tema '{name}' olarak değiştirildi.",
  },
  modeChanged: {
    en: 'Mode successfully changed to {name}.',
    tr: 'Mod {name} olarak değiştirildi.',
  },
  modeInvalid: {
    en: "Invalid mode '{name}'. Please specify 'light', 'dark' or 'auto'.",
    tr: "Geçersiz mod: '{name}'. 'light', 'dark' ya da 'auto' yazın.",
  },
  langChanged: {
    en: 'Language changed to English.',
    tr: 'Dil Türkçe olarak değiştirildi.',
  },
  langInvalid: {
    en: "Unknown language '{name}'. Please specify 'en' or 'tr'.",
    tr: "Bilinmeyen dil: '{name}'. 'en' ya da 'tr' yazın.",
  },
  noSuchDirectory: {
    en: 'no such directory: {path}. Unfortunately, I cannot afford more directories. If you want to help, you can hire me :).',
    tr: 'böyle bir klasör yok: {path}. Ne yazık ki daha fazla klasöre bütçem yetmiyor. Yardım etmek isterseniz beni işe alabilirsiniz :).',
  },
  noSuchFile: {
    en: 'no such file or directory: {path}',
    tr: 'böyle bir dosya ya da klasör yok: {path}',
  },
  notADirectory: {
    en: 'not a directory: {path}',
    tr: 'klasör değil: {path}',
  },
  isADirectory: {
    en: '{path} is a directory',
    tr: '{path} bir klasör',
  },
  historyCleared: {
    en: 'Command history cleared.',
    tr: 'Komut geçmişi silindi.',
  },
  notShareable: {
    en: "'{name}' cannot be shared. Commands you can share: {commands}",
    tr: "'{name}' paylaşılamaz. Paylaşılabilen komutlar: {commands}",
  },
  shareLink: {
    en: 'Anyone who opens this link runs the command:',
    tr: 'Bu bağlantıyı açan herkes komutu çalıştırır:',
  },
  noProjects: { en: 'No projects yet.', tr: 'Henüz proje yok.' },
  running: { en: 'running', tr: 'çalışıyor' },
} as const;

export const getLang = (): Lang => (readStorage('lang') === 'tr' ? 'tr' : 'en');

export const setLang = (lang: Lang) => {
  writeStorage('lang', lang);
  document.documentElement.lang = lang;
};

// Values are inserted as they are, escape untrusted ones before passing them.
export const t = (
  key: keyof typeof messages,
  values: Record<string, string | number> = {},
): string =>
  messages[key][getLang()].replace(/\{(\w+)\}/g, (match, name) =>
    String(values[name] ?? match),
  );
