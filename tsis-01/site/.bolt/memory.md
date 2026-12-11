# Project memory

## Product intent & audience

- Personal website of Saltanat Sultanakhmet: 3rd-year Information Systems student at KBTU, Almaty (true facts only; nothing invented).
- Plain static site — HTML, CSS, vanilla JS only; no frameworks, build step, or npm; deployable as-is to free InfinityFree hosting.
- Pages: `index.html`, `about.html`, `hobbies.html`, `projects.html`, `contact.html`, `404.html`; shared header/footer.
- Audience: recruiters, peers, general visitors; trilingual (Kazakh, Russian, English).

## Brand personality & voice

- Warm, personal, aspirational: student portfolio blending IT skills with rich hobbies (dance, art, mountaineering).
- Voice: sincere, concise; real Kazakh/Russian copy, not machine-English-style filler.

## Visual design & UX direction

- Palette: soft pastel pink, light blue, white, light natural tones; glassy translucent cards.
- Hero: misty mountain layers as inline SVG.
- Typography: Cormorant Garamond (headings), Manrope (body) via Google Fonts.
- Gentle fade-in animations; visually distinctive but navigation stays obvious.
- Responsive from 320 px; hamburger menu below 768 px.
- Accessibility: translated alt texts, contrast ≥ 4.5:1, visible keyboard focus, `aria-current` for active nav item.

## Decisions, constraints & rationale

- i18n: texts in `i18n/kk.js|ru.js|en.js` as `window.I18N.kk/.ru/.en` with identical keys; HTML uses `data-i18n`; `js/i18n.js` resolves language via `?lang=` → localStorage → browser → English, sets `<html lang>`, `<title>`, meta description, and appends `?lang=` to internal links.
- Contact: GitHub (github.com/CodeBySaltanat), university e-mail (s_sultanakhmet@kbtu.kz), client-side validated form (name, e-mail, message) with localized errors; valid input opens `mailto:`; no server sends.
- Image paths reserved (user will add files): `assets/img/portrait.jpg`, `peak-flag.jpg`, `ridge.jpg`, `helmet.jpg`, `peak-4120.jpg`, `drawing-1/2/3.jpg`.
- 404 on free hosting requires `.htaccess` with `ErrorDocument 404 /404.html` — user must add at upload.
- First version delivered; all translation keys verified identical across the three language files.

## Open questions & assumptions

- Image assets not yet provided; pages reference them ahead of upload.
- Content is first-version; may need updates as projects/hobbies evolve (e.g., new projects, more peaks).
- Assumed InfinityFree remains the target host; no analytics or server-side features planned.