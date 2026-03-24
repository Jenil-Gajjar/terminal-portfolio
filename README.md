# Terminal-Style Developer Portfolio

A sleek, fast, and interactive terminal-style developer portfolio built with React 18, TypeScript, and Styled-Components. Navigate through my work, skills, and experience entirely through a browser-based CLI.

---

## 🚀 Live Demo
[Coming Soon...]

---

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Styled-Components (Only)
- **State Management**: React Context API
- **Language**: TypeScript (Strict Mode)
- **Testing**: Vitest + React Testing Library

---

## 💻 Commands

Type these commands to explore the portfolio:

| Command | Description |
| :--- | :--- |
| `about` | Short bio and introduction |
| `projects` | List of projects with tech stack + links |
| `skills` | Technical skills grouped by category |
| `experience` | Work history in reverse chronological order |
| `contact` | Email, GitHub, LinkedIn |
| `resume` | Opens resume PDF in new tab |
| `theme <name>` | Switch theme: `dark` (default), `light`, `ubuntu` |
| `help` | Show all available commands |
| `clear` | Clear the terminal output |

---

## ⚙️ Project Structure

```text
terminal-portfolio/
├── src/
│   ├── components/   # UI components (Terminal, Input, Output, etc.)
│   ├── commands/     # Command logic (one file per command)
│   ├── context/      # Global state (Theme, History)
│   ├── data/         # Portfolio content (Edit here only!)
│   ├── styles/       # Global styles and theme definitions
│   ├── types/        # TypeScript interfaces
│   └── utils/        # Command parser and history manager
├── public/           # Static assets
└── AGENTS.md         # Source of truth for AI agents
```

---

## 🛠️ Local Development

### Prerequisites
- Node.js >= 18
- npm >= 9

### Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run dev server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Run tests**:
   ```bash
   npm run test
   ```

---

## 🎨 Themes

Change the look and feel with the `theme` command:
- `theme dark` (Default)
- `theme light`
- `theme ubuntu`

---

## 📄 License
MIT © Jenil
