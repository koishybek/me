# T6 · Testing, security and quality improvement

## 6.1 How the tests run

- **Automated:** Playwright end-to-end suite in `tests/e2e/` (`playwright.config.ts`), run against the deployed site
  **https://koishybek.me** with `bun run test:e2e`. Five browser projects: Chromium, Firefox, WebKit (desktop),
  Pixel 7 (mobile Chrome) and iPhone 14 (mobile Safari). Accessibility with `@axe-core/playwright`.
  Production is never written to: the guestbook POST is intercepted and answered with a mocked 201.
- **Static checks:** `npx tsc --noEmit` (0 errors), `bun run build` (passes). ESLint: no errors in my code; one
  pre-existing `prefer-const` error remains in the Lovable-managed `src/integrations/supabase/previewAuthStorage.ts`
  (Lovable regenerates that file), and on a Windows checkout Prettier reports CRLF line endings (files are LF in Git).
- **Manual:** responsive checks by eye on the dev server and the live site; a user test with another person (§6.5).

**Final run** (commit `79ef3e4` deployed, 4 Dec 2026; the log header shows its earlier hash `7a6f257` — the same code before commit-message trailers were removed from the history): **196 passed, 0 failed, 0 flaky**, 174 skipped by design
(browser-independent checks run once in desktop Chromium), plus **T-17/T-18: 6 passed** — **202 passing
executions of 18 test cases**. Logs: `evidence/e2e-run.txt`, `evidence/e2e-run-content.txt`, `evidence/e2e-results.json`.

| Project | Passed | Failed | Skipped by design |
|---|---|---|---|
| chromium | 70 (+6 T-17/18) | 0 | 4 |
| firefox | 30 | 0 | 44 |
| webkit | 30 | 0 | 44 |
| mobile-chrome (Pixel 7) | 33 | 0 | 41 |
| mobile-safari (iPhone 14) | 33 | 0 | 41 |

Measured values from the run: **LCP 1 108 ms** on the home page (limit 2 500 ms), 916 KiB transferred in 18 requests;
**51 internal links and 23 images** return 200; `http://koishybek.me/` → **308** to HTTPS;
`Strict-Transport-Security: max-age=63072000`; CV served as `application/pdf`; **axe-core: 0 violations** on /,
/work, /work/qulture, /guestbook and /privacy.

## 6.2 Test cases

| Test | What it checks | Browsers |
|---|---|---|
| T-01 | Switching kk → ru → en on /, /work, /work/qulture, /guestbook, /privacy: same URL, cookie set, `<html lang>`, title (case pages: description) changes | all 5 |
| T-02 | No cookie: `Accept-Language` kk-KZ → kk, ru-RU → ru, en-US → en | all 5 |
| T-03 | `Content-Type: text/html; charset=utf-8`; Kazakh letters (ә ғ қ ң ө ұ ү і) render on every main page | all 5 |
| T-04 | Desktop header links scroll to sections; mobile menu lists 4 sections; home → case → /work → back → back | all 5 |
| T-05 | No horizontal scroll and first-screen buttons visible at 360×640, 390×844, 768×1024, 1280×800, 1920×1080 in 3 languages; native phone viewports | chromium + phones |
| T-06 | All internal links and images return 200; contact links have the exact URLs | all 5 |
| T-07 | No "+7 777", `wa.me` or `tel:` in the HTML of any main page in any language | chromium |
| T-08 | Discuss form: send disabled until valid, then opens `https://t.me/mrolzz?text=…` | all 5 |
| T-09 | Guestbook: empty fields show a translated message; valid note → mocked 201, thanks message, `<b>` tags stripped | all 5 |
| T-10 | Cookie notice shows on first visit, closes, stays closed; its link opens /privacy | all 5 |
| T-11 | axe-core: no critical/serious violations on 5 pages; every `<img>` has `alt`; dialogs close with Esc and return focus | chromium (+ all for dialogs) |
| T-12 | Unknown URL → HTTP 404 with a home link in the page language | all 5 |
| T-13 | http → https redirect, HSTS ≥ 180 days, CV PDF served | chromium |
| T-14 | KBTU details dialog: courses grouped by year, no grade-like tokens (GPA, A-, /100) | all 5 |
| T-15 | LCP < 2.5 s and transferred bytes on the home page (cold load) | chromium |
| T-16 | Every projects filter narrows the list to matching rows | all 5 |
| T-17 | Home page HTML in each language contains KBTU + Information Systems, NIS Karaganda, Dubuque Senior High School, 2021–2022; the old "BSc Computer Science" is gone | chromium |
| T-18 | /privacy in each language mentions the cookie, guestbook, hosting (Vercel), contact email, AutomateMe | chromium |

## 6.3 Requirements traceability

| Acceptance criterion | Requirement | Test(s) | Result |
|---|---|---|---|
| AC-01 switch language on every page, same URL | FR-02, NFR-02 | T-01 | Pass |
| AC-02 browser language decides the first visit | FR-02 | T-02 | Pass |
| AC-03 Kazakh letters + UTF-8 | NFR-08 | T-03 | Pass |
| AC-04 KBTU and school visible in the timeline | FR-03 | T-17, T-04 | Pass |
| AC-05 KBTU courses by year, no grades | FR-04, NFR-04 | T-14 | Pass |
| AC-06 projects filter | FR-05 | T-16 | Pass |
| AC-07 case page in my language | FR-06 | T-01 (description), T-06 | Pass |
| AC-08 contact links correct, no phone anywhere | FR-07, NFR-04 | T-06, T-07 | Pass |
| AC-09 discuss form validation + Telegram hand-off | FR-08 | T-08 | Pass |
| AC-10 guestbook validation message | FR-09 | T-09 | Pass |
| AC-11 valid note saved without HTML, thanks shown | FR-09, NFR-05 | T-09 (mocked POST) | Pass |
| AC-12 cookie notice, dismiss persists | FR-10 | T-10 | Pass |
| AC-13 privacy page content in my language | FR-10 | T-18, T-03 | Pass |
| AC-14 phones: no horizontal scroll, buttons visible, menu | NFR-01 | T-05, T-04 | Pass |
| AC-15 Esc closes dialogs/menu, axe clean | NFR-03 | T-11 | Pass |
| AC-16 HTTPS redirect + HSTS | NFR-05 | T-13 | Pass |
| AC-17 404 with home link in my language | FR-11 | T-12 | Pass |
| AC-18 LCP < 2.5 s; links and images 200 | NFR-06 | T-15, T-06 | Pass |

## 6.4 Defects found and corrected

| # | Found by | Defect | Fix | Re-test |
|---|---|---|---|---|
| D-01 | audit (E1) | Phone number on the site, in `wa.me` links and in the CV PDF | removed, CV redacted (`6b8cae7`) | T-07 pass |
| D-02 | layout measurement (E3) | Header elements overlapped with three languages at 768 px | nav from 1024 px, Discuss button into the menu on phones (`7736ba4`) | T-04, T-05 pass |
| D-03 | layout measurement (E5) | First-screen buttons below the fold on 360×640 / 375×667 phones | intro trimmed on phones, smaller heads on short screens (`849ed3e`) | T-05 pass |
| D-04 | transcript check (E5) | Wrong major "Computer Science" | "Information Systems" (`849ed3e`) | T-17 pass |
| D-05 | e2e T-11 (axe) | Language buttons: accessible name did not contain the visible "KZ/RU/EN" (serious, WCAG 2.5.3) | visible code + screen-reader full name (`0756e9a`) | T-11 pass |
| D-06 | e2e T-11 (axe) | Guestbook meta text 4.4:1 on grey cards (serious, contrast) | `--ink-2` #707070 → #666 (`0756e9a`) | T-11 pass |
| D-07 | e2e T-05 | /privacy 365 px wide on a 360 px phone (Russian heading) | heading wraps (`0756e9a`) | T-05 pass |
| D-08 | agentic review | Error screens English-only; guestbook load error shown as "empty"; no hint on disabled send | translated, explicit message, hint (`4c194bf`) | T-08, T-12 pass |
| D-09 | e2e (test defect) | T-01 expected the case-page title to change, but it is the project's proper name | test compares the localized description on case pages | T-01 pass |
| D-10 | e2e (test defect) | T-08 flaky in Firefox, T-05 flaky on iPhone (waits) | tests wait on state, not time; 16/16 and 30/30 repeats green | stable |

## 6.5 Manual user testing with another person

Script: `docs/tsis/user-testing.md` (7 tasks on the tester's own phone: switch language, find studies and courses,
find school, open a project and go back, start a message, sign the guestbook, find what the site stores).

| Tester | Date | Device | Result | Defects / feedback | Correction |
|---|---|---|---|---|---|
| Ruslan Taikpanov | 4 Dec 2026 | not recorded | Checked the live site https://koishybek.me | No defects reported | None needed |

## 6.6 Security and dependability review

| Area | State | Evidence |
|---|---|---|
| HTTPS | HTTPS only; `http://` → 308; HSTS `max-age=63072000` | T-13 |
| Input validation | Guestbook: tags stripped, trimmed, 60/60/240 limits in the browser **and** in the database (row-level security policy), honeypot field, one note per minute in the browser; Discuss form: company ≥ 2 chars, exactly 10 digits | T-09, T-08, `drizzle/migrations/0000_create_guestbook.sql` |
| Output encoding | All user text rendered by React as text; no `dangerouslySetInnerHTML` with user data | review R-checked, T-09 (`<b>` stripped) |
| Secret handling | No secret keys in the repository or bundle; `.env` holds only the public Supabase URL and anon key (protected by RLS) | review R9, `git grep` |
| Authentication | Not used (no accounts); nothing private is stored on the site, so there is no restricted area | — |
| Graceful failure | Translated 404 page; translated error screen with retry; static three-language fallback if the server fails; guestbook shows "couldn't load" instead of a false empty state | T-12, review R2/R3 |
| Privacy | One functional cookie, no analytics; phone/grades/documents absent | T-07, T-14, T-18 |
| Backup of source files | Full history in GitHub (`main`) and Lovable; release tag `v1.0-tsis01`; the local working copy | `git tag` |
| Open risk | Guestbook notes publish immediately and the per-minute limit is client-side (RK-5) | documented, next improvement |
