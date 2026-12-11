# AGENTS.md — instructions for any coding assistant working on this site

## Scope

The personal website of Saltanat Sultanakhmet (TSIS 01): six static pages in Kazakh, Russian and
English, hosted on InfinityFree at https://saltanat-dev.free.nf. Only true facts about the owner.
Out of scope: a backend, a database, a login, analytics, cookies, any paid service.

## Commands

- Run locally: `python -m http.server 8000` in this folder, then open http://localhost:8000
- Check that the three dictionaries have the same keys: open the site in each language, or compare
  `Object.keys(window.I18N.kk|ru|en)` in the browser console.
- Deploy: upload the folder contents to `htdocs/` on InfinityFree (File Manager or FTP). No build.

## Conventions

- HTML holds structure only; every visible text is a key in `i18n/kk.js`, `ru.js` and `en.js`.
  A new text means one new key in **all three** files, translated, not copied in English.
- Insert texts with `textContent`, never `innerHTML`.
- One stylesheet, `style.css`; colours only through the CSS variables at its top.
- Images: own files only, under 300 KB, EXIF removed, with a translated `data-i18n-alt` and caption.
- Semantic HTML (`header`, `nav`, `main`, `section`, `figure`, `footer`), visible keyboard focus.

## Forbidden

- Never publish a student ID, phone number, home address, grades, documents or the personal Gmail.
- Never invent achievements, projects or quotes; never add another person's photo without permission.
- Never commit credentials (InfinityFree, FTP, e-mail, GitHub); never add npm packages or a build step.

## Acceptance criteria (done when all hold)

- AC-01 Home shows the name, "Information Systems, KBTU, 3rd year" and buttons to Projects and Contact
  without scrolling, on desktop and phone.
- AC-02 Clicking KZ on any page changes all texts, the title and `<html lang>` to Kazakh on the same page.
- AC-03 A language chosen on one page is kept when another page is opened (`?lang=` in the URL).
- AC-04 Projects shows four cards with the course, individual or team, a description and technologies.
- AC-05 The contact form shows an error in the current language for an empty message or an invalid
  e-mail, sends nothing, and opens the mail app only for valid input.
- AC-06 At 375 px there is no horizontal scroll, the menu button opens the navigation, images scale.
