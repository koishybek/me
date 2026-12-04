# T8 · Deployment, launch evidence and reflection

## 8.1 Deployment

| Item | Value |
|---|---|
| Public URL | **https://koishybek.me** (HTTPS only; `http://` redirects; `Strict-Transport-Security` set) |
| Hosting | Vercel free (Hobby) plan, deployed automatically from GitHub `main` (deviation from InfinityFree — see T1 §1.2 and design decision D3) |
| Repository | https://github.com/koishybek/me |
| Release tag | `v1.0-tsis01` |
| Final commit | `{{COMMIT}}` |
| Launch date of this release | 4 December 2026 |
| Languages checked on the live site | Kazakh, Russian, English — every main page (test T-01) |

Release procedure: `npx tsc --noEmit` → `bun run build` → commit → `git push origin main` → Vercel builds and
deploys → `bun run test:e2e` against https://koishybek.me → `git tag v1.0-tsis01` and push the tag.

## 8.2 Screenshots of the deployed site

| Kazakh | Russian | English |
|---|---|---|
| ![kk home](evidence/screenshots/home-kk-desktop-1440x900.png) | ![ru home](evidence/screenshots/home-ru-desktop-1440x900.png) | ![en home](evidence/screenshots/home-en-desktop-1440x900.png) |
| ![kk work](evidence/screenshots/work-kk-desktop-1440x900.png) | ![ru case](evidence/screenshots/work-qulture-ru-desktop-1440x900.png) | ![en privacy](evidence/screenshots/privacy-en-desktop-1440x900.png) |

Phone (390 × 844, Kazakh): ![kk phone](evidence/screenshots/home-kk-mobile-390x844.png)

## 8.3 Hosting and other known limitations

- **Hosting deviation:** Vercel instead of InfinityFree, because the site renders on the server (Node), which
  InfinityFree cannot run. Vercel's free plan is used, nothing was paid for hosting.
- **One URL for all languages:** search engines index only the English version; shared links open in the reader's
  own language (design decision D2).
- **Guestbook moderation:** notes appear immediately; length limits are enforced in the database, the
  one-note-per-minute limit only in the browser (risk RK-5, review finding R1).
- **Discuss form** needs Telegram on the visitor's device and accepts Kazakhstani (+7) numbers only.
- **Lovable history:** the first eleven commits are named "Changes" by the platform and were not rewritten.
- **Free-tier services:** Vercel and Supabase free plans can pause or rate-limit under unusual load.

## 8.4 Reflection

The first prompt was one sentence and a screenshot: Lovable was asked to "implement exactly the screenshot and
nothing else". What came back in five minutes was a working English-only page with my experience, four hackathon
results, 25 projects and a guestbook. It looked finished. It wasn't. It had a placeholder link and no education
section. Over the next iterations I turned it into a portfolio of 47 projects, each with a case study, and a
scroll-driven timeline where every chapter of my life has its own portrait. Then the TSIS brief arrived. Measured
against it, the site I was proud of failed on the basics: there was no Kazakh version, my phone number was published
in three places including the downloadable CV, and my school was missing.

The biggest change from first prompt to launch is that the site now has a specification it can be checked against.
Kazakh is a full third language. The type system refuses to compile if any string is missing in one language. The phone number is gone from the pages, the links and the PDF. Education comes from the transcript, and
that check caught a wrong claim copied from my CV into the site: my major is Information Systems, not
Computer Science. Privacy is explained on a page in three languages, and the only cookie is the one that remembers the
language.

What I verified, and how: I did not trust the AI's "done". Every important claim was checked against the code or
the live site. The end-to-end suite runs against the deployed URL in Chromium, Firefox and WebKit and on two phones.
It covers language switching on every page, responsive layouts from 360×640 to 1920×1080, every internal link and
image, both forms, accessibility with axe-core, 404 handling, HTTPS and HSTS, and a scan for the phone number in
every page and language. Review work found real problems too. A read-only review agent reported 13 findings. I
checked each against the cited lines. I accepted seven and corrected two. I rejected two with evidence: untracking
`.env` would have broken the production build, and per-language URLs contradict a deliberate design decision.

The AI was fastest where the work was mechanical and well specified, such as translating 47 case studies with a
shared glossary or measuring 27 layout combinations. It was dangerous where it acted with confidence on things it
could not know. It invented a Kazakh "delete" keyword the Instagram bot does not understand. In the documentation it
wrote that two-factor authentication was enabled and that permission had been obtained, which nobody had confirmed.
It also stashed my working tree while one of its own sub-agents was still editing a file. Each of these was caught
only because I checked the output instead of the explanation.

Remaining limitations are the hosting deviation, English-only indexing and guestbook moderation that depends on the
browser. The next improvement is server-side moderation for the guestbook: new notes would start hidden, with a
database rate limit, plus an authenticated page where I approve them. That would close the last open risk with real
access control instead of a cosmetic one.
