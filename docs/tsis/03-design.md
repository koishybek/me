# T3 · Software design and UML

Editable sources: `docs/tsis/diagrams/*.mmd` (Mermaid) and `docs/tsis/wireframes/wireframes.html`.
PNG exports next to them were rendered from those sources.

## 3.1 Sitemap

![Sitemap](diagrams/sitemap.png)

Every page exists in Kazakh, Russian and English **at the same URL**; the language is a property of the visitor, not of
the address (design decision D2).

## 3.2 Low-fidelity wireframes

| Desktop | Phone |
|---|---|
| ![Desktop home](wireframes/desktop-home.png) | ![Phone home](wireframes/mobile-home.png) |
| ![Desktop case page](wireframes/desktop-case.png) | ![Phone menu](wireframes/mobile-menu.png) |

## 3.3 UML

**Sequence diagram** — switching the language and signing the guestbook (`diagrams/sequence-language-and-guestbook.mmd`):

![Sequence diagram](diagrams/sequence-language-and-guestbook.png)

**Component diagram** (`diagrams/components.mmd`):

![Component diagram](diagrams/components.png)

## 3.4 Architecture

- **Rendering.** TanStack Start renders every page on the server (Vercel, Node) and hydrates it in the browser. The
  server decides the language before rendering, so the first paint is already in the right language and the client
  does not repaint after hydration.
- **Pages and components.** One file per URL in `src/routes/`: `index` (home: Stage, WorkSection, Contacts),
  `work.index` (ProjectList with filters), `work.$slug` (case study), `guestbook`, `privacy`, and `__root` (HTML shell,
  page metadata, 404 and error screens, cookie notice, "Discuss a project" provider). Shared parts: `SiteHeader`,
  `SiteFooter`, `ExperienceSheet` (details dialog), `DiscussSheet` (contact form dialog), `Guestbook`, `CookieNotice`.
- **Navigation.** A fixed header on every page: wordmark (home), four section links (About, Experience, Work,
  Contacts) from 1024 px, a "Menu" button below that, the language switch and "Discuss a project". The home page is a
  scroll-driven timeline: each scroll step moves to the next chapter, with side dots and the dates at the bottom.
  Inner pages have a footer with contacts, guestbook and privacy links.
- **Language switching.** `lib/locale.ts` resolves the language in this order: the `lang` cookie → the browser's
  `Accept-Language` (Kazakh → kk, Russian and neighbouring languages → ru, everything else → en). The header switch
  writes the cookie for a year and reloads the same URL. `<html lang>`, the title, description and Open Graph tags all
  come from the same dictionary.
- **Storage.** Content is TypeScript data in `src/data/*` compiled into the bundle — no database for content. The only
  server-side storage is the guestbook table in Supabase Postgres, written with the public anon key and protected by
  row-level security (insert only with valid lengths, select only approved notes). In the browser: the `lang` cookie
  and two localStorage keys (`gb:last` for the one-note-per-minute limit, `cookie-notice`).

## 3.5 Design decisions and trade-offs

| ID | Decision | Alternatives | Trade-off accepted |
|---|---|---|---|
| D1 | **Content as typed data** in `src/data/*` with `Localized<T> = { en; ru; kk }` | Headless CMS; JSON files; i18n library with key files | No editing without a code change, but a missing translation is a compile error, everything is versioned in Git and there is no extra service to secure or pay for. |
| D2 | **One URL per page, language from a cookie / browser** | `/kk/…`, `/ru/…` prefixes with `hreflang` | Shared links always work and switching never loses the page, but search engines index only the English version. For a personal site found through direct links this is acceptable. |
| D3 | **Server-side rendering on Vercel** instead of a static export on InfinityFree | Static build uploaded via FTP to InfinityFree, as the brief suggests | Correct language and metadata in the first HTML (no flash, correct link previews), HTTPS with HSTS and deploys from Git, on Vercel's free plan; the cost is a deviation from the brief, declared in T1 and T8. |
| D4 | **Contact form hands off to Telegram** instead of storing requests | Store requests in the database and email them | Nothing personal is stored on my side and no email service is needed; the visitor must have Telegram. |
| D5 | **Scroll-driven timeline with one "head" per chapter** | A classic one-column CV page | Memorable and original; more complex on small phones, so the first screen hides the second intro paragraph below 768 px and shrinks the heads on short screens. |

## 3.6 Reuse

Reused components and their licenses are listed in `02-content-and-privacy.md` §2.2: React, TanStack, Tailwind CSS,
motion, Supabase JS (MIT), Playwright (Apache-2.0), axe-core (MPL-2.0), the Onest font (OFL 1.1). The repository
started from Lovable's TanStack Start template. Icons are drawn as inline SVG; brand marks are used only as links.
