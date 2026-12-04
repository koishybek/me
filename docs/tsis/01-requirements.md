# T1 · Requirements baseline and Agile plan

Project: koishybek.me — personal website of Olzhas Koishybek (KBTU, 24B032153)
Live: https://koishybek.me · Repository: https://github.com/koishybek/me

## 1.1 Target audience and user goals

| Audience | What they want from the site |
|---|---|
| KBTU teachers and teaching assistants | Check education, studied courses and the engineering behind the site, in Kazakh, Russian or English |
| Recruiters / hiring managers (AI / LLM roles) | In one minute: who I am, what I have shipped, how to contact me, a CV |
| Small-business clients in Kazakhstan | See real delivered projects and start a conversation about their own |
| Classmates and other visitors | Read about me, leave a note in the guestbook |

## 1.2 Scope, constraints, risks, exclusions

**Scope.** A multilingual (kk / ru / en) personal site: home page with introduction, hobbies and a language switch;
a timeline of work, hackathons and education (KBTU, NIS Karaganda, FLEX); KBTU courses; 47 projects with case
studies and filters; contacts without a phone number; a "Discuss a project" form; a guestbook; a privacy page.

**Constraints.** No purchases for the course (the brief forbids buying hosting, domains or subscriptions); free Vercel and Supabase tiers; deadline
6 December 2026; truthful content only; must work on desktop and phones from 360 px; one developer.

**Hosting deviation (declared).** The brief asks for InfinityFree hosting. The site uses server-side rendering
(TanStack Start on Node), which InfinityFree (static files + PHP only) cannot run, and it was already live on Vercel
under koishybek.me before the brief was published. I kept Vercel: free tier, HTTPS with HSTS, automatic deploys from
GitHub. The custom domain koishybek.me predates this assignment: the site was pointed at it in September 2026
(commit `5e209b7`, "Point the site at koishybek.me"), before TSIS #01 was published.

| ID | Risk | Likelihood / impact | Mitigation |
|---|---|---|---|
| RK-1 | Oversharing personal data (phone, address, grades) | Medium / High | Content classification (T2), phone removed from site and CV, automated test T-07 |
| RK-2 | AI-generated text contains false claims | Medium / High | Every project claim traced to its repo/README/commits; owner reviews all copy |
| RK-3 | Kazakh translation reads unnatural or wrong | Medium / Medium | Shared glossary, owner (native speaker) review, type system forbids missing strings |
| RK-4 | Hosting deviation from the brief | High / Medium | Declared above with reasons; HTTPS and deploy evidence in T8 |
| RK-5 | Guestbook spam or abusive notes | Medium / Medium | Server-side length checks (RLS), client rate limit, honeypot; moderation flag in DB (see T6) |
| RK-6 | Lovable sync rewrites history | Low / High | No force-push, rule written in AGENTS.md |

**Exclusions.** Login / authentication, payments, a CMS or admin panel, analytics and ad trackers, a blog,
publishing phone number, address, ID numbers, grades or documents.

## 1.3 Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The home page shows my name, a short introduction, hobbies and a visible language selector. |
| FR-02 | Every page can be switched between Kazakh, Russian and English; the choice is remembered; the first visit follows the browser language. |
| FR-03 | A timeline presents work, hackathons and achievements, and education: KBTU (major, years) and school (NIS Karaganda, FLEX year in the U.S.), each with a details panel. |
| FR-04 | The KBTU panel lists studied courses grouped by year (names only, no grades). |
| FR-05 | A projects page lists all projects with filters (all / commercial / product / hackathon). |
| FR-06 | Each project has a case page with description, stack, year, status and safe links (live site, code). |
| FR-07 | Contacts offer Telegram, email, GitHub, LinkedIn and a CV download — no phone number. |
| FR-08 | A "Discuss a project" form validates the input and opens Telegram with a pre-written message. |
| FR-09 | A guestbook accepts name, city and message, validates them, limits frequency and lists approved notes. |
| FR-10 | A privacy page and a cookie notice explain what is stored and how to ask for removal. |
| FR-11 | Unknown URLs show a 404 page with a way home, in the reader's language. |

## 1.4 Non-functional requirements

| ID | Quality | Requirement (measurable) |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scroll and first-screen buttons visible from 360×640 to 1920×1080. |
| NFR-02 | Usability | Any section reachable in ≤ 2 actions from any page; switching language keeps the current page. |
| NFR-03 | Accessibility | `<html lang>` matches the language; every image has `alt`; dialogs and menu work with the keyboard and Esc; axe-core finds no critical or serious violations; text contrast ≥ 4.5:1. |
| NFR-04 | Privacy | No phone number, home address, ID numbers, grades or documents in any page or file; one functional cookie only; no analytics. |
| NFR-05 | Security | HTTPS only with HSTS; user input is never rendered as HTML; server-side validation of guestbook input; no secret keys in the repository. |
| NFR-06 | Performance | Largest Contentful Paint on the home page < 2.5 s on desktop broadband. |
| NFR-07 | Maintainability | Content separated from presentation (`src/data/*`); TypeScript reports 0 errors; README and AGENTS.md describe commands and conventions. |
| NFR-08 | Internationalisation | UTF-8 everywhere; all three languages complete — enforced by the `Localized<T>` type, so a missing translation does not compile. |

## 1.5 User stories and acceptance criteria

**US-01** As a teacher, I want to read the site in Kazakh, Russian or English, so that I can evaluate it in my language.
- **AC-01** Given any main page, when I press KZ, RU or EN, then the same page reloads in that language and `<html lang>` and the title match.
- **AC-02** Given a browser set to Kazakh and no saved choice, when I open the site, then it is shown in Kazakh.
- **AC-03** Given any page in Kazakh, then Kazakh letters (ә ғ қ ң ө ұ ү і) render and the page is served as UTF-8.

**US-02** As a recruiter, I want to see my education quickly, so that I know where I study and what I studied.
- **AC-04** Given the home page, when I scroll the timeline, then I see KBTU (Information Systems, 2024–2028) and NIS Karaganda (2018–2024) with the FLEX year at Dubuque Senior High School.
- **AC-05** Given the KBTU chapter, when I open its details, then I see course names grouped by year and no grades.

**US-03** As a client, I want to browse real projects, so that I can judge the quality of the work.
- **AC-06** Given the projects page, when I choose a filter, then only projects of that kind are listed.
- **AC-07** Given a project, when I open it, then its case page shows the description, stack, status and links in my language.

**US-04** As a visitor, I want to contact Olzhas without seeing his private data, so that I can reach him safely.
- **AC-08** Given the contacts section, then Telegram, email, GitHub and LinkedIn links lead to the right addresses and no phone number appears in any page.
- **AC-09** Given the "Discuss a project" form, when the company or the phone number is incomplete, then sending is disabled and a message says what is missing; when it is complete, then Telegram opens with the message.

**US-05** As a visitor, I want to leave a note in the guestbook, so that I can say hello.
- **AC-10** Given the guestbook form, when the name or message is empty, then a validation message in my language appears and nothing is sent.
- **AC-11** Given a valid note, when I send it, then it is saved without HTML tags and a thank-you message appears.

**US-06** As a privacy-conscious visitor, I want to know what the site stores, so that I can trust it.
- **AC-12** Given my first visit, then a cookie notice links to the privacy page; when I press OK, then it does not come back.
- **AC-13** Given the privacy page, then it explains the cookie, the guestbook, hosting and how to ask for removal, in my language.

**US-07** As a phone user, I want the site to fit my screen, so that I can read it without zooming.
- **AC-14** Given a phone 360–430 px wide, then there is no horizontal scroll, the intro buttons are visible and the menu lists all sections.

**US-08** As a keyboard or screen-reader user, I want to use the site without a mouse.
- **AC-15** Given any dialog or the mobile menu, when I press Esc, then it closes and focus returns; axe-core reports no critical or serious violations on the main pages.

**US-09** As any visitor, I want the site to be safe and fast.
- **AC-16** Given `http://koishybek.me`, then I am redirected to HTTPS and the response has HSTS.
- **AC-17** Given an unknown URL, then I get a 404 page with a link home in my language.
- **AC-18** Given the home page on desktop, then the largest content paints in under 2.5 s, and every internal link and image returns 200.

## 1.6 Prioritized backlog

| Priority | Item | Covers | Status |
|---|---|---|---|
| P1 | Remove the phone number from pages, links and the CV PDF | NFR-04, AC-08 | Done (iteration 3) |
| P1 | Kazakh as a third language, incl. 47 case studies and page metadata | FR-02, NFR-08, AC-01–03 | Done (iteration 3) |
| P1 | Education: NIS Karaganda + FLEX, KBTU major corrected, courses | FR-03, FR-04, AC-04–05 | Done (iteration 3) |
| P1 | Privacy page in three languages + cookie notice | FR-10, AC-12–13 | Done (iteration 3) |
| P1 | Automated tests on the live site + traceability | T6 | Done (iteration 3) |
| P2 | Phone layout: header with three languages, first screen fits 360×640 | NFR-01, AC-14 | Done (iteration 3) |
| P2 | Agentic code review and fixes | T7 | Done (iteration 3) |
| P2 | Projects, case studies, filters, screenshots | FR-05, FR-06 | Done (iterations 1–2) |
| P2 | Guestbook with RLS | FR-09 | Done (iteration 0–1) |
| P3 | Server-side moderation / rate limit for the guestbook | RK-5 | Backlog (needs database access) |
| P3 | Per-language URLs and hreflang | SEO | Rejected for now (see design decision D2) |
| P3 | Future study plans section | content | Owner decision: only "open to full-time roles" is shown |

## 1.7 Iterations and supervision checkpoints

| Iteration | Dates | What was built | Evidence |
|---|---|---|---|
| 0 — Prototype | 8–11 Sep 2026 | Lovable template, first generated version from a screenshot prompt, guestbook route | commits `5081cd0` … `580b6f9` |
| 1 — Content | 11–14 Sep 2026 | README, project screenshots, case studies in RU/EN, WCAG contrast fixes, photos, Vercel deploy | `b9a0d46` … `7cce0f9` |
| 2 — Redesign | 27 Oct 2026 | Scroll-driven timeline of heads, autumn projects, "Discuss a project", AutomateMe privacy page, TanStack security bump | `79a5c0b` … `df37a8f` |
| 3 — TSIS #01 | 2–4 Dec 2026 | Audit against the brief, Kazakh, phone removal, education and courses, privacy and cookies, phone layout, tests, agentic review, documentation | `6b8cae7` and later |

Teacher supervision checkpoints from the brief, and what changed at each. Formal teacher feedback was not recorded
in writing; the changes below come from reviewing the work against each checkpoint's criteria.

| Checkpoint | Criteria | What changed after it |
|---|---|---|
| CP1 Requirements | scope, public/private content, stories, criteria, backlog | Phone number reclassified as *omitted* → removed from site and CV; this requirements file written |
| CP2 Design | sitemap, wireframes, UML, architecture, multilingual plan | Kazakh added as a full locale with type-enforced completeness; design file and diagrams written |
| CP3 Prototype | deployed version, repository structure, risks | Header redesigned for three languages; hosting deviation declared; README/AGENTS.md rewritten |
| CP4 Quality | traceability, tests, defects, agentic review | Playwright suite on the live site; 7 review findings fixed, 2 corrected, 2 rejected |
| CP5 Launch | public URL, evidence, reflection | Release tagged, launch evidence and reflection in T8 |
