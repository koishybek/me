# Instructions for AI coding agents

Read this before changing anything in this repository.

## Scope

Personal website of Olzhas Koishybek (KBTU student, AI / LLM engineer): https://koishybek.me.
It presents education, experience, projects and contacts in **Kazakh, Russian and English**.
Out of scope: accounts / login, payments, a CMS or admin panel, analytics or ad trackers,
publishing a phone number, home address, ID numbers, grades or documents.
Exception: `/crm` is Olzhas's private CRM (Russian only, noindex, password login checked by the
Convex backend in INSTA FACTORY, `convex/crm.ts`). It is not part of the public site and is not linked from it.
Exception: `/automation` is a Russian-only sales landing for business owners in Kazakhstan (copy in `src/data/automation.ts`). It is the one page that shows a phone number and a `wa.me` link (its single call to action); acceptance criterion 4 applies to every other page.

## Commands

```sh
bun install
bun run dev                 # local dev server on :5173
bun run build               # must succeed before any push
npx tsc --noEmit            # must report 0 errors
bun run lint                # known: prefer-const in Lovable-managed previewAuthStorage.ts
bun run test:e2e            # Playwright, defaults to the live site; BASE_URL=… to override
```

## Conventions

- Content is data: every visible string goes into `src/data/*` as `{ en, ru, kk }`
  (`Localized<T>` enforces all three). Never hard-code text in components, including
  `aria-label`s, page titles and validation messages.
- The English text is the source of truth; Russian and Kazakh are reviewed translations.
  Product and tech names stay in Latin. Kazakh uses the glossary in `docs/tsis/02-content-and-privacy.md`.
- Facts must be true. Claims about projects come from their code, README or commit history;
  education comes from the transcript (course names only — never grades).
- User input is rendered only as text (React escaping, `textContent`); never `dangerouslySetInnerHTML`.
- Keep the URL `/privacy` — Meta links to it for the AutomateMe Instagram app.
- Styling: Tailwind utility classes; shared tokens in `src/styles.css` (`--ink`, `--ink-2`, `--line`, `--chip`).
  Text contrast ≥ 4.5:1, buttons ≥ 3:1.
- Commits: one topic per commit, imperative subject that says what changed and why. Do not
  force-push or rewrite pushed history (the repo syncs with Lovable).

## Acceptance criteria (definition of done for any change)

1. `npx tsc --noEmit` → 0 errors, `bun run build` succeeds.
2. The change works in kk, ru and en, and `<html lang>` matches.
3. No horizontal scroll and first-screen buttons visible from 360×640 to 1920×1080.
4. No phone number, `wa.me` or `tel:` link anywhere in the HTML.
5. `bun run test:e2e` passes (see `docs/tsis/05-testing.md` for the traceability table).
6. New third-party code or assets are listed with their license in `docs/tsis/02-content-and-privacy.md`.

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
