# Kancharla Lakshmi Vyshnavi — Terminal Portfolio

Minimal, terminal-style developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**, styled with `JetBrains Mono` and a flat dark green-black terminal palette.

## Prerequisites (macOS — Apple Silicon & Intel)

- **Node.js 20.9+** (Node.js 22 LTS recommended)
- **npm** (included with Node.js)

If Node.js is not yet on your Mac's `PATH`, either install Node.js LTS from [nodejs.org](https://nodejs.org/) or use Homebrew (`brew install node`). If using the local installation created at `~/.local/node/bin`, add it to your shell:

```bash
export PATH="$HOME/.local/node/bin:$PATH"
```

## Running Locally on macOS

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in Safari, Chrome, or Firefox.

## Production Build & Lint

```bash
# Check code quality
npm run lint

# Build for production
npm run build

# Run the production server locally
npm run start
```

## Project Structure

- `src/data/portfolio.ts` — Single source of truth for profile details, skills, featured projects, internships, education, certifications, and contact links.
- `src/app/globals.css` — Dark green terminal color tokens (`#0F1410`, `#151C16`, `#2C3A2E`, `#D7E4D8`, `#8FA592`, `#6EE787`, `#F2CC60`) and `.profile-image` circular styling.
- `src/components/ui/` — Original `Header.tsx`, `FloatingDock.tsx`, and `ScrollProgress.tsx`.
- `src/components/sections/` — Original section order: `Hero.tsx`, `About.tsx`, `Skills.tsx`, `Experience.tsx`, `Projects.tsx`, `Achievements.tsx`, and `Contact.tsx`.
- `public/images/vyshnavi.jpeg` — Profile photo rendered in a circular frame.
- `public/resume/Vyshnavi_Resume.pdf` — Downloadable resume PDF.
