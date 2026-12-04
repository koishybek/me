# koishybek.me — personal website of Olzhas Koishybek

Live: **https://koishybek.me** · Repository: https://github.com/koishybek/me · Languages: Kazakh, Russian, English
Course: Software Engineering, TSIS #01 (KBTU) · release `v1.0-tsis01`

A personal site that introduces me — education (KBTU, NIS Karaganda, FLEX), work, hackathons,
47 projects with case studies — and lets people reach me without exposing private data.
The home page is a scroll-driven timeline: every chapter of my life has its own "head".

Engineering documentation for the course (requirements, design, UML, tests, AI workflow,
launch evidence) is in [`docs/tsis/`](docs/tsis/).

## Stack

| Layer | Choice |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) (React 19, server-side rendering, file-based routes) |
| Styling | Tailwind CSS 4 + a small `src/styles.css` for the stage animation |
| Motion | `motion` (Framer Motion) |
| Data | Plain TypeScript modules in `src/data/` — no CMS |
| Guestbook storage | Supabase Postgres with row-level security |
| Hosting | Vercel free plan (HTTPS, HSTS), auto-deploy from `main` — custom domain koishybek.me |
| Built with | Lovable (first version); Claude Code, Claude Opus 5.5 (TSIS #01 iteration) — see `docs/tsis/04-implementation.md` |

## Run it

Requires [Bun](https://bun.sh) 1.3+ (or Node 24 with npm).

```sh
git clone https://github.com/koishybek/me.git && cd me
bun install
bun run dev          # http://localhost:5173 (vite dev server)
bun run build        # production build (SSR + client)
bun run lint         # ESLint (known: prefer-const in the Lovable-managed previewAuthStorage.ts)
npx tsc --noEmit     # type check — must report 0 errors
bun run test:e2e     # Playwright end-to-end tests against https://koishybek.me
BASE_URL=http://localhost:5173 bun run test:e2e   # …or against the dev server
```

First run of the tests needs the browsers: `bunx playwright install chromium firefox webkit`.
Last run on the live site: 202 passed, 0 failed (`docs/tsis/evidence/e2e-run.txt`).

Environment: `.env` holds only the Supabase **publishable** (anon) key and project URL, which
are public by design and protected by row-level security. No secret keys are used or stored.

## Structure

```
src/
  routes/          one file per URL: index (home), work.index, work.$slug, guestbook, privacy, __root
  components/      SiteHeader, SiteFooter, home/* (Stage, ExperienceSheet, WorkSection, Contacts),
                   discuss/* (contact form), Guestbook, CookieNotice, icons
  data/            all copy, in kk/ru/en: ui.ts (interface strings + page metadata), site.ts,
                   timeline.ts (experience + education + courses), projects.ts, case-bodies.ts, privacy.ts
  lib/locale.ts    language detection (cookie → Accept-Language) and switching
public/            images (heads, project shots), self-hosted fonts, CV, robots.txt, sitemap.xml
drizzle/           guestbook table + RLS policies (SQL)
tests/e2e/         Playwright tests (navigation, 3 languages, responsive, links, forms, a11y, deployed checks)
docs/tsis/         course documentation; docs/tsis/diagrams/*.mmd are the editable UML sources
```

## Languages

Every visible string lives in `src/data/*` as `{ en, ru, kk }`. The type `Localized<T>` requires all
three, so a missing translation is a compile error. The language comes from the `lang` cookie,
otherwise from the browser's `Accept-Language`; the header switch (KZ / RU / EN) sets the cookie and
reloads the same URL. `<html lang>` and all page titles, descriptions and Open Graph tags follow it.

## Editing content

- A new project: add it to `src/data/projects.ts` (with `oneLiner`, `oneLinerRu`, `oneLinerKk`) and its
  case study to `src/data/case-bodies.ts` (`en`, `ru`, `kk` paragraphs).
- Career or education: `src/data/timeline.ts`.
- Interface text: `src/data/ui.ts`.

## Privacy

No phone number, address, ID numbers, grades or documents are published. The site sets one
functional cookie (language) and uses no analytics. Details: https://koishybek.me/privacy

## Licenses

The code is © 2026 Olzhas Koishybek, all rights reserved. Third-party components keep their own
licenses: React, TanStack, Tailwind CSS, motion, Supabase JS, zod, clsx, tailwind-merge, Vite,
Playwright and axe-core (MIT / MPL-2.0 for axe-core); the Onest font (SIL Open Font License 1.1).
Brand marks (GitHub, Telegram, LinkedIn) are used only as links to my profiles. Full list with
sources: [`docs/tsis/02-content-and-privacy.md`](docs/tsis/02-content-and-privacy.md).

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
<!-- LOVABLE:END -->
