# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Sultanakhmet Saltanat
**Group:** Monday 16:00-19:00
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
| Language engine and three dictionaries | FR-02, FR-03, US-02, US-03, NFR-07 | must | 1 | done (CP3); the ?lang= bug fixed in CP4 (Exchange 4) |
| Home and About content | FR-04, FR-05, US-01 | must | 1 | done (CP3) |
| Contact page with validation | FR-08, US-05, NFR-05 | must | 1 | done (CP3) |
| Responsive layout and mobile menu | NFR-01, US-06 | must | 1 | done (CP3) |
| Projects cards | FR-07, US-04 | must | 2 | done (CP3 clean-up) |
| Hobbies with compressed own photos and drawings | FR-06, NFR-06 | should | 2 | done (CP3 clean-up) |
| Pastel glass style, misty mountain hero, gentle animations | NFR-02 | should | 2 | done (CP3) |
| Accessibility and performance pass (Lighthouse) | NFR-03, NFR-06 | must | 2 | done (CP4): axe 0 violations, Lighthouse 84 / 100 / 96 / 100 |
| 404 page | NFR-02 | could | 2 | done (CP3) |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-10 | 2c6400a | none | first checkpoint: baseline, 9 FR, 7 NFR, 6 stories with criteria, backlog in two iterations; content inventory and privacy classification; the AI's planning story US-07 was dropped as the least important |
| CP2 Design | 2026-12-10 | 22c9963 | none | sitemap, desktop and mobile wireframes, use-case and component diagrams in PlantUML, architecture with the language switch, three design decisions, reused components |
| CP3 Prototype | 2026-12-11 | 75e20d8, 9316f97, e63138a | none | the first Bolt.new output committed unchanged in `site/` (75e20d8); the initial prompt in 5.1 and Exchange 2; risks seen: placeholder `og:image` from bolt.new, a Vite `package.json` that a static site does not need, image files still missing; then the clean-up of 5.2 (own photos, AC-01 and AC-04 fixes, README, AGENTS.md, .htaccess) |
| CP4 Quality | 2026-12-11 | eb9401c, e9ec2bb, aac92b7, 4640701 | none | language bug fixed (Exchange 4); Hobbies reorganised, piano, interactive effects; my friend's user test and the hero fix; captions and portrait corrected; 14 automated and manual tests, axe and the W3C validator; the agentic review (Exchange 6) and its fixes; translations, traceability and security in sections 6-8 |
| CP5 Launch | 2026-12-11 | aac92b7 (released), this commit, tagged tsis-01-release | none | the release uploaded to InfinityFree and checked there (9.2), tag `tsis-01-release`, launch screenshots, the reflection |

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
| Fonts Cormorant Garamond and Manrope | n/a | n/a | n/a | Google Fonts, self-hosted since CP4 from the @fontsource npm packages (`assets/fonts/`) | SIL Open Font License 1.1 (licence files in `assets/fonts/`) |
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
| Cormorant Garamond (headings) and Manrope (text), from Google Fonts; since CP4 self-hosted from the @fontsource packages in `assets/fonts/` | all pages, via `fonts.css` | SIL Open Font License 1.1 |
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
| Menu item Home | navigation | Басты бет | Главная | Home |
| Menu item Hobbies | navigation | Қызығушылықтарым | Увлечения | Hobbies |
| Home button to the contact page | button | Байланысу | Связаться | Contact me |
| Contact form button | button | Жіберу | Отправить | Send |
| Error for an invalid e-mail | validation | Дұрыс электрондық пошта мекенжайын енгізіңіз. | Пожалуйста, введите корректный адрес почты. | Please enter a valid e-mail address. |
| Error for an empty name | validation | Атыңызды енгізіңіз. | Пожалуйста, введите ваше имя. | Please enter your name. |
| Page title of Home | metadata | Салтанат Султанахмет — Басты бет | Салтанат Султанахмет — Главная | Saltanat Sultanakhmet — Home |
| Page title of About | metadata | Мен туралы — Салтанат Султанахмет | Обо мне — Салтанат Султанахмет | About — Saltanat Sultanakhmet |
| Dance text | content | 7 жылдан бері билеймін және тобымның солистімін. | Танцую 7 лет, солистка своего коллектива. | I have been dancing for 7 years and I am a soloist of my group. |
| Photo caption | content | Карнизный шыңы, 4075 м | Пик Карнизный, 4075 м | Karniznyi Peak, 4075 m |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Kazakh and Russian are my own languages. The first texts were written by Bolt.new and later keys by Claude; I read every page in all three languages on the deployed site and compared them with English. Corrected: «кенес» → «кенеп» (canvas) and «карточка фокустары» → «карта фокустары» (Exchange 3), the captions of two photos (Exchange 5) and the card tricks replaced by the piano (Exchange 4). All 132 keys exist in all three files (checked by a script and by the review) |
| How the switch keeps the visitor on the same page | the KZ / RU / EN buttons only call `setLang()` in `js/i18n.js`: the texts change in place, the URL's `?lang=` is replaced with `history.replaceState`, localStorage keeps the choice, and every internal link gets `?lang=`; tests T-02, T-03, T-04 |
| `lang` attribute per language | `js/i18n.js` sets `<html lang="kk">`, `lang="ru"` or `lang="en"` with the texts, together with the translated `<title>`, meta description and `aria-label`s; checked in T-02 and T-04 |
| UTF-8 and Kazakh letters checked on the deployed site | every page has `<meta charset="UTF-8">` and the files are saved as UTF-8; on https://saltanat-dev.free.nf the letters ә ғ қ ң ө ұ ү һ і show correctly in Microsoft Edge and in Google Chrome on Android (T-15) |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-04, US-01 | T-06 | PASS |
| AC-02 | FR-02, US-02 | T-02, T-04, T-15 | PASS |
| AC-03 | FR-03, US-03 | T-03, T-04 | PASS |
| AC-04 | FR-07, US-04 | T-17 | PASS |
| AC-05 | FR-08, US-05, NFR-05 | T-08 | PASS |
| AC-06 | NFR-01, US-06 | T-05, T-10 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | open each of the 5 pages, count the menu links, check the marked one | 5 links on every page, the current page marked aria-current | 5 links on every page, the current page marked | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-02 | language switching | about.html?lang=en, click KZ | texts, title and html lang in Kazakh, no empty text, still on about.html | lang=kk, title "Мен туралы — Салтанат Султанахмет", 0 empty texts, URL about.html?lang=kk | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-03 | language switching | Hobbies, click RU, then Projects in the menu | Projects in Russian, URL ?lang=ru | /projects.html?lang=ru, lang=ru, heading "Проекты" | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-04 | language switching (regression of the CP4 bug) | about.html?lang=ru, click KZ, reload | stays ?lang=kk and Kazakh | first seen FAIL on the deployed site (Russian came back); after the fix ?lang=kk, lang=kk locally and on the deployed site | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server; deployed site, Microsoft Edge (laptop) and Google Chrome (Android phone) |
| T-05 | responsive layout | 6 pages x 3 languages at 320 and 375 px; press the menu button | no horizontal scroll; the menu opens | no horizontal scroll on any page (the review had found 320 px overflow on Contact and on Home in Kazakh; fixed); the menu opened | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-06 | responsive layout | Home at 1280x800 and on iPhone 13 (390x844) | name, programme line, Projects and Contact buttons visible without scrolling | all four visible on both | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-07 | links | collect every link on every page and request each internal one | no broken internal link; GitHub and mailto present | 13 distinct links, none broken; github.com/CodeBySaltanat and mailto:s_sultanakhmet@kbtu.kz | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-08 | forms | Contact in Kazakh: empty submit; invalid e-mail; valid input | 3 Kazakh errors; an e-mail error; valid input opens mailto: and keeps the text | 3 errors in Kazakh, e-mail error, mailto: request started, the message kept and the fallback note shown | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-09 | accessibility | axe-core 4.10.2, WCAG 2 A/AA, all 6 pages | 0 violations | first run: color-contrast on every page (3.44:1); after the fix 0 violations on all 6 pages | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-10 | browser compatibility | switch languages, open a photo, open the menu on a laptop and on a phone | same layout, everything works | everything works in Microsoft Edge on my laptop and in Google Chrome on my Android phone | PASS | deployed site, Microsoft Edge (laptop) and Google Chrome (Android phone) |
| T-11 | error handling | block every .jpg request on Hobbies | every image keeps its alt text, layout intact | first run FAIL (an empty lightbox img); after the fix 0 images without alt, captions shown, no horizontal scroll | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-12 | error handling (deployed-site) | open https://saltanat-dev.free.nf/nope.html | our own 404 page with a link home | the site's own "404 — page not found" page with "Back to the home page" | PASS | deployed site, Microsoft Edge (laptop) and Google Chrome (Android phone) |
| T-13 | deployed-site | type http://saltanat-dev.free.nf | redirected to https:// with the lock | the address ends on https:// with the lock | PASS | deployed site, Microsoft Edge (laptop) and Google Chrome (Android phone) |
| T-14 | accessibility | Hobbies: Tab to a picture, Enter, then Esc | the picture opens large; Esc closes it | Enter opened the dialog, Escape closed it | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |
| T-15 | deployed-site / language switching | read the pages in KZ, RU, EN on the hosting | Kazakh letters ә ғ қ ң ө ұ ү һ і and Cyrillic correct | all letters correct in all three languages | PASS | deployed site, Microsoft Edge (laptop) and Google Chrome (Android phone) |
| T-16 | deployed-site | open every page on the hosting and look at every image and font | every image and style loads | every image loads | PASS | deployed site, Microsoft Edge (laptop) and Google Chrome (Android phone) |
| T-17 | navigation / content (AC-04) | open Projects in each language | 4 cards, each with course, individual or team, technologies | 4 cards, each with Technologies and My role lines | PASS | local copy, Playwright 1.x Chromium (Linux), python -m http.server |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Playwright test script (`evidence/playwright-tests.cjs`) | T-01 to T-09, T-11, T-14, T-17 on a local copy, Chromium | run 1: 2 FAIL (T-09, T-11), both fixed; final run: 12 PASS, 0 page errors (`evidence/test-run-*.txt`) |
| axe-core 4.10.2 (inside the script, T-09) | WCAG 2 A and AA on all 6 pages | run 1: color-contrast 3.44:1 on every page; final: 0 violations |
| W3C Nu HTML Checker, online, on the deployed URL | https://saltanat-dev.free.nf/ and /hobbies.html | not usable: InfinityFree answered the validator with its anti-bot page (`<html><body><script src="/aes.js">`), so it validated that page, not mine: 3 errors (no doctype, no charset, no title) and 2 warnings, all about the host's page — a hosting limitation (9.1) |
| W3C Nu HTML Checker (vnu-jar 24.10.17), run on the files | all 6 pages, `style.css`, `fonts.css` | first run: 1 error (`<img>` without `src` in the lightbox), fixed with `src="data:,"`; final: 0 errors, 26 info warnings ("Empty heading", "Section lacks heading") because the headings are filled by JavaScript from the dictionaries (design decision 1) |
| Lighthouse (Microsoft Edge DevTools, mobile, Home, deployed, 18:36) | performance, accessibility, best practices, SEO | 84 / 100 / 96 / 100; note from Lighthouse: the test URL was redirected to `index.html?lang=en&i=1` (InfinityFree's bot check) |

```text
Lighthouse, https://saltanat-dev.free.nf/index.html?lang=en, mobile, 2026-12-11 18:36:
Performance 84 · Accessibility 100 · Best Practices 96 · SEO 100

W3C Nu HTML Checker (vnu-jar 24.10.17) on site/*.html, style.css, fonts.css — final run:
"site/404.html":37.7-37.58: info warning: Empty heading.
"site/about.html":36.5-36.61: info warning: Empty heading.
"site/about.html":46.11-46.43: info warning: Empty heading.
"site/about.html":54.11-54.49: info warning: Empty heading.
"site/about.html":58.11-58.46: info warning: Empty heading.
"site/about.html":62.11-62.45: info warning: Empty heading.
"site/contact.html":36.5-36.63: info warning: Empty heading.
"site/contact.html":41.9-41.44: info warning: Empty heading.
"site/contact.html":65.9-65.39: info warning: Empty heading.
"site/contact.html":67.9-67.43: info warning: Empty heading.
"site/hobbies.html":36.5-36.63: info warning: Empty heading.
"site/hobbies.html":51.11-51.63: info warning: Empty heading.
"site/hobbies.html":59.9-59.65: info warning: Empty heading.
"site/hobbies.html":81.9-81.59: info warning: Empty heading.
"site/hobbies.html":86.11-86.38: info warning: Empty heading.
"site/hobbies.html":121.9-121.59: info warning: Empty heading.
"site/index.html":78.9-78.41: info warning: Empty heading.
"site/index.html":82.9-82.41: info warning: Empty heading.
"site/index.html":86.9-86.41: info warning: Empty heading.
"site/index.html":76.5-76.67: info warning: Section lacks heading. Consider using “h2”-“h6” elements to add identifying headings to all sections, or else use a “div” element instead for any cases where no heading is needed.
"site/index.html":96.5-96.64: info warning: Section lacks heading. Consider using “h2”-“h6” elements to add identifying headings to all sections, or else use a “div” element instead for any cases where no heading is needed.
"site/projects.html":36.5-36.64: info warning: Empty heading.
"site/projects.html":41.9-41.41: info warning: Empty heading.
"site/projects.html":47.9-47.41: info warning: Empty heading.
"site/projects.html":53.9-53.41: info warning: Empty heading.
"site/projects.html":59.9-59.41: info warning: Empty heading.

Playwright + axe-core, final run (evidence/test-run-3-final.txt):
T-01 PASS - index: 5 links, current "Home"; about: 5 links, current "About"; hobbies: 5 links, current "Hobbies"; projects: 5 links, current "Projects"; contact: 5 links, current "Contact"
T-02 PASS - lang=kk, title "Мен туралы — Салтанат Султанахмет", empty texts 0, still on about.html?lang=kk
T-03 PASS - /projects.html?lang=ru, lang=ru, heading "Проекты"
T-04 PASS - after the click and a reload: ?lang=kk lang=kk
T-05 PASS - 6 pages x 3 languages at 320 and 375 px, horizontal scroll on: no page; the menu button opened the navigation: true
T-06 PASS - desktop 1280x800: {"name":true,"role":true,"proj":true,"contact":true}; iPhone 13 390x844: {"name":true,"role":true,"proj":true,"contact":true}
T-07 PASS - 13 distinct links; broken internal: none; external: https://github.com/CodeBySaltanat, mailto:s_sultanakhmet@kbtu.kz
T-08 PASS - empty submit: 3 errors in Kazakh ("Атыңызды енгізіңіз."); invalid e-mail: "Дұрыс электрондық пошта мекенжайын енгізіңіз."; valid input: mailto request mailto:s_sultanakhmet@kbtu.kz?subject=%D0%A5%D0%B0%D0%B1%D0%; after it the message is kept ("Hello") and the note says "Пошта қолданбасы ашылмаса, s_sultanakhmet@kbtu.kz мекенжайына жазыңыз."
T-09 PASS - index: 0 violations; about: 0 violations; hobbies: 0 violations; projects: 0 violations; contact: 0 violations; 404: 0 violations
T-11 PASS - all .jpg requests blocked: images without alt 0, captions still shown, layout intact (no horizontal scroll: true)
T-14 PASS - Enter on the first picture opened the dialog: true; Escape closed it: true
T-17 PASS - kk: 4 cards, 4 with technologies and role; ru: 4 cards, 4 with technologies and role; en: 4 cards, 4 with technologies and role
page errors: none
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| a friend, on her Android phone (Chrome), on the deployed site | opened the site, switched KZ / RU / EN, opened the photos on Hobbies, sent the contact form empty | in Kazakh and Russian my name on the Home screen was cut off at the top (`evidence/user-test-name-cut-kk-phone.jpg`); the photos opened; the empty form was not sent and showed three errors (`evidence/user-test-contact-form-phone.jpg`) | the hero text no longer sits absolutely inside a fixed-height box: the SVG became the background and the text box grows with its content (commit e9ec2bb); T-06 checks it at phone width |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | done | free SSL certificate issued on InfinityFree; `.htaccess` redirects HTTP to HTTPS (T-13 PASS) and sends HSTS when the host allows headers |
| Input validation | done | `js/contact.js` checks name, e-mail (pattern) and message before anything happens; messages in the current language, linked with `aria-describedby` (T-08); nothing is stored or sent to a server; every text is inserted with `textContent`, there is no `innerHTML` in `site/` |
| Secret handling | done | the site has no API, no key and no backend; no credentials of InfinityFree, GitHub or e-mail anywhere in `tsis-01/`; the checker's W2 found no key-like string |
| Authentication (`none`, or the threat model) | none | the site holds only public information, so there is nothing to protect behind a login |
| Graceful failure | done | a missing image keeps its alt text and caption (T-11); our own 404 page with absolute paths (T-12); the form keeps the text and shows the address if no mail app opens (T-08); without JavaScript the content is no longer hidden (the `.js` class) |
| Backup of source files | done | the source is in git on GitHub (branch `tsis-01`, tag `tsis-01-release`); `site-upload.zip` of each release; InfinityFree is only a copy |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | every implementation prompt named the FR, NFR and AC it served (e.g. Exchange 4: AC-02, AC-03, FR-03; Exchange 5: AC-01 to AC-06; Exchange 6: FR-01, FR-02/03, FR-08, NFR-03 to NFR-07) |
| Repository map | the Bolt prompt listed the files to create (pages, `i18n/*.js`, `js/i18n.js`); later prompts named the file to change (`js/i18n.js`), and `site/README.md` plus `site/AGENTS.md` describe the file map for any assistant |
| Constraints | static HTML/CSS/JS without a build step, InfinityFree, three languages with identical keys, the privacy rules of 3.2, free tools only, no invented facts — repeated in the prompts and fixed in `AGENTS.md` |
| Relevant files | the assistant received the whole `site/` (the Bolt zip, then each commit), my own photos, and the reviewer got `site-review.zip` of commit e9ec2bb |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

Sent in a new Claude chat (Claude Opus 5.5) with `site-review.zip` (site/ of commit e9ec2bb) attached;
the full answer is Exchange 6 in `ai-evidence.md`.

```text
Act as a code reviewer for my personal website (attached: site/). Review it against my requirements: FR-01 five pages with the same navigation; FR-02/FR-03 a KZ/RU/EN switch that keeps the page and the chosen language; FR-08 a contact form validated in the browser that opens a mailto: link and stores nothing; NFR-03 accessibility (WCAG 2 AA, keyboard, alt texts); NFR-04 privacy (no student ID, phone, address, grades, personal e-mail); NFR-05 security (HTTPS only, no secrets, no innerHTML with user input); NFR-06 performance (images under 300 KB, no external JS libraries); NFR-07 maintainability (all texts only in i18n/kk.js, ru.js, en.js with identical keys). Read the files only; do not rewrite the site. List at most 8 findings, each with the file and line, the requirement it concerns, why it matters, and a concrete suggested change. Say which findings you are unsure about.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Finding 1: `js/contact.js` calls `form.reset()` after `mailto:`, so the message is lost when no mail app opens (FR-08) | accepted | a visitor on a lab PC would lose the text; I reproduced the reset in the browser | `form.reset()` removed, a translated note with the address is shown; T-08 checks that the text is kept (aac92b7) |
| 2 | Finding 2: the error messages are not linked to their fields (`contact.html`, NFR-03) | accepted | a screen reader said "invalid" without the reason | `aria-describedby` and `aria-required` on the three fields; axe 0 violations (T-09) |
| 3 | Finding 4: input and language-button borders `#a9cbe6` have 1.7:1 contrast (NFR-03, WCAG 1.4.11) | accepted | I checked the colour pair: 1.7:1, below 3:1 | borders `#6f93b3` (3.2:1) in `style.css` |
| 4 | Finding 5: horizontal scroll at 320 px on Contact and on Home in Kazakh (NFR-03, WCAG 1.4.10) | accepted | my own T-05 tested only 375 px, so I had missed it | `minmax(0, 1fr)` columns, inputs `width: 100%; min-width: 0`, wrapping headings; T-05 now runs at 320 and 375 px in all languages: PASS |
| 5 | Finding 7: `404.html` uses relative paths, so a deeper missing address loses styles and texts (FR-01, FR-02) | accepted | the reviewer was unsure; the cause is real for paths like `/projects/old` | every path in `404.html` starts with `/`; T-12 on the deployed site |
| 6 | Finding 3: animations that never stop need a pause button (NFR-03, WCAG 2.2.2) | corrected | a pause button would add one more control for three decorative effects | instead, each animation stops by itself within 5 seconds (mountains 2 × 2.5 s, ornament one turn, cursor 4 blinks); "reduce motion" still turns all of them off |
| 7 | Finding 6: `aria-label`s and the terminal are hard-coded in English (NFR-07, WCAG 3.1.2) | corrected | the labels must follow the language, but the terminal commands are code and my name is a proper noun | a new `data-i18n-aria` attribute in `js/i18n.js` and 4 new keys in all three files; `whoami`, `cat skills.txt` and my name stay as they are |
| 8 | Finding 8: content disappears without JavaScript; add a `js` class and a `<noscript>` text (NFR-03) | corrected | the `js` class is right, but a `<noscript>` text would put a visible text outside the dictionaries (NFR-07) | `<html>` gets the class `js` first, `.reveal` is hidden only under `.js`; no `<noscript>` text |
| 9 | Minor point: Google Fonts send each visitor's IP address to Google although the footer says no data is collected (NFR-04) | accepted | my privacy note must be true | the two fonts are self-hosted in `assets/fonts/` with their OFL licences (`fonts.css`); no request leaves my domain |
| 10 | Minor point: blur the race number "429" in `peak-4120.jpg` (NFR-04) | rejected | my own reason: it is just my personal number from the mass ascent at the mountaineering camp, and I see no reason to hide it; it is not one of my private details in 3.2 | the photo stays unchanged; the decision is recorded in 3.2 by the public details |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://saltanat-dev.free.nf |
| Final commit | aac92b7 (the `site/` uploaded to `htdocs/`) |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free plan: a JavaScript bot check (`aes.js`, the `&i=1` redirect) blocks automated tools such as the online W3C validator and curl; no outgoing mail from PHP (hence the `mailto:` form); daily hit and file-count limits; uploads only through the File Manager or FTP |
| Known limitations | the texts are filled by JavaScript, so without JavaScript the headings are empty (design decision 1; 26 validator info warnings); the form needs a mail app (the address is shown as a fallback); no photo for dance; Lighthouse Performance 84 on mobile |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | KZ, RU, EN on every page; the clicked language stays after a reload (T-04, T-15) |
| Every navigation path | PASS | every menu item and button on every page, and the 404 page with its link home (T-10, T-12) |
| Every asset (images, fonts, styles) | PASS | every photo and drawing, the styles and the self-hosted fonts load (T-16) |
| Every form | PASS | the contact form: empty input shows three errors, valid input opens the mail app (T-08 locally, my friend's test on the hosting) |
| Mobile layout | PASS | Google Chrome on my Android phone: the menu button, the full name in all languages, no sideways scroll (T-10, `evidence/launch-mobile.png`) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the checker run is clean |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

What changed after the first launch request
Bolt created the first version of my website from a single request. It looked nice, but it wasn’t complete. There was no “Contact” button on the main page, the project cards didn’t indicate which technologies I had used, and the captions for some of the photos were incorrect. The project also included unnecessary files that weren’t needed by the site, and there was an error with language switching. First, I fixed these errors. After that, I asked the ai to modify the “Hobbies” page: to organize it better, add a piano to “My Hobbies,” and make the page more interactive. Now it has a diagram of my mountain peaks, numbers that increase in size, and photos that enlarge when you click on them. As a result, the website no longer looks awkward, and the languages have changed correctly.

What I checked myself
I discovered a language error on the live website: after I selected the language and reloaded the page, the old language returned. After the fix, I checked it again. I also checked that the 404 page works, that the site always opens via the HTTPS protocol, and that the Kazakh letters look correct. I opened the site in two browsers and ran Lighthouse. The results were 84 for performance, 100 for accessibility, 96 for recommendations, and 100 for SEO. My friend tested the website on her phone and found that my name on the main page had been removed, so I fixed it. The code check revealed another issue: some pages were too wide on a very small screen of 320 pixels. I fixed both problems, so now the visitor’s input isn’t lost in the form.

What did the artificial intelligence get wrong, and what did I decide?
The AI wrote that my school is located in Almaty, but it’s actually in Kyzylorda, even though I mentioned the exact address with a link. It also wrote captions for the photos that didn’t match the photos themselves. I corrected both issues because only I know these facts about my life. The review also suggested blurring the racing number 429 on my photo from the top. I decided not to blur it out because it’s just my personal number from the mass ascent to the peak, and I see no reason to hide it.

What limitations remain?
All texts on the website are loaded using JavaScript. This is good because all three languages are stored in one place, but if JavaScript is disabled, the pages remain empty. The performance in Lighthouse is 84 points, which is the lowest of my metrics. I also couldn’t check my HTML code using an online validator because the security of my free hosting blocks it.

What I would like to improve next:
First, I want to increase performance, for example, by making the photos smaller and lighter. Second, I want to check my HTML code in a different way by uploading the files to a validator instead of giving it a link. Third, I want to add more valuable content to the website and make the interactivity smoother and more unconventional.
