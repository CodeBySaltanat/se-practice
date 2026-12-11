# Personal website — Saltanat Sultanakhmet

A static personal website (TSIS 01, AI-Driven Software Engineering, KBTU) in Kazakh, Russian and
English. Live at **https://saltanat-dev.free.nf**.

## What it is

Six pages: `index.html` (Home), `about.html`, `hobbies.html`, `projects.html`, `contact.html` and
`404.html`. Plain HTML, CSS and vanilla JavaScript: no framework, no build step, no npm packages.

| Path | Role |
| --- | --- |
| `*.html` | the pages; they hold only `data-i18n` keys, no visible text |
| `i18n/kk.js`, `i18n/ru.js`, `i18n/en.js` | all texts, one object per language, identical keys |
| `js/i18n.js` | the language engine: `?lang=`, then localStorage, then the browser, then English |
| `js/main.js` | the mobile menu |
| `js/contact.js` | the contact form: validation in the browser, then a `mailto:` link |
| `style.css`, `fonts.css` | the stylesheet (colours as CSS variables) and the self-hosted fonts |
| `js/effects.js` | reveal on scroll, counters, parallax, the lightbox and the peaks chart |
| `assets/img/` | my own photos and drawings, compressed, metadata removed |
| `.htaccess` | HTTPS redirect and the 404 page on InfinityFree |

## How to run it

Open `index.html` in a browser, or serve the folder locally:

```text
python -m http.server 8000     # then open http://localhost:8000
```

## How to deploy it

Upload the contents of this folder (not the folder itself) to `htdocs/` of the InfinityFree account
with the File Manager or FTP. Keep `.htaccess`. Check https://saltanat-dev.free.nf in all three
languages afterwards.

## Licences of reused parts

| Part | Licence |
| --- | --- |
| Cormorant Garamond and Manrope (Google Fonts), self-hosted in `assets/fonts/` from the @fontsource packages | SIL Open Font License 1.1 (licence files in `assets/fonts/`) |
| Photos and drawings in `assets/img/` | my own; the summit photos were taken by a friend on my phone, with the friend's agreement |
| Mountain SVG on Home | drawn in code for this site |

No other template, framework, icon set or library is used.
