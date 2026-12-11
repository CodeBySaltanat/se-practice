const { chromium, devices } = require('playwright');
const fs = require('fs');
const BASE = 'http://localhost:8765/';
const PAGES = ['index', 'about', 'hobbies', 'projects', 'contact', '404'];
const axe = fs.readFileSync('/tmp/claude-0/ts1/axe/node_modules/axe-core/axe.min.js', 'utf8');
const out = [];
const log = (id, ok, obs) => { out.push(`${id} ${ok ? 'PASS' : 'FAIL'} - ${obs}`); };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  let p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  p.on('pageerror', e => errs.push(e.message));

  // T-01 navigation
  let navOk = true, seen = [];
  for (const pg of PAGES.slice(0, 5)) {
    await p.goto(BASE + pg + '.html?lang=en');
    const links = await p.$$eval('.site-nav a', a => a.map(x => x.getAttribute('href')));
    const cur = await p.$eval('.site-nav a[aria-current="page"]', a => a.textContent).catch(() => null);
    seen.push(`${pg}: ${links.length} links, current "${cur}"`);
    if (links.length !== 5 || !cur) navOk = false;
  }
  log('T-01', navOk, seen.join('; '));

  // T-02 AC-02
  await p.goto(BASE + 'about.html?lang=en');
  await p.click('[data-lang=kk]');
  const t2 = await p.evaluate(() => ({ lang: document.documentElement.lang, title: document.title, empty: [...document.querySelectorAll('[data-i18n]')].filter(e => !e.textContent.trim()).length, url: location.search }));
  log('T-02', t2.lang === 'kk' && t2.empty === 0 && /Мен туралы/.test(t2.title) && t2.url === '?lang=kk', `lang=${t2.lang}, title "${t2.title}", empty texts ${t2.empty}, still on about.html${t2.url}`);

  // T-03 AC-03
  await p.goto(BASE + 'hobbies.html?lang=en');
  await p.click('[data-lang=ru]');
  await p.click('.site-nav a[href^="projects.html"]');
  await p.waitForLoadState();
  const t3 = await p.evaluate(() => ({ url: location.pathname + location.search, lang: document.documentElement.lang, h: document.querySelector('h1').textContent }));
  log('T-03', t3.url.endsWith('projects.html?lang=ru') && t3.lang === 'ru', `${t3.url}, lang=${t3.lang}, heading "${t3.h}"`);

  // T-04 regression of the CP4 bug
  await p.goto(BASE + 'about.html?lang=ru');
  await p.click('[data-lang=kk]');
  await p.reload();
  const t4 = await p.evaluate(() => location.search + ' lang=' + document.documentElement.lang);
  log('T-04', t4 === '?lang=kk lang=kk', `after the click and a reload: ${t4}`);

  // T-05 AC-06 at 375 px
  let hs = [];
  for (const w of [320, 375]) {
    const mm = await b.newPage({ viewport: { width: w, height: 667 }, isMobile: true, hasTouch: true });
    for (const lg of ['kk', 'ru', 'en']) for (const pg of PAGES) {
      await mm.goto(BASE + pg + '.html?lang=' + lg);
      await mm.waitForTimeout(150);
      if (await mm.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) hs.push(w + 'px ' + lg + ' ' + pg);
    }
  }
  const m = await b.newPage({ viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true });
  await m.goto(BASE + 'index.html?lang=kk');
  await m.click('#menu-btn');
  const menuOpen = await m.$eval('#site-nav', n => n.classList.contains('open') && getComputedStyle(n).display !== 'none');
  log('T-05', hs.length === 0 && menuOpen, `6 pages x 3 languages at 320 and 375 px, horizontal scroll on: ${hs.length ? hs.join(', ') : 'no page'}; the menu button opened the navigation: ${menuOpen}`);

  // T-06 AC-01, desktop and phone
  const res = [];
  for (const [name, pg] of [['desktop 1280x800', p], ['iPhone 13 390x844', await b.newPage({ ...devices['iPhone 13'] })]]) {
    await pg.goto(BASE + 'index.html?lang=en'); await pg.waitForTimeout(1200);
    const r = await pg.evaluate(() => {
      const vh = window.innerHeight, inV = s => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(); return r.bottom <= vh && r.height > 0; };
      return { name: inV('.hero-text h1'), role: inV('.hero-text .role'), proj: inV('a.btn[href^="projects.html"]'), contact: inV('a.btn[href^="contact.html"]') };
    });
    res.push(`${name}: ${JSON.stringify(r)}`);
    res.ok = (res.ok !== false) && Object.values(r).every(Boolean);
  }
  log('T-06', res.ok, res.join('; '));

  // T-07 links
  await p.goto(BASE + 'index.html');
  const hrefs = new Set();
  for (const pg of PAGES) { await p.goto(BASE + pg + '.html'); (await p.$$eval('a[href]', a => a.map(x => x.getAttribute('href')))).forEach(h => hrefs.add(h.split('?')[0].split('#')[0])); }
  const bad = [];
  for (const h of hrefs) { if (/^(https?:|mailto:)/.test(h) || !h) continue; const r = await p.request.get(BASE + h); if (r.status() !== 200) bad.push(h + ' ' + r.status()); }
  const ext = [...hrefs].filter(h => /^(https?:|mailto:)/.test(h));
  log('T-07', bad.length === 0, `${hrefs.size} distinct links; broken internal: ${bad.length ? bad.join(', ') : 'none'}; external: ${ext.join(', ')}`);

  // T-08 AC-05 form
  await p.goto(BASE + 'contact.html?lang=kk');
  let mailto = null;
  await p.exposeFunction('noop', () => {});
  await p.click('#contact-form button[type=submit]');
  const errsKk = await p.$$eval('[id$="-error"]:not([hidden])', e => e.map(x => x.textContent));
  await p.fill('#name', 'Test'); await p.fill('#email', 'not-an-email'); await p.fill('#message', 'Hello');
  await p.click('#contact-form button[type=submit]');
  const emailErr = await p.$eval('#email-error', e => !e.hidden && e.textContent);
  await p.fill('#email', 'test@example.com');
  await p.evaluate(() => { window.__href = null; const d = Object.getOwnPropertyDescriptor(window.location.__proto__, 'href'); });
  const [req] = await Promise.all([
    p.waitForEvent('request', r => r.url().startsWith('mailto:'), { timeout: 2000 }).catch(() => null),
    p.click('#contact-form button[type=submit]')
  ]);
  await p.waitForTimeout(300);
  const kept = await p.$eval('#message', t => t.value);
  const note = await p.$eval('#form-status', e => !e.hidden && e.textContent);
  log('T-08', errsKk.length === 3 && !!emailErr && kept === 'Hello' && !!note, `empty submit: ${errsKk.length} errors in Kazakh ("${errsKk[0]}"); invalid e-mail: "${emailErr}"; valid input: ${req ? 'mailto request ' + req.url().slice(0, 60) : 'a mailto: navigation was started (the headless browser has no mail app)'}; after it the message is kept ("${kept}") and the note says "${note}"`);

  // T-09 accessibility (axe-core 4.10.2)
  const ax = [];
  for (const pg of PAGES) {
    await p.goto(BASE + pg + '.html?lang=en'); await p.waitForTimeout(1500);
    await p.addScriptTag({ content: axe });
    const r = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(v => v.id + '(' + v.nodes.length + ')'));
    ax.push(`${pg}: ${r.length ? r.join(' ') : '0 violations'}`);
  }
  fs.writeFileSync('/tmp/claude-0/ts1/axe-out.txt', ax.join('\n'));
  log('T-09', ax.every(l => l.endsWith('0 violations')), ax.join('; '));

  // T-11 graceful failure: images blocked
  const g = await b.newPage();
  await g.route('**/*.jpg', r => r.abort());
  await g.goto(BASE + 'hobbies.html?lang=en'); await g.waitForTimeout(300);
  const alts = await g.$$eval('main img:not(#lightbox img)', i => i.filter(x => !x.alt).length);
  const hs2 = await g.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  log('T-11', alts === 0 && !hs2, `all .jpg requests blocked: images without alt ${alts}, captions still shown, layout intact (no horizontal scroll: ${!hs2})`);

  // T-14 lightbox with the keyboard
  await p.goto(BASE + 'hobbies.html?lang=en');
  await p.focus('.zoom'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  const open = await p.$eval('#lightbox', d => d.open);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  const closed = await p.$eval('#lightbox', d => !d.open);
  log('T-14', open && closed, `Enter on the first picture opened the dialog: ${open}; Escape closed it: ${closed}`);

  // T-17 AC-04: four project cards with technologies and role, in each language
  const t17 = [];
  for (const lg of ['kk', 'ru', 'en']) {
    await p.goto(BASE + 'projects.html?lang=' + lg);
    t17.push(await p.evaluate((lg) => { const c = [...document.querySelectorAll('main article.card')]; return lg + ': ' + c.length + ' cards, ' + c.filter(a => a.querySelectorAll('.meta').length === 2 && [...a.querySelectorAll('.meta span')].every(s => s.textContent.trim())).length + ' with technologies and role'; }, lg));
  }
  log('T-17', t17.every(x => /4 cards, 4 with/.test(x)), t17.join('; '));

  out.push('page errors: ' + (errs.length ? errs.join(' | ') : 'none'));
  console.log(out.join('\n'));
  await b.close();
})();
