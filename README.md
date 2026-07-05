# Ikjot Singh — Portfolio

Personal portfolio site for Ikjot Singh, AI Engineer. Built as a typography-led,
dark-themed single-page site presenting experience, projects, achievements,
skills, and contact info.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- React 19
- TypeScript
- Tailwind CSS v4 (CSS-based `@theme` configuration, no `tailwind.config.*`)
- [Motion](https://motion.dev/) for animation

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint
```

## Resume PDF

`public/resume.pdf` is **gitignored** and is not part of this repository. The
navbar's "Resume" link and any download button point at `/resume.pdf`, so for
that link to work you must manually place a `resume.pdf` file in `public/`
before running locally or deploying to production.

## Project structure

- `src/app/` — App Router pages, layout, global styles
- `src/components/` — shared UI (Navbar, Footer, and section components)
- `src/data/resume.ts` — typed, single source of truth for resume/profile
  content (experience, projects, skills, links, etc.)
