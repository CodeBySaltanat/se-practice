# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**
**Group:**
**Date:** 2026-12-10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new, free plan (free tokens only) for the first version; Claude (claude.ai) for planning, refactoring, testing and review |
| Assistant (tool) | Bolt.new (first output); Claude (claude.ai chat) |
| Exact model (with its version, or `not displayed`) | Bolt.new: not displayed; Claude: Claude Opus 5.5 |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | static HTML, CSS and vanilla JavaScript, no framework, no build step |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree free plan, subdomain saltanat-dev.free.nf |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Recruiters and internship coordinators (cybersecurity, IT), KBTU teachers and classmates, people from the hiking and art community |
| User goals | Learn in under a minute who I am and what I study; see my projects and skills; read the site in Kazakh, Russian or English; contact me safely |
| Scope | A five-page static site (Home, About, Hobbies, Projects, Contact) plus a 404 page; three languages; desktop and mobile; a privacy note; a contact form without a backend |
| Constraints | HTML, CSS, JavaScript, no build step; InfinityFree free hosting on saltanat-dev.free.nf over HTTPS; free tools only; licensed assets only; no student ID, phone, address, grades or documents |
| Risks | Oversharing personal data; unlicensed images; untranslated or machine-only text; overstated achievements; the free host being slow or limited (no mail sending); SSL not issued in time |
| Exclusions | No login or admin area, no database, no blog or comments, no analytics or cookies, no certificate scans, no CV file |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has five pages (Home, About, Hobbies, Projects, Contact), with the same header navigation on every page and the current page highlighted. |
| FR-02 | Every page has a KZ / RU / EN switch; switching changes all texts of the current page without leaving it. |
| FR-03 | The chosen language is kept when the visitor moves between pages (URL parameter `?lang=` plus localStorage). |
| FR-04 | Home shows my name, a short introduction, "Information Systems, KBTU, 3rd year", and buttons to Projects and Contact. |
| FR-05 | About shows education (KBTU; secondary school No. 267 in Kyzylorda; UNT preparation with the Arystan online academy), skills and future plans. |
| FR-06 | Hobbies shows dance, drawing (a small gallery of my own drawings, fan art labelled as fan art) and mountains (peaks, the two certificates as text, my own photos with captions). |
| FR-07 | Projects shows four project cards: name, course, individual or team, a short description and the technologies. |
| FR-08 | Contact shows my GitHub and university e-mail, and a form (name, e-mail, message) that is validated in the browser and then opens the visitor's mail app with the message prefilled. |
| FR-09 | Every page has a footer with a short privacy note in the current language. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | Every page works from 320 px to 1920 px wide with no horizontal scroll; below 768 px the navigation collapses into a menu button. |
| NFR-02 | Usability | Every page is reachable from every other page in one click; the language switch is visible without scrolling on every page. |
| NFR-03 | Accessibility | Lighthouse Accessibility ≥ 90 on every page; every image has a translated `alt`; body-text contrast ≥ 4.5:1; menu and form usable with the keyboard only. |
| NFR-04 | Privacy | No student ID, phone number, address, grades, documents or personal Gmail anywhere in `site/`; no analytics, trackers or cookies; form data is never stored on a server. |
| NFR-05 | Security | The site is served only over HTTPS (HTTP redirects to HTTPS); no secrets in the repository; user input is never inserted as HTML (`textContent` only). |
| NFR-06 | Performance | Lighthouse Performance ≥ 85 on mobile for Home; every image ≤ 300 KB; no external JavaScript libraries. |
| NFR-07 | Maintainability | All texts live in `i18n/kk.js`, `i18n/ru.js`, `i18n/en.js` with the same keys; one stylesheet with CSS variables for colours; adding a text means adding one key in three files. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a recruiter, I want to see who she is and what she studies on the first screen, so that I can decide in seconds whether to read on. |
| US-02 | As a Kazakh-speaking visitor, I want to switch the whole page to Kazakh, so that I can read it in my language. |
| US-03 | As a visitor, I want my language to stay chosen when I open another page, so that I don't have to switch on every page. |
| US-04 | As a recruiter, I want to see her projects with the course and her role, so that I can judge her practical experience. |
| US-05 | As a visitor, I want to send her a message without seeing her private data, so that I can contact her safely. |
| US-06 | As a phone user, I want the pages to fit my screen, so that I can read them without zooming. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | the Home page | it opens on a desktop or a phone | the name, "Information Systems, KBTU, 3rd year" and the buttons to Projects and Contact are visible without scrolling |
| AC-02 | US-02 | any page in English | the visitor clicks KZ | the navigation, headings, buttons, body text, page title and `<html lang>` change to Kazakh, and the visitor stays on the same page |
| AC-03 | US-03 | Russian chosen on Hobbies | the visitor opens Projects from the menu | Projects opens in Russian and the URL contains `?lang=ru` |
| AC-04 | US-04 | the Projects page | it opens | four cards show the project, the course, individual or team, a short description and the technologies, and nothing that did not happen |
| AC-05 | US-05 | the contact form | the visitor submits an empty message or an invalid e-mail | an error in the current language appears next to the field and nothing is sent; with valid input the mail app opens with the message prefilled |
| AC-06 | US-06 | a 375 px wide screen | any page opens | there is no horizontal scroll, the menu button opens the navigation and images scale to the width |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Page skeleton, header navigation, footer with privacy note | FR-01, FR-09, US-01 | must | 1 | done (CP3) |
| Language engine and three dictionaries | FR-02, FR-03, US-02, US-03, NFR-07 | must | 1 | done (CP3); one bug open, see CP4 |
| Home and About content | FR-04, FR-05, US-01 | must | 1 | done (CP3) |
| Contact page with validation | FR-08, US-05, NFR-05 | must | 1 | done (CP3) |
| Responsive layout and mobile menu | NFR-01, US-06 | must | 1 | done (CP3) |
| Projects cards | FR-07, US-04 | must | 2 | done (CP3 clean-up) |
| Hobbies with compressed own photos and drawings | FR-06, NFR-06 | should | 2 | done (CP3 clean-up) |
| Pastel glass style, misty mountain hero, gentle animations | NFR-02 | should | 2 | done (CP3) |
| Accessibility and performance pass (Lighthouse) | NFR-03, NFR-06 | must | 2 | planned (CP4) |
| 404 page | NFR-02 | could | 2 | done (CP3) |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-10 | 2c6400a | none | first checkpoint: baseline, 9 FR, 7 NFR, 6 stories with criteria, backlog in two iterations; content inventory and privacy classification; the AI's planning story US-07 was dropped as the least important |
| CP2 Design | 2026-12-10 | 22c9963 | none | sitemap, desktop and mobile wireframes, use-case and component diagrams in PlantUML, architecture with the language switch, three design decisions, reused components |
| CP3 Prototype | 2026-12-11 | 75e20d8, 9316f97, the clean-up commit after 9316f97 | none | the first Bolt.new output committed unchanged in `site/` (75e20d8); the initial prompt in 5.1 and Exchange 2; risks seen: placeholder `og:image` from bolt.new, a Vite `package.json` that a static site does not need, image files still missing; then the clean-up of 5.2 (own photos, AC-01 and AC-04 fixes, README, AGENTS.md, .htaccess) |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home: name, programme, short introduction | yes | yes | yes | written by me; owner: me | my own text |
| About: education, skills, future plans | yes | yes | yes | written by me from my own facts; owner: me | my own text |
| Hobbies: dance, drawing, mountains texts and captions | yes | yes | yes | written by me; owner: me | my own text |
| Projects: four project descriptions | yes | yes | yes | my course projects (two are team projects, described as team projects, no teammates named); owner: me | my own text |
| Contact: labels, form, validation messages, privacy note | yes | yes | yes | written by me; owner: me | my own text |
| Portrait photo | n/a | n/a | n/a | my own photo; owner: me | I publish it myself; compressed, metadata removed |
| Four mountain photos (Big Almaty Peak 3680 m with the flag, the ridge, the selfie in a helmet, Peak 28 Panfilov Heroes 4120 m) | n/a | n/a | n/a | my own photos from my hikes, all taken on my phone: the selfie by me, the summit photos by a friend; owner: me | I publish them myself; my friend agreed to the publication; the other climbers in the selfie are tiny and unrecognisable; metadata removed |
| Three drawings (pencil, watercolour, marker) | n/a | n/a | n/a | drawn by me; owner: me | my own work; drawings of existing characters are labelled "fan art" |
| Mountain hero illustration (SVG layers) | n/a | n/a | n/a | drawn in code for this site; owner: me | my own work |
| Fonts | n/a | n/a | n/a | Google Fonts | SIL Open Font License 1.1 |
| Link to GitHub (github.com/CodeBySaltanat) | yes | yes | yes | my own account | my own profile |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | public | it is my personal site |
| Programme, year, KBTU | public | the main message of the site |
| Secondary school No. 267 in Kyzylorda; Arystan online academy | public | my education history; no address |
| Hobbies, peaks climbed, the two Almaty Mountaineering Federation certificates (as text only) | public | true and mine |
| My portrait, my mountain photos, my drawings | public | mine; compressed, metadata removed |
| GitHub, university e-mail | public | a professional contact |
| Personal Gmail | omitted | the university e-mail and GitHub are enough |
| Photo with the alpinist Maksut Zhumayev | omitted | another person; I do not have his permission |
| Student ID, phone number, home address | omitted | private identifiers, forbidden by the brief |
| Grades, certificate scans | omitted | documents and grades are not published |
| Dates and places of planned climbs | omitted | safety: they would reveal where I will be |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | a photo with GPS data, my personal e-mail, the dates of my next climbs | I strip EXIF metadata, publish only the details marked public in 3.2, and leave out travel dates |
| Copyright | stock photos, fonts or icons without a licence; drawings of existing characters | only my own photos and drawings, SVG mountains drawn for the site, SIL OFL fonts; my fan art is labelled "fan art" |
| False claims | "won" instead of "took part", a wrong peak height or name, a wrong school city | I write exactly what happened: I took part in olympiads, I hold two certificates; heights from the summit signs; the planning prompt placed my school in Almaty, I corrected it to Kyzylorda |
| Bias in generated text | AI text that sounds boastful, gendered or generic | I rewrite the texts in my own voice and review all three languages myself |
| Account security | someone takes over InfinityFree, GitHub or the e-mail and changes the site | strong unique passwords, two-factor authentication on GitHub and e-mail, no credentials in the repository |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

My university e-mail and my GitHub profile, plus a contact form that only opens the visitor's own
mail app. The university address is a professional channel I already use for study, so it reveals
nothing new; my personal Gmail and my phone number are not published. The form sends nothing to a
server, so no visitor data is stored.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home (index.html)
├── About (about.html)       education · skills · plans
├── Hobbies (hobbies.html)   dance · drawing gallery · mountains
├── Projects (projects.html) four project cards
├── Contact (contact.html)   GitHub · e-mail · form
└── 404 (404.html)           back to Home
(every page: header navigation + KZ / RU / EN switch, footer with the privacy note)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.png` |
| Mobile | `design/wireframe-mobile.png` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | `design/use-case.puml` (use-case, PlantUML) |
| Structure | component or class | `design/component.puml` (component, PlantUML) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | six HTML pages share one header, one footer, one stylesheet and two scripts; the texts are not written in the HTML, only keys (`data-i18n="home.title"`) |
| Navigation | a header menu on every page, the current page marked with `aria-current="page"`; a menu button below 768 px |
| Language switching | `js/i18n.js` reads the language from `?lang=`, then localStorage, then the browser language, then English; it fills every `data-i18n` element from `i18n/<lang>.js`, sets `<html lang>`, the title and the meta description, and adds `?lang=` to every internal link, so switching keeps the visitor on the same page |
| Storage | no database; only the chosen language in localStorage; the form sends nothing to a server |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One set of pages plus one dictionary per language | three copies of every page (`/kk/`, `/ru/`, `/en/`) | the texts are kept once and easy to compare across languages; but they are filled by JavaScript, so without JavaScript a visitor sees only the default English |
| 2 | A contact form that validates in the browser and opens the visitor's mail app (`mailto:`) | a PHP mail script on InfinityFree, or a third-party form service | no data stored, no secrets, works on free hosting (InfinityFree limits sending mail); but the visitor needs a mail app, so the e-mail address is also shown as a fallback |
| 3 | Mountains drawn as SVG layers, plus my own photos | stock photos from the internet | no licence problems and small files; less photographic than a stock hero |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Google Fonts: a serif for headings and a sans-serif for text (the exact families recorded at CP3) | all pages, via `css/style.css` | SIL Open Font License 1.1 |
| no CSS framework, no JavaScript library | — | — |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 75e20d8

Generated in Bolt.new (free plan) on 2026-12-11 from this prompt, downloaded as a zip and copied into
`site/` without any change (commit message `tsis-01: CP3 first AI output, unchanged`).

The exact initial prompt:

```text
Build the first version of my personal website from my requirements and design. Plain static site only: HTML, CSS and vanilla JavaScript, no frameworks, no build step, no npm packages, so it can be uploaded as files to free InfinityFree hosting.

Pages: index.html (Home), about.html, hobbies.html, projects.html, contact.html and 404.html. Every page has the same header navigation with the current page highlighted (aria-current), a KZ / RU / EN language switch, a menu button below 768 px, and a footer with a short privacy note.

Languages: all texts live in i18n/kk.js, i18n/ru.js and i18n/en.js (window.I18N.kk / .ru / .en objects with identical keys); HTML elements carry data-i18n keys; js/i18n.js picks the language from ?lang=, then localStorage, then the browser, then English, fills the texts, sets <html lang>, the <title> and the meta description, and adds ?lang= to internal links so switching keeps the visitor on the same page. Write real Kazakh and Russian, not English.

Contact page: a link to github.com/CodeBySaltanat, the university e-mail s_sultanakhmet@kbtu.kz, and a form (name, e-mail, message) validated in the browser with error messages in the current language; valid input opens a mailto: link; nothing is sent to a server.

Content, true facts only, invent nothing: Saltanat Sultanakhmet, 3rd-year Information Systems student at KBTU, Almaty. Secondary school No. 267 in Kyzylorda; UNT preparation with the Arystan online academy. Skills: Python, C++, Java, HTML, CSS, JavaScript; VS Code; VirtualBox, Kali Linux, Metasploit (Cybersecurity and Ethical Hacking courses). Plans: grow as a cybersecurity specialist while learning AI engineering, work at a large tech company. Hobbies: Kazakh national dance for 7 years, soloist of my group; self-taught drawing since kindergarten (pencil, canvas, watercolour, gouache, tapestry), prizes at drawing competitions including 1st place at a city stage, some drawings are fan art; mountain hiking: 8 of the 15 Alatau peaks plus 3 more, one 2A-category peak, two certificates from the Almaty Mountaineering Federation for Peak 28 Panfilov Heroes (4120 m) and Khrishchaty Peak (3950 m); also singing, sign language, card tricks. Took part in school olympiads in Russian and English. Projects: food-ordering website (Web Development course), hotel website (Fundamentals of Information Systems, team project), university-portal-like website (OOP course, team project), Smart Campus Room Checker (AI-Driven Software Engineering course).

Style: soft pastel pink, light blue, white and light natural colours; glassy translucent cards; a misty mountain hero drawn with inline SVG layers; Cormorant Garamond headings and Manrope text from Google Fonts; gentle fade-in animations; visually unusual but with an obvious navigation; responsive from 320 px; accessible: alt texts, contrast 4.5:1, visible keyboard focus. Use image paths assets/img/portrait.jpg, peak-flag.jpg, ridge.jpg, helmet.jpg, peak-4120.jpg, drawing-1.jpg, drawing-2.jpg, drawing-3.jpg with translated alt texts; I will add the files myself.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | I read every generated file and searched for references to each one. Removed: `public/vite.svg` (referenced nowhere), the Vite `.gitignore`, and the platform folder `.bolt/` (replaced by `AGENTS.md`) |
| Placeholder text | No "Lorem ipsum" or "John Doe" (searched all files). Found and removed the `og:image` / `twitter:image` meta tags pointing to bolt.new's default picture on all six pages; the images the pages pointed to were missing, so I added my own files |
| Fabricated claims | Compared every text with my facts from CP1: no invented achievement or project. Wrong descriptions corrected: the Big Almaty Peak photo was "a small flag on a summit", the drawings had guessed media (watercolour / pencil / gouache); now real media and "fan art" labels. Missing facts added: technologies and my role for each project (AC-04) and a Contact button on Home (AC-01) |
| Exposed secrets | none found: searched for "key", "token", "password", "secret" and API-key patterns; the site has no API and no credentials; the checker's W2 found no key-like string |
| Unnecessary packages | `package.json` and `package-lock.json` declared only `vite` as a dev dependency, which a static site without a build step never uses: both removed. No external JavaScript library remains |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
