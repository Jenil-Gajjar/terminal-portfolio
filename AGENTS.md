# AGENTS.md

> This file is the source of truth for any AI coding agent (Claude Code, Cursor, Copilot, etc.) working on this codebase.
> Read this fully before writing, editing, or reviewing any code.

---

## Project Overview

This is a terminal-style developer portfolio website built with React + TypeScript + Styled-Components.
There is no traditional UI — the entire portfolio is navigated through a browser-based CLI.
Visitors type commands to explore sections like `about`, `projects`, `skills`, `experience`, `contact`, and `resume`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Language | TypeScript (strict mode) |
| Styling | Styled-Components only |
| State | React Context API |
| Build | Vite |
| Testing | Vitest + React Testing Library |
| Deployment | Vercel / Netlify |

**No UI libraries.** No MUI, Chakra, Tailwind, or any component library. Styled-Components is the only styling tool.

---

## Project Structure

```
terminal-portfolio/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/          # UI components
│   │   ├── Terminal/        # Root terminal shell
│   │   ├── Input/           # Command input line with cursor
│   │   ├── Output/          # Rendered output history
│   │   └── CommandLine/     # Single command + response unit
│   │
│   ├── commands/            # One file per command
│   │   ├── about.tsx
│   │   ├── projects.tsx
│   │   ├── skills.tsx
│   │   ├── experience.tsx
│   │   ├── contact.tsx
│   │   ├── resume.tsx
│   │   ├── theme.tsx
│   │   ├── help.tsx
│   │   └── clear.ts
│   │
│   ├── context/             # Global state
│   │   ├── ThemeContext.tsx
│   │   └── HistoryContext.tsx
│   │
│   ├── data/                # Portfolio content — edit here only
│   │   ├── about.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── experience.ts
│   │
│   ├── types/               # All TypeScript interfaces
│   │   ├── command.types.ts
│   │   ├── theme.types.ts
│   │   └── portfolio.types.ts
│   │
│   ├── utils/
│   │   ├── commandParser.ts # Parses raw input → command + args
│   │   └── historyManager.ts# Arrow key command history logic
│   │
│   ├── styles/
│   │   ├── globalStyles.ts  # Styled-Components createGlobalStyle
│   │   └── themes.ts        # Theme definitions (dark, light, ubuntu)
│   │
│   ├── App.tsx
│   └── main.tsx
├── AGENTS.md                # ← You are here
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Core Concepts

### Command System

Every command is a function that returns `JSX.Element | string`.
Commands are registered in a central command map — not scattered across components.

```ts
// types/command.types.ts
export interface Command {
  name: string;
  description: string;
  usage?: string;
  execute: (args: string[]) => JSX.Element | string;
}

export type CommandMap = Record<string, Command>;
```

### Theme System

Three built-in themes: `dark` (default), `light`, `ubuntu`.
Active theme is stored in `localStorage` and applied via `ThemeContext`.
All color values live in `src/styles/themes.ts` — never hardcode hex values in components.

```ts
// types/theme.types.ts
export interface Theme {
  name: string;
  background: string;
  foreground: string;
  green: string;
  yellow: string;
  red: string;
  cyan: string;
  prompt: string;
  selection: string;
}
```

### Output History

Every command + its response is stored in `HistoryContext` as an array of `HistoryEntry`.
The terminal renders this array from top to bottom. `clear` wipes the array.

```ts
export interface HistoryEntry {
  id: string;
  command: string;
  output: JSX.Element | string;
  timestamp: number;
}
```

---

## Coding Rules — Follow These Exactly

### TypeScript
- Strict mode is ON. No `any`. No `as unknown as X` hacks.
- Every prop must have an interface. Every function must have typed params and return type.
- Use `type` for unions/primitives, `interface` for object shapes.

### Styling
- **Styled-Components only.** No inline `style={{}}`. No CSS files. No Tailwind classes.
- All theme colors accessed via `${({ theme }) => theme.green}` — never raw hex.
- Component-level styles live co-located with the component file.

### Components
- Functional components only. No class components.
- Each component gets its own folder: `ComponentName/index.tsx` + `ComponentName.styles.ts`.
- No business logic in components — extract to utils or hooks.

### Commands
- One file per command in `src/commands/`.
- Commands must not import from each other.
- All portfolio content must come from `src/data/` — never hardcode strings inside command files.

### Data
- `src/data/` is the only place to edit portfolio content.
- Export typed constants — not raw objects.

### File Naming
- Components: `PascalCase`
- Utils, hooks, data: `camelCase`
- Types: `*.types.ts`
- Styles: `*.styles.ts`

---

## Build Order (Strict — Do Not Skip Steps)

Agents must follow this order and wait for confirmation before moving to the next step:

1. **Core terminal shell** — `Terminal`, `Input`, `Output`, `CommandLine` components + basic layout
2. **Command parser + `help` command** — register the command map, parse raw input
3. **Theme system** — `ThemeContext`, `themes.ts`, `theme` command, localStorage persistence
4. **Section commands** — `about`, `projects`, `skills`, `experience`, `contact`, `resume`
5. **Power-user features** — Tab autocomplete, arrow key history, `clear` / Ctrl+L

> ⚠️ Do not generate more than one step at a time unless explicitly told to.

---

## Terminal Behavior Spec

| Feature | Behavior |
|---|---|
| Prompt | `jenil@portfolio:~$` |
| Unknown command | `command not found: <input>. Type 'help' to see available commands.` |
| Empty input | No output, just re-render prompt |
| `clear` / Ctrl+L | Wipes history array, shows fresh prompt |
| Arrow Up/Down | Cycle through command history |
| Tab | Autocomplete from registered command names |
| `theme <name>` | Switches theme, confirms with `Theme switched to <name> ✓` |
| `help` | Lists all commands with descriptions |

---

## Available Commands

| Command | Description |
|---|---|
| `about` | Short bio and introduction |
| `projects` | List of projects with tech stack + links |
| `skills` | Technical skills grouped by category |
| `experience` | Work history in reverse chronological order |
| `contact` | Email, GitHub, LinkedIn |
| `resume` | Opens resume PDF in new tab |
| `theme <name>` | Switch theme: `dark`, `light`, `ubuntu` |
| `help` | Show all commands |
| `clear` | Clear terminal output |

---

## What Agents Should NOT Do

- ❌ Do not use any CSS files or inline styles
- ❌ Do not install UI libraries
- ❌ Do not hardcode portfolio content inside components
- ❌ Do not skip TypeScript types
- ❌ Do not generate multiple build steps at once without confirmation
- ❌ Do not rename or restructure folders without asking first
- ❌ Do not add dependencies without listing them and asking for approval

---

## Environment

```bash
node >= 18
npm >= 9

# Install
npm install

# Dev server
npm run dev

# Build
npm run build

# Tests
npm run test
```

---

## Owner

**Jenil** — Full-Stack Software Engineer  
Stack: React + TypeScript + Styled-Components