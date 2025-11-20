# Sakec Marathon

Professional landing / marketing site built with React, Vite and Tailwind CSS.

This repository contains a fast, responsive single-page marketing site with modular React components, pre-built sections (Hero, Pricing, Gallery, Teams, Roadmap) and accessibility-minded structure. It is intended as a production-ready starter for event pages, product launches, or promotional microsites.

**Features:**

- Clean component-driven React UI.
- Built with Vite for fast development and production builds.
- Tailwind CSS utility-first styling.
- Client-side routing with `react-router-dom` for multi-page patterns.
- Responsive and accessible-ready sections (Hero, Pricing, Gallery, Teams, Roadmap).

**Tech stack:**

- React 19
- Vite
- Tailwind CSS
- react-router-dom
- ESLint for linting
- Yet Another React Lightbox for galleries

---

## Prerequisites

- Node.js (>= 18 recommended)
- npm, yarn, or pnpm

Windows PowerShell users can run the commands below directly in `pwsh.exe`.

## Quick start

Clone the repository:

```bash
git clone https://github.com/<your-username>/sakecmarathon.git
cd sakecmarathon
```

Install dependencies:

```bash
npm install
# or
pnpm install
# or
yarn install
```

Run the development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open http://localhost:5173 in your browser (Vite default) and start developing.

Build for production:

```bash
npm run build
# preview a production build locally
npm run preview
```

Lint the codebase:

```bash
npm run lint
```

---

## Project structure

Top-level layout (important files/directories):

- `index.html` — Vite entry HTML.
- `src/` — Application source files.
  - `main.jsx` — React app entry.
  - `App.jsx` — Application container and routes.
  - `components/` — Reusable UI components (Header, Footer, Hero, Pricing, Gallery, etc.).
  - `assets/` — Images, SVGs and static assets used by components.
  - `pages/` — Page-level components (Home, Teams).
- `public/` — Static files copied to build output.
- `package.json` — Scripts and dependencies.
- `vite.config.js` — Vite configuration.

This project organizes UI into small components and grouped section subfolders to make it easy to reuse and extend.

---
