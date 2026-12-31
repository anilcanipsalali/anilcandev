<div align="center">

# anilcandev

**A terminal-themed personal portfolio website built with Next.js 15 & React 19.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Live Site](https://anilcan.dev) · [GitHub](https://github.com/anilcanipsalali)

</div>

---

## Overview

`anilcandev` is a browser-based terminal emulator that serves as my personal portfolio. Instead of a traditional layout, visitors interact with the site through terminal commands — asking for my bio, projects, resume, and more.

## Features

- **Terminal UI** — fully functional command-line interface in the browser
- **Command history** — browse past commands with ↑ / ↓, search them with `Ctrl+R`; kept in the visitor's browser
- **Shareable commands** — `https://anilcan.dev/?cmd=projects` opens the site and runs the command
- **File system** — look around with `ls`, `cd`, `cat` and `pwd`
- **English and Turkish** — switch with `lang en` / `lang tr`
- **Typo help** — unknown commands suggest the closest match
- **Tab completion** — auto-complete commands, options and paths with `Tab`
- **Keyboard shortcuts** — `Ctrl+L` to clear, `Ctrl+C` to cancel a running command
- **GitHub integration** — project list with details from the GitHub API, cached for an hour
- **Weather** — real-time weather for any city via `wttr.in`
- **Quotes** — random inspirational quotes via a server-side proxy
- **Theme system** — switch multiple color themes on the fly dynamically (Nord, Dracula, Gruvbox, Monokai, Solarized…)
- **Inline Calculator** — automatically calculate simple math expressions (e.g. `10 * 5`)
- **Ascii Art** — generate beautiful ascii art from text on the fly
- **Dark/Light mode** — dark by default, switch with `mode light` / `mode dark`, or follow the system with `mode auto`
- **Search and link previews** — preview image, sitemap, and a readable page without JavaScript
- **Responsive** — works on mobile and desktop
- **Docker-ready** — multi-stage optimized production image

## Available Commands

| Command | Description |
|---|---|
| `help [command]` | List all commands or explain one |
| `about` | Short bio |
| `sumfetch` | Display summary (neofetch-style) |
| `projects` | List public GitHub repositories |
| `resume` | Open resume / LinkedIn |
| `email` | Open mail client |
| `github` | Open GitHub profile |
| `linkedin` | Open LinkedIn profile |
| `google <query>` | Search Google |
| `weather <city>` | Show weather for a city |
| `theme <name>` | Change the current theme dynamically |
| `mode <light\|dark\|auto>` | Switch between light and dark mode, `auto` follows the system |
| `lang <en\|tr>` | Change the language |
| `ascii <text>` | Generate ascii art from text |
| `quote` | Display a random quote |
| `whoami` | Display current user |
| `echo <text>` | Print text |
| `ls [folder]` | List files and folders |
| `cd [folder]` | Change folder |
| `cat <file>` | Print a file |
| `pwd` | Show the current folder |
| `history [-c]` | List or delete previous commands |
| `share <command>` | Create a link that runs a command |
| `date` | Show current date/time |
| `repo` | Open this repository |
| `clear` / `cls` | Clear the terminal |

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| UI Library | [React 19](https://react.dev/) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) |
| Linting | ESLint 9 (flat config) |
| Formatting | Prettier 3 |
| Container | Docker (node:22-alpine, multi-stage) |

## Getting Started

### Prerequisites

- Node.js `>=20`
- npm `>=10`

### Installation

```bash
# Clone the repository
git clone https://github.com/anilcanipsalali/anilcandev.git
cd anilcandev

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Tests

```bash
npm test
```

### Configuration

All personal information is managed through [`config.json`](./config.json):

```jsonc
{
  "title": "anilcandev",
  "url": "https://yoursite.com",
  "name": "Your Name",
  "ps1_username": "guest",
  "ps1_hostname": "yoursite",
  "email": "you@example.com",
  "resume_url": "https://...",
  "repo": "https://github.com/yourusername",
  "social": {
    "github": "yourusername",
    "linkedin": "yourusername"
  },
  "colors": { ... }   // theme colors
}
```

### Themes

Additional themes are available in [`themes.json`](./themes.json):
`default` · `gruvbox` · `dracula` · `monokai` · `mocha` · `solarized` · `paraiso` · `nord` · `catppuccin` · `tokyonight` · `synthwave` · `github` · `monochrome` · `vercel` · `rose-pine` · `cyberpunk`

You can change themes instantly by typing `theme <name>` (e.g. `theme cyberpunk`) in the terminal. You can also manually switch between dark and light modes using `mode dark` or `mode light`. The selections are automatically saved to your browser's local storage.

## Docker

```bash
# Build
docker build -t anilcandev .

# Run
docker run -p 3000:3000 anilcandev
```

Or with Docker Compose:

```bash
docker-compose up
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── ascii/        # ASCII art, drawn locally with figlet (GET /api/ascii)
│   │   │   └── route.ts
│   │   ├── projects/     # Cached GitHub project list (GET /api/projects)
│   │   │   └── route.ts
│   │   └── quote/        # Server-side quote proxy (GET /api/quote)
│   │       └── route.ts
│   ├── layout.tsx        # Root layout, metadata, global CSS
│   ├── page.tsx          # Main terminal page ('use client')
│   ├── opengraph-image.tsx # Link preview image
│   ├── sitemap.ts        # /sitemap.xml
│   └── not-found.tsx     # 404 redirect
├── components/
│   ├── Ps1.tsx           # Prompt display (user@host:$)
│   ├── input.tsx         # Terminal input with keyboard handling
│   └── history/
│       ├── History.tsx   # Rendered command history
│       ├── CommandLine.tsx # Prompt with the command that was run
│       ├── useTerminal.ts # Runs and cancels commands, keeps the output
│       └── interface.ts  # History type definition
├── utils/
│   ├── api.ts            # API calls (projects, weather, quotes, ascii)
│   ├── i18n.ts           # English and Turkish texts
│   ├── profile.ts        # Bio in both languages
│   ├── filesystem.ts     # Files shown by ls, cd and cat
│   ├── commandInfo.ts    # Command descriptions for help
│   ├── commandLog.ts     # Saved command history
│   ├── shareLink.ts      # Commands a link may run
│   ├── shell.ts          # Command dispatcher
│   ├── commandExists.ts  # Command validation
│   ├── calculate.ts      # Inline calculator
│   ├── escapeHtml.ts     # Escapes untrusted text before rendering
│   ├── tabCompletion.ts  # Tab autocomplete logic
│   └── bin/
│       ├── commands.ts   # Built-in commands
│       ├── api_commands.ts # API-backed commands
│       ├── file_commands.ts # ls, cd, cat, pwd
│       ├── sumfetch.ts   # Summary display
│       └── index.ts      # Re-exports
└── styles/
    └── global.css        # Global styles + Tailwind directives
```

## License

[MIT](./LICENSE) © [Anılcan İpsalalı](https://anilcan.dev)
