# My Portfolio

Personal portfolio built with React, Vite, and TypeScript. Features SPA routing via `react-router-dom`, a responsive navbar, and reusable project cards—all with a clean, mobile-first layout.

## Features
- Pages: Home, About, Skills, Projects, Contact
- Responsive navbar with mobile menu
- Reusable project cards (data in `src/data/projects.ts`)
- Client-side routing via `react-router-dom`
- Lightweight styling in `src/index.css`

## Project structure
- `src/main.tsx` — app entry point and `BrowserRouter`
- `src/App.tsx` — base layout and routes
- `src/components/` — `Navbar`, `ProjectCard`, icons
- `src/pages/` — individual pages
- `src/data/projects.ts` — project card data
- `src/assets/` — static assets (e.g., `img/kucingkoding.jpg`)

## Run locally (VS Code)
1) Install dependencies: `npm install`
2) Start dev server: `npm run dev` and open the printed URL (default `http://localhost:5173`).
3) Production build: `npm run build`
4) Preview built app (optional): `npm run preview`

## Quick customization
- Update project data in `src/data/projects.ts`
- Tweak copy and colors in `src/index.css`
- Swap the navbar logo with another asset in `src/assets/`
