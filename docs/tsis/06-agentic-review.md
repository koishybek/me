# T7 · AI workflow and agentic code review

## 7.1 Workflow and context engineering

The TSIS iteration was done in **Claude Code** (VS Code extension, model **Claude Opus 5.5**). Instead of vague
prompts, every task carried its context:

- **Requirements** — the TSIS brief (PDF) was read first; the audit compared the site against every slide.
- **Repository map** — `README.md`, `AGENTS.md` and the file tree; sub-agents got exact paths (e.g.
  `src/data/case-bodies.ts`, which slugs, which lines).
- **Constraints** — "read-only", "edit only this file", "do not write to production", "never invent results",
  "keep `/privacy`", the Kazakh glossary and style guide shared by all translators.
- **Relevant files** — the reviewer got the brief's requirements and the code paths to look at; the test agent got
  the site facts (routes, labels, cookie names) it needed.

Ten exchanges with their prompts and complete responses are in **`03_AI_Evidence.pdf`** (planning,
implementation, debugging, refactoring, testing, review). The six prompts I wrote for sub-agents are verbatim; my four
chat messages to the assistant were informal Russian and are given translated into English, with the meaning unchanged.

## 7.2 Agentic code review

**Reviewer:** a separate Claude Code sub-agent (general-purpose, Claude Opus 5.5), **read-only** — no edits, no
installs, no git writes. **Prompt (exact, abridged only where marked):** "You are a code reviewer for a student's
personal portfolio website. READ-ONLY … Review the code against: (1) those requirements, (2) security,
(3) accessibility, (4) maintainability … Return 8–15 findings … file:line evidence … Only report what you can point to
in the code; say how you checked each one." The full prompt and response are exchange E6 in `03_AI_Evidence.pdf`.

The reviewer returned 13 findings. I verified every important one myself (reading the cited lines, running `tsc`,
grep and the live site) before deciding.

| ID | Finding (agent) | My verification | Decision |
|---|---|---|---|
| R1 | Guestbook: `approved` defaults to `true`, anyone can insert, rate limit only in the browser | Confirmed in `drizzle/migrations/0000_create_guestbook.sql` and `Guestbook.tsx` | **Deferred, documented as risk RK-5.** Server-side moderation needs a database migration I cannot run from the repo (Lovable Cloud manages the database). Length limits *are* enforced server-side by RLS. |
| R2 | Error screens only in English (`__root.tsx`, `lib/error-page.ts`) | Confirmed | **Accepted.** Strings moved to `ui.error` in kk/ru/en; the static fallback page shows all three languages. |
| R3 | Guestbook load error silently shows "no notes yet" | Confirmed (`Guestbook.tsx` ignored `error`) | **Accepted.** The hook returns `failed`; the page shows a translated "couldn't load" message. |
| R4 | Discuss form: send button disabled with no explanation | Confirmed | **Corrected.** The agent suggested enabling the button and showing per-field errors. I kept it disabled (prevents empty Telegram hand-offs) and show a live, translated hint saying what is missing, linked with `aria-describedby`. |
| R5 | Mobile menu: no Escape, no focus handling, unlabelled `nav`, no `aria-controls` | Confirmed | **Accepted.** Escape closes it, focus moves to the first link and back to the toggle, `nav` labelled, `aria-controls` added. |
| R6 | Screenshot alt text ends in English "screenshot" | Confirmed (`ProjectShot.tsx:19`) | **Accepted.** Alt text uses `t.work.shot` in each language. |
| R7 | Unused files: Supabase auth middleware, cron auth, server client, `lib/utils.ts` | `lib/utils.ts` confirmed unused; the Supabase files are generated and maintained by Lovable's integration | **Corrected.** Deleted `lib/utils.ts` only; kept the Lovable-managed integration files, which Lovable regenerates on sync. |
| R8 | Unused packages `zod`, `clsx`, `tailwind-merge` (+ drizzle tooling) | `zod` imported nowhere; `clsx`/`tailwind-merge` only by the deleted `utils.ts`; drizzle is used for the migration files | **Accepted** for `zod`, `clsx`, `tailwind-merge` (removed). drizzle kept. |
| R9 | `.env` committed | Contains only `SUPABASE_URL`, `*_PUBLISHABLE_KEY`, `*_PROJECT_ID` | **Rejected.** These are public by design (they ship to every browser), protected by RLS; the Vite build and the Lovable/Vercel pipeline read them from the repo, so untracking would break the guestbook in production. No secret (service-role) key exists in the repo. |
| R10 | One URL for all languages, no `hreflang` | True by design | **Rejected.** Deliberate design decision D2 (03-design.md): links always work and switching keeps the page; SEO of non-English versions is not a goal. |
| R11 | Stale comment "sent to me on WhatsApp" | Confirmed | **Accepted.** Comment corrected. |
| R12 | Guestbook inputs have no `maxLength` | Confirmed | **Accepted.** `maxLength` 60 / 60 / 240 matches the database policy. Visible labels not added: placeholders plus `aria-label` keep the one-line form compact. |
| R13 | Template leftovers (package name, routes README, CRLF warnings) | Package name confirmed; CRLF warnings are a Windows working-copy artefact (files are LF in Git) | **Accepted** the rename (`koishybek-me`); CRLF warning **unsupported**. |

**Summary:** 7 accepted (R2, R3, R5, R6, R8, R11, R12 + rename), 2 corrected (R4, R7), 2 rejected with evidence
(R9, R10), 1 deferred as a documented risk (R1). After the fixes: `tsc` 0 errors, build passes, the end-to-end suite
was re-run on the deployed site (05-testing.md).

## 7.3 Earlier AI review in this iteration

During implementation the AI also proposed and verified fixes that were not in the formal review, e.g. the header
did not fit three languages on phones (found by measuring 27 language × width combinations), and the first screen
hid its buttons on 360×640 phones. Both were fixed and re-measured (exchanges E3 and E5 in `03_AI_Evidence.pdf`).
