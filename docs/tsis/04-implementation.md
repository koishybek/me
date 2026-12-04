# T4 · Vibe-coded implementation

## 4.1 Tools

| Phase | Tool and model | Evidence |
|---|---|---|
| First version (iteration 0, 8–11 Sep 2026) | **Lovable** (vibe-coding platform) | Lovable-generated commits `5081cd0` … `580b6f9`; Lovable project metadata in `.lovable/project.json` and the original README |
| Iterations 1–2 (Sep–Oct 2026) | AI-assisted edits | commit history (`b9a0d46` … `df37a8f`) |
| Iteration 3, TSIS #01 (2–4 Dec 2026) | **Claude Code** (Anthropic CLI in VS Code), model **Claude Opus 5.5** (`claude-opus-5-5`); sub-agents for translation, code review and testing | `03_AI_Evidence.pdf` (10 exchanges: prompts and complete responses), commits `6b8cae7` and later |


## 4.2 Initial prompt and first usable output

**Initial prompt (Lovable).** Lovable stores the first prompt as the project's title and description, which it wrote
into the generated README:

> **Exactly As Seen** — "Implement exactly the screenshot and nothing else"

The prompt came with a reference screenshot of the layout I wanted. The screenshot itself and the rest of the Lovable
chat were not exported into the repository; the README text above is the exact wording Lovable recorded.

**First usable output.** Lovable's commits on 11 September 2026 (`8ca53d3` → `580b6f9`, eleven commits in five
minutes) produced the first working version: TanStack Start routes, `src/data/site.ts` and `src/data/projects.ts`
with my content (experience, four hackathon results, 25 projects), the Supabase integration and a guestbook route.
It was English-only, had no education section and contained a placeholder link (`playlistUrl: "#"`). Everything
after that was changed iteratively (see T1 §1.7); the phone number was added in a later iteration and removed again
in iteration 3.

## 4.3 How the code is built

- **Semantic HTML.** `header`, `nav` (labelled), `main`, `section`, `footer`; one `h1` per page; dialogs use
  `role="dialog"` with `aria-modal` and a labelled title; links for navigation, buttons for actions; images with
  `alt` (empty `alt` for decorative heads).
- **Maintainable CSS.** Tailwind utility classes in components; shared design tokens (`--ink`, `--ink-2`, `--line`,
  `--chip`) and the stage animation in `src/styles.css`; self-hosted Onest font.
- **TypeScript / React.** Server-rendered React 19 with TanStack Start; `tsc --noEmit` reports 0 errors.
- **Content separate from presentation.** All text is in `src/data/*` (`ui`, `site`, `timeline`, `projects`,
  `case-bodies`, `privacy`); components only read it. Adding a language means adding one key per entry, and the type
  checker lists every place that is missing.

## 4.4 Repository

- GitHub: https://github.com/koishybek/me (branch `main`, synced with Lovable).
- `README.md` — what the site is, stack, commands, structure, languages, privacy, licenses.
- `AGENTS.md` — instructions for AI agents: scope, commands, conventions, acceptance criteria (definition of done).
- `docs/tsis/` — this documentation; `docs/tsis/diagrams/*.mmd` — editable UML; `tests/e2e/` — test suite.
- Commits since iteration 3 each describe one change and why (e.g. `6b8cae7 Remove the phone number from the site and
  the downloadable CV`). Earlier Lovable commits are named "Changes" by the platform; I did not rewrite them because
  rewriting pushed history breaks the Lovable sync.

## 4.5 Inspection and clean-up of generated code

| Found in generated code / content | Action |
|---|---|
| Phone number in contacts, `tel:` and `wa.me` links, and in the downloadable CV | Removed; CV redacted and re-centred (`6b8cae7`) |
| Fabricated / wrong claim: major shown as "BSc Computer Science" | Corrected to "Information Systems" from the transcript (`849ed3e`) |
| Placeholder README ("Exactly As Seen … Implement exactly the screenshot") and template AGENTS.md | Rewritten with real scope, commands, conventions and acceptance criteria |
| Unused `SITE_DESCRIPTION` constant, WhatsApp icon, `src/lib/utils.ts` | Deleted |
| Unused packages `zod`, `clsx`, `tailwind-merge` | Removed from `package.json` |
| Hard-coded English error screens and `screenshot` alt text | Moved to the dictionaries in all three languages |
| Stale comment "sent to me on WhatsApp" | Corrected |
| Exposed secrets | None found: `.env` holds only the public Supabase URL and anon key (protected by RLS); no service-role key anywhere in the repository |
