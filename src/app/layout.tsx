import type { Metadata, Viewport } from 'next';
import '../styles/global.css';
import config from '../../config.json';
import themes from '../../themes.json';
import { links, profile } from '../utils/profile';

const title = `${config.name} – anilcan.dev`;
const description =
  'Anılcan İpsalalı – terminal-themed personal portfolio website.';

export const metadata: Metadata = {
  metadataBase: new URL(config.url),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: config.title,
    title,
    description,
  },
  twitter: { card: 'summary_large_image', title, description },
  icons: {
    icon: '/assets/favicon.ico',
    apple: '/assets/apple-icon.png',
    shortcut: '/assets/favicon-16x16.png',
  },
  manifest: '/assets/manifest.json',
};

export const viewport: Viewport = {
  initialScale: 1,
  width: 'device-width',
  maximumScale: 1,
};

// Runs before the first paint so the saved settings do not flicker in.
const settingsScript = `
try {
  const themes = ${JSON.stringify(themes)};
  const theme = themes[localStorage.getItem('theme')] || themes.default;
  const root = document.documentElement;
  for (const key in theme.light) {
    root.style.setProperty('--theme-light-' + key, theme.light[key]);
  }
  for (const key in theme.dark) {
    root.style.setProperty('--theme-dark-' + key, theme.dark[key]);
  }
  if (localStorage.getItem('lang') === 'tr') root.lang = 'tr';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const applyMode = () => {
    const mode = localStorage.getItem('mode') || 'dark';
    root.classList.toggle('dark', mode === 'auto' ? system.matches : mode === 'dark');
  };
  applyMode();
  system.addEventListener('change', applyMode);
} catch (e) {}
`;

const personData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: config.name,
  url: config.url,
  jobTitle: 'Midlevel Software Engineer',
  worksFor: { '@type': 'Organization', name: 'QNB Sigorta' },
  sameAs: [links.github, links.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { intro, summary, experience, education } = profile.en;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: settingsScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
        />
      </head>
      <body className="bg-light-background dark:bg-dark-background text-light-foreground dark:text-dark-foreground">
        {/* The terminal needs JavaScript, this is the page without it. */}
        <noscript>
          <div className="p-8 whitespace-pre-wrap">
            <h1 className="font-bold">{config.name}</h1>
            <p>{intro}</p>
            <h2 className="mt-4 font-bold">Summary</h2>
            <p>{summary}</p>
            <h2 className="mt-4 font-bold">Experience</h2>
            <p>{experience}</p>
            <h2 className="mt-4 font-bold">Education</h2>
            <p>{education}</p>
            <p>
              <a href={links.github}>GitHub</a> ·{' '}
              <a href={links.linkedin}>LinkedIn</a> ·{' '}
              <a href={links.email}>{config.email}</a>
            </p>
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
