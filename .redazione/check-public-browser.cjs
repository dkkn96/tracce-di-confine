'use strict';

if (process.platform === 'darwin') {
  console.error('Refusing to start browser automation on Darwin/macOS; run this check in the Linux Actions workflow.');
  process.exit(2);
}
if (process.platform !== 'linux') {
  console.error(`This browser check runs on Linux only; refusing to start on ${process.platform}.`);
  process.exit(2);
}

const assert = require('node:assert/strict');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const PUBLISHED_BASE = 'https://dkkn96.github.io/tracce-di-confine/';
const CHROME = process.env.CHROME_BIN || '/usr/bin/google-chrome';
const EXPECTED_PLAYWRIGHT = '1.62.1';
const WIDTHS = [320, 375, 768, 1024, 1440];
const LANGS = ['it', 'en', 'sl'];
const ROUTES = {
  it: {
    home: '/index.html',
    study: '/studi/bambini-esuli-di-pola/index.html',
    reading: '/letture/pola-due-infanzie/index.html'
  },
  en: {
    home: '/en/index.html',
    study: '/en/studi/bambini-esuli-di-pola/index.html',
    reading: '/en/letture/pola-due-infanzie/index.html'
  },
  sl: {
    home: '/sl/index.html',
    study: '/sl/studi/bambini-esuli-di-pola/index.html',
    reading: '/sl/letture/pola-due-infanzie/index.html'
  }
};
const READING_TITLES = {
  it: /due infanzie/i,
  en: /two childhoods/i,
  sl: /dve otroštvi/i
};
const FOCUSED_ROUTES = {
  it: {
    newspapers: '/studi/una-piazza-due-stati/index.html',
    franjaPerson: '/persone/franja-bojc-bidovec/index.html',
    franjaDossier: '/studi/ospedale-franja/index.html'
  },
  en: {
    newspapers: '/en/studi/una-piazza-due-stati/index.html',
    franjaPerson: '/en/persone/franja-bojc-bidovec/index.html',
    franjaDossier: '/en/studi/ospedale-franja/index.html'
  },
  sl: {
    newspapers: '/sl/studi/una-piazza-due-stati/index.html',
    franjaPerson: '/sl/persone/franja-bojc-bidovec/index.html',
    franjaDossier: '/sl/studi/ospedale-franja/index.html'
  }
};
const FOCUSED_WIDTHS = [375, 1440];
const POLA_MAP_COPY = {
  it: ['Le storie di Pola', 'Silvio Zulle portò con sé i libri di scuola.'],
  en: ['Stories from Pula', 'Silvio Zulle took his schoolbooks with him.'],
  sl: ['Zgodbe iz Pulja', 'Silvio Zulle je s seboj vzel šolske knjige.']
};
const VIDEO_ID = 'hWRjMVX1Mo0';
const FRANJA_VIDEO_ID = '4pWkjHoOLRw';
const STUB_HTML = '<!doctype html><html lang="en"><meta charset="utf-8"><title>Local player stub</title><body>Remote player request intercepted by the local QA check.</body></html>';
const results = [];
const diagnostics = { pageErrors: [], localFailures: [], badLocalResponses: [] };
let server;
let baseURL = '';

function mime(file) {
  const ext = path.extname(file).toLowerCase();
  return ({
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
    '.woff': 'font/woff', '.woff2': 'font/woff2', '.pdf': 'application/pdf'
  })[ext] || 'application/octet-stream';
}

async function startServer() {
  assert.ok(fs.existsSync(path.join(ROOT, 'index.html')), `Repository root is missing index.html: ${ROOT}`);
  server = http.createServer(async (req, res) => {
    try {
      const requestURL = new URL(req.url || '/', 'http://127.0.0.1');
      const decoded = decodeURIComponent(requestURL.pathname);
      const relative = decoded === '/' || decoded.endsWith('/')
        ? path.join(decoded, 'index.html')
        : decoded;
      const target = path.resolve(ROOT, relative.replace(/^\/+/, ''));
      if (target !== ROOT && !target.startsWith(ROOT + path.sep)) {
        res.writeHead(403, { 'Cache-Control': 'no-store' });
        res.end('Forbidden');
        return;
      }
      const stat = await fsp.stat(target).catch(() => null);
      if (!stat?.isFile()) {
        res.writeHead(404, { 'Cache-Control': 'no-store' });
        res.end('Not found');
        return;
      }
      res.writeHead(200, {
        'Content-Type': mime(target),
        'Content-Length': stat.size,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
      });
      fs.createReadStream(target).pipe(res);
    } catch (error) {
      res.writeHead(400, { 'Cache-Control': 'no-store' });
      res.end(String(error));
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  baseURL = `http://127.0.0.1:${server.address().port}`;
}

function makeNetworkPolicy(context) {
  const origin = new URL(baseURL).origin;
  const state = { allowPlayer: false, external: [], stubbedPlayers: [] };
  context.route('**/*', async route => {
    const requestURL = route.request().url();
    let url;
    try { url = new URL(requestURL); } catch { return route.abort('blockedbyclient'); }
    if (url.origin === origin) return route.continue();
    state.external.push(url.href);
    const isExpectedPlayer = url.hostname === 'www.youtube-nocookie.com'
      && url.pathname === `/embed/${VIDEO_ID}`
      && url.searchParams.get('start') === '463'
      && url.searchParams.get('end') === '489';
    if (state.allowPlayer && isExpectedPlayer) {
      state.stubbedPlayers.push(url.href);
      return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: STUB_HTML });
    }
    return route.abort('blockedbyclient');
  });
  return state;
}

function instrument(page) {
  page.on('pageerror', error => diagnostics.pageErrors.push(`${page.url()} :: ${error.stack || error.message}`));
  page.on('console', message => {
    if (message.type() === 'error' && !/Failed to load resource/i.test(message.text())) {
      diagnostics.pageErrors.push(`${page.url()} :: console.error ${message.text()}`);
    }
  });
  page.on('requestfailed', request => {
    if (request.url().startsWith(baseURL) && !/ERR_ABORTED/i.test(request.failure()?.errorText || '')) {
      diagnostics.localFailures.push(`${page.url()} :: ${request.url()} :: ${request.failure()?.errorText || 'failed'}`);
    }
  });
  page.on('response', response => {
    if (response.url().startsWith(baseURL) && response.status() >= 400) {
      diagnostics.badLocalResponses.push(`${response.status()} ${response.url()}`);
    }
  });
}

async function check(name, fn) {
  try {
    const detail = await fn();
    results.push({ status: 'PASS', name, detail: detail || '' });
    console.log(`PASS ${name}${detail ? ` — ${detail}` : ''}`);
  } catch (error) {
    const detail = String(error?.stack || error).split('\n').slice(0, 3).join(' | ');
    results.push({ status: 'FAIL', name, detail });
    console.error(`FAIL ${name} — ${detail}`);
  }
}

async function open(page, route) {
  await page.goto(baseURL + route, { waitUntil: 'domcontentloaded', timeout: 20000 });
}

function routeKey(value) {
  let pathname = decodeURIComponent(value);
  pathname = pathname.replace(/index\.html$/i, '');
  if (!pathname.endsWith('/')) pathname += '/';
  return pathname;
}

async function assertRoute(page, expected, label) {
  await page.waitForURL(url => routeKey(url.pathname) === routeKey(expected), { timeout: 15000 });
  const actual = new URL(page.url());
  assert.equal(routeKey(actual.pathname), routeKey(expected), `${label}: unexpected route ${actual.pathname}`);
  assert.equal(actual.hash, '', `${label}: route unexpectedly depends on fragment ${actual.hash}`);
  return actual.pathname;
}

async function assertFragmentRoute(page, expected, hash, label) {
  await page.waitForURL(url => routeKey(url.pathname) === routeKey(expected) && url.hash === hash, { timeout: 15000 });
  const actual = new URL(page.url());
  assert.equal(routeKey(actual.pathname), routeKey(expected), `${label}: unexpected route ${actual.pathname}`);
  assert.equal(actual.hash, hash, `${label}: expected fragment ${hash}, received ${actual.hash}`);
  return `${actual.pathname}${actual.hash}`;
}

async function assertNoHorizontalOverflow(page, label, width) {
  const layout = await page.evaluate(() => ({
    client: document.documentElement.clientWidth,
    scroll: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
  }));
  assert.ok(layout.scroll <= layout.client + 1, `${label} ${width}px overflows: ${layout.scroll}/${layout.client}`);
  return `${width}px ${layout.scroll}/${layout.client}`;
}

async function mainReady(page, isHome = false) {
  const landmark = isHome ? page.locator('main .opening-questions a').first() : page.locator('main h1').first();
  await landmark.waitFor({ state: 'visible', timeout: 15000 });
  const text = (await page.locator('main').innerText()).trim();
  assert.ok(text.length > 35, `main content is too short (${text.length} characters)`);
  return text;
}

async function checkNamesAndReadingLink(page, lang) {
  const studyText = await mainReady(page);
  for (const name of [/Silvio Zulle/i, /Claudio/i, /Egea/i, /Lidia/i]) {
    assert.match(studyText, name, `${lang} study omits ${name}`);
  }
  const link = page.locator('main a[href*="pola-due-infanzie"]').first();
  await link.waitFor({ state: 'visible', timeout: 10000 });
  const resolved = await link.evaluate(anchor => anchor.href);
  assert.equal(routeKey(new URL(resolved).pathname), routeKey(ROUTES[lang].reading), `${lang} study link points to ${resolved}`);
  await link.click();
  await assertRoute(page, ROUTES[lang].reading, `${lang} studio → reading`);
  const readingText = await mainReady(page);
  assert.match(readingText, /Silvio Zulle/i, `${lang} reading omits Silvio Zulle`);
  assert.match(readingText, /Nelida Milani/i, `${lang} reading omits Nelida Milani`);
  await checkReadingSources(page, lang);
  return resolved;
}

async function checkJourney(browser, lang, javascriptEnabled) {
  const context = await browser.newContext({
    viewport: { width: 375, height: 900 },
    javaScriptEnabled: javascriptEnabled,
    locale: lang,
    serviceWorkers: 'block'
  });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, ROUTES[lang].home);
    let link;
    if (javascriptEnabled) {
      await mainReady(page, true);
      link = page.locator('main .opening-questions a[href*="bambini-esuli-di-pola"]').first();
    } else {
      link = page.locator('noscript .opening-questions a[href*="bambini-esuli-di-pola"]').first();
    }
    await link.waitFor({ state: 'visible', timeout: 15000 });
    const resolved = await link.evaluate(anchor => anchor.href);
    assert.equal(routeKey(new URL(resolved).pathname), routeKey(ROUTES[lang].study), `${lang} home link points to ${resolved}`);
    await link.click();
    await assertRoute(page, ROUTES[lang].study, `${lang} home → studio (${javascriptEnabled ? 'JS' : 'no JS'})`);
    const readingURL = await checkNamesAndReadingLink(page, lang);
    assert.deepEqual(network.external, [], `${lang} journey made external requests: ${network.external.join(', ')}`);
    return `${ROUTES[lang].home} → ${ROUTES[lang].study} → ${readingURL}`;
  } finally {
    await page.close();
    await context.close();
  }
}

async function checkMetadata(page, lang, route, label) {
  const meta = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    heading: document.querySelector('main h1')?.innerText.replace(/\s+/g, ' ').trim() || '',
    title: document.title.trim(),
    canonical: document.querySelector('link[rel="canonical"]')?.href || '',
    ogURL: document.querySelector('meta[property="og:url"]')?.content || '',
    ogLocale: document.querySelector('meta[property="og:locale"]')?.content || '',
    ogTitle: document.querySelector('meta[property="og:title"]')?.content || '',
    description: document.querySelector('meta[name="description"]')?.content || '',
    ogDescription: document.querySelector('meta[property="og:description"]')?.content || ''
  }));
  assert.match(meta.lang.toLowerCase(), new RegExp(`^${lang}(?:-|$)`), `${label}: html lang=${meta.lang}`);
  assert.ok(meta.heading.length > 4, `${label}: main heading is missing`);
  assert.ok(meta.title.length > 10, `${label}: document title is missing`);
  assert.ok(meta.canonical, `${label}: canonical link is missing`);
  assert.ok(meta.ogURL, `${label}: og:url is missing`);
  const published = new URL(route.slice(1).replace(/index\.html$/, ''), PUBLISHED_BASE).href;
  assert.equal(meta.canonical, published, `${label}: canonical points to ${meta.canonical}`);
  assert.equal(meta.ogURL, published, `${label}: og:url points to ${meta.ogURL}`);
  assert.match(meta.ogLocale.toLowerCase(), new RegExp(`^${lang}_`), `${label}: og:locale=${meta.ogLocale}`);
  assert.ok(meta.ogTitle.trim().length > 8, `${label}: og:title is missing`);
  const heading = meta.heading.toLocaleLowerCase();
  assert.ok(meta.title.toLocaleLowerCase().includes(heading) || meta.ogTitle.toLocaleLowerCase().includes(heading), `${label}: title/OG title does not match the page heading`);
  assert.ok(meta.description.trim().length > 20, `${label}: meta description is missing`);
  assert.ok(meta.ogDescription.trim().length > 20, `${label}: og:description is missing`);
  return `${meta.lang}; ${meta.ogLocale}; canonical and OG URL match ${routeKey(route)}`;
}

async function checkReadingSources(page, lang) {
  const text = await mainReady(page);
  assert.match(text, READING_TITLES[lang], `${lang} reading title is not localized`);
  const shelfIDs = ['fonte-banchina', 'fonte-classe', 'fonte-cinegiornale'];
  for (const id of shelfIDs) assert.equal(await page.locator(`#${id}`).count(), 1, `${lang} missing source card #${id}`);
  const requiredLinks = [
    ['#fonte-banchina', 'arenadipola.com'],
    ['#fonte-banchina', 'avvenire.it'],
    ['#fonte-classe', 'muscardin.pdf'],
    ['#fonte-cinegiornale', 'pric.unive.it']
  ];
  for (const [card, host] of requiredLinks) {
    assert.ok(await page.locator(`${card} a[href*="${host}"]`).count(), `${lang} ${card} lacks source link ${host}`);
  }
  const quote = page.locator('#fonte-classe blockquote[lang="it"]');
  assert.equal(await quote.count(), 1, `${lang} Milani quotation must be marked lang=it`);
  assert.match(await quote.innerText(), /tre quarti|three quarters|tri četrtine/i, `${lang} Milani quotation text is unexpected`);
  const image = page.locator('#fonte-banchina img');
  await image.waitFor({ state: 'attached' });
  await image.scrollIntoViewIfNeeded();
  await image.evaluate(img => img.decode());
  assert.ok(await image.evaluate(img => img.naturalWidth > 0), `${lang} harbour image did not load from the local site`);
  const caption = await page.locator('#fonte-banchina figcaption').innerText();
  assert.match(caption, /Andrea Benedetti/i, `${lang} local harbour image lacks its credit`);
  assert.match(caption, /CC BY 4\.0/i, `${lang} local harbour image lacks its reuse credit`);
  return 'three source cards, four source links, Italian quote language, local credited image';
}

async function checkSkipLink(page, lang) {
  const currentPath = new URL(page.url()).pathname;
  const skip = page.locator('a.skip').first();
  assert.equal(await skip.count(), 1, `${lang} reading page is missing its skip link`);
  const destination = await skip.evaluate(anchor => anchor.href);
  const target = new URL(destination);
  assert.equal(routeKey(target.pathname), routeKey(currentPath), `${lang} skip link resolves away from this page: ${destination}`);
  assert.equal(target.hash, '#contenuto', `${lang} skip link target is ${target.hash}`);
  assert.equal(await page.locator('#contenuto').count(), 1, `${lang} skip target #contenuto is missing`);
  await skip.focus();
  await skip.press('Enter');
  await page.waitForFunction(expected => location.hash === '#contenuto' && location.pathname === expected, currentPath, { timeout: 10000 });
  return `skip target stays on ${currentPath}#contenuto`;
}

async function checkResponsive(browser, lang) {
  const context = await browser.newContext({ locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    const routes = [
      ['home', ROUTES[lang].home, true],
      ['study', ROUTES[lang].study, false],
      ['reading', ROUTES[lang].reading, false]
    ];
    const measurements = [];
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      for (const [label, route, isHome] of routes) {
        await open(page, route);
        await mainReady(page, isHome);
        const layout = await page.evaluate(() => ({
          client: document.documentElement.clientWidth,
          scroll: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
        }));
        assert.ok(layout.scroll <= layout.client + 1, `${lang} ${label} ${width}px overflows: ${layout.scroll}/${layout.client}`);
        measurements.push(`${label} ${width}px ${layout.scroll}/${layout.client}`);
      }
    }
    assert.deepEqual(network.external, [], `${lang} responsive pass made external requests: ${network.external.join(', ')}`);
    return `${WIDTHS.join('/')}px; no horizontal overflow`;
  } finally {
    await page.close();
    await context.close();
  }
}

async function checkPlayer(browser, lang) {
  const context = await browser.newContext({ viewport: { width: 1024, height: 900 }, locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, ROUTES[lang].reading);
    await mainReady(page);
    const button = page.locator('[data-remote-reader="film"]');
    await button.waitFor({ state: 'visible', timeout: 10000 });
    assert.deepEqual(network.external, [], `${lang} player contacted an external host before opt-in: ${network.external.join(', ')}`);
    assert.equal(await page.locator('#lettore-cinegiornale iframe').count(), 0, `${lang} player iframe exists before opt-in`);
    const expectedPlayerURL = new URL(await button.getAttribute('data-url')).href;
    const stubResponsePromise = page.waitForResponse(response => response.url() === expectedPlayerURL, { timeout: 10000 })
      .then(response => ({ response }), error => ({ error }));
    network.allowPlayer = true;
    await button.click();
    const frame = page.locator('.reading-film iframe');
    await frame.waitFor({ state: 'attached', timeout: 10000 });
    const source = new URL(await frame.getAttribute('src'));
    assert.equal(source.hostname, 'www.youtube-nocookie.com', `${lang} player does not use the official privacy-enhanced embed`);
    assert.equal(source.pathname, `/embed/${VIDEO_ID}`, `${lang} player video ID is incorrect`);
    assert.equal(source.searchParams.get('start'), '463', `${lang} player start time is not 463 seconds`);
    assert.equal(source.searchParams.get('end'), '489', `${lang} player end time is not 489 seconds`);
    assert.equal(source.href, expectedPlayerURL, `${lang} iframe URL differs from its declared opt-in URL`);
    const stubResult = await stubResponsePromise;
    if (stubResult.error) throw stubResult.error;
    const stubResponse = stubResult.response;
    assert.equal(stubResponse.status(), 200, `${lang} local player stub did not return HTTP 200`);
    assert.equal(network.stubbedPlayers.length, 1, `${lang} player was not satisfied by the local stub`);
    assert.equal(network.external.length, 1, `${lang} player made unexpected external requests: ${network.external.join(', ')}`);
    assert.equal(network.external[0], network.stubbedPlayers[0], `${lang} an unapproved remote request was attempted`);
    await button.click();
    await page.waitForFunction(() => !document.querySelector('.reading-film iframe') && document.querySelector('[data-remote-reader="film"]')?.getAttribute('aria-expanded') === 'false', null, { timeout: 10000 });
    return `no request before click; iframe was locally stubbed at start=463/end=489 and removed on close`;
  } finally {
    await page.close();
    await context.close();
  }
}

async function checkNewspapersChapter(browser, lang) {
  const context = await browser.newContext({ viewport: { width: FOCUSED_WIDTHS[0], height: 900 }, locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  const chapterId = 'due-giornali-1906';
  const route = FOCUSED_ROUTES[lang].newspapers;
  try {
    for (const width of FOCUSED_WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, width === FOCUSED_WIDTHS[0] ? route : `${route}#${chapterId}`);
      await mainReady(page);
      const chapter = page.locator(`#${chapterId}`);
      await chapter.waitFor({ state: 'visible', timeout: 10000 });
      assert.equal(await chapter.count(), 1, `${lang} newspaper chapter anchor is not unique`);

      if (width === FOCUSED_WIDTHS[0]) {
        const indexLink = page.locator(`nav.study-index a[href="#${chapterId}"]`);
        assert.equal(await indexLink.count(), 1, `${lang} study index lacks its newspaper chapter link`);
        await indexLink.click();
        await assertFragmentRoute(page, route, `#${chapterId}`, `${lang} index → newspaper chapter`);
      }

      const originalTerms = chapter.locator('dt');
      const originalTexts = chapter.locator('dd[lang="sl"][translate="no"]');
      assert.equal(await originalTerms.count(), 2, `${lang} chapter must retain both newspaper entries`);
      assert.equal(await originalTexts.count(), 2, `${lang} chapter must retain both Slovene original texts`);
      if (lang === 'it') {
        const italianLabels = await originalTerms.allTextContents();
        assert.ok(italianLabels.some(label => /\bSoča\b/.test(label)), 'Italian newspaper labels must preserve the title Soča');
        assert.ok(italianLabels.every(label => !/\bIsonzo\b/.test(label)), 'Italian newspaper labels must not replace Soča with Isonzo');
      }
      const pairedOriginals = await originalTerms.evaluateAll(terms => terms.every(term => {
        const definition = term.nextElementSibling;
        return definition?.tagName === 'DD'
          && definition.getAttribute('lang') === 'sl'
          && definition.getAttribute('translate') === 'no'
          && definition.textContent.trim().length > 0;
      }));
      assert.ok(pairedOriginals, `${lang} Slovene dt/dd originals are not paired and marked translate=no`);

      const readings = chapter.locator('[data-quote-reading="sl"]');
      assert.equal(await readings.count(), 2, `${lang} chapter must include both Slovene quote readings`);
      for (const reading of await readings.all()) {
        assert.equal(await reading.isVisible(), lang !== 'sl', `${lang} Slovene quote reading has the wrong visibility`);
      }

      const readableDocument = chapter.locator('#documento-due-giornali-1906');
      assert.equal(await readableDocument.count(), 1, `${lang} chapter must include the readable newspaper detail`);
      const readableState = await readableDocument.evaluate(element => ({
        open: element.matches('details') ? element.open : element.closest('details')?.open === true,
        hasImage: Boolean(element.querySelector('img'))
      }));
      assert.ok(readableState.open, `${lang} readable newspaper detail must start open`);
      assert.ok(readableState.hasImage, `${lang} readable newspaper detail must contain its document image`);
      const readableImage = readableDocument.locator('img').first();
      await readableImage.scrollIntoViewIfNeeded();
      await readableImage.evaluate(image => image.decode());
      assert.ok(await readableImage.evaluate(image => image.naturalWidth > 0), `${lang} readable newspaper detail image did not load from the local site`);

      const grazerDocument = chapter.locator('#documento-grazer-1906-prima-pagina');
      assert.equal(await grazerDocument.count(), 1, `${lang} chapter must include the Grazer Tagblatt front page`);
      const grazerDetails = grazerDocument.locator('xpath=ancestor::details[1]');
      assert.equal(await grazerDetails.count(), 1, `${lang} Grazer Tagblatt page must be inside a details panel`);
      if (!(await grazerDetails.evaluate(details => details.open))) {
        await grazerDetails.locator('summary').first().click();
      }
      assert.ok(await grazerDetails.evaluate(details => details.open), `${lang} Grazer Tagblatt details panel did not open`);
      const grazerImage = grazerDocument.locator('.facsimile-sheet img');
      assert.equal(await grazerImage.count(), 1, `${lang} Grazer Tagblatt front page must have one facsimile image`);
      await grazerDocument.scrollIntoViewIfNeeded();
      await grazerImage.waitFor({ state: 'visible', timeout: 10000 });
      await grazerImage.evaluate(image => image.decode());
      const imageLoaded = await grazerImage.evaluate(image => image.complete && image.naturalWidth > 0);
      assert.ok(imageLoaded, `${lang} Grazer Tagblatt front-page image did not load from the local site`);
      const zoom = grazerDocument.locator('button.facsimile-zoom');
      await zoom.waitFor({ state: 'visible', timeout: 10000 });
      await zoom.click();
      assert.equal(await zoom.getAttribute('aria-pressed'), 'true', `${lang} Grazer Tagblatt zoom button did not activate`);
      assert.ok(await grazerDocument.locator('.facsimile-sheet.zoomed').count(), `${lang} Grazer Tagblatt image did not enter zoom mode`);
      await assertNoHorizontalOverflow(page, `${lang} newspaper chapter`, width);
    }
    return `index jump; two Slovene originals; quote readings visible in IT/EN and hidden in SL; readable document open; Grazer Tagblatt zoom; ${FOCUSED_WIDTHS.join('/')}px without overflow`;
  } finally {
    await page.close();
    await context.close();
  }
}

async function checkFranjaPlayer(page, network, lang) {
  const hasPlayer = await page.locator('body').evaluate((body, videoId) => {
    const candidates = body.querySelectorAll('[data-youtube-player], [data-video-id], [data-remote-reader="film"], iframe, video, a[href*="youtube"], a[href*="youtu.be"]');
    return Array.from(candidates).some(element => Array.from(element.attributes).some(attribute => attribute.value.includes(videoId)));
  }, FRANJA_VIDEO_ID);
  assert.ok(hasPlayer, `${lang} hospital dossier does not declare YouTube player ${FRANJA_VIDEO_ID}`);
  const videoRequests = network.external.filter(url => url.includes(FRANJA_VIDEO_ID));
  assert.deepEqual(videoRequests, [], `${lang} inspected the video through a remote request: ${videoRequests.join(', ')}`);
  return `player ${FRANJA_VIDEO_ID} is present in local markup; no request for its media was made`;
}

async function checkFranjaJourney(browser, lang) {
  const context = await browser.newContext({ viewport: { width: FOCUSED_WIDTHS[0], height: 900 }, locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  const target = FOCUSED_ROUTES[lang];
  try {
    for (const width of FOCUSED_WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      const entrances = [
        { route: `${ROUTES[lang].home}#vite/luogo/cerkno`, scope: '.story-selection[data-place="cerkno"]', name: 'Cerkno story map' },
        { route: `${ROUTES[lang].home}#luoghi/cerkno`, scope: 'main .article-related', name: 'Cerkno place page' }
      ];
      for (const entrance of entrances) {
        await open(page, entrance.route);
        await mainReady(page);
        const source = page.locator(entrance.scope);
        await source.waitFor({ state: 'visible', timeout: 15000 });
        await assertNoHorizontalOverflow(page, `${lang} ${entrance.name}`, width);
        const profileLink = source.locator('a[href="#vite/franja-bojc-bidovec"]').first();
        await profileLink.waitFor({ state: 'visible', timeout: 10000 });
        await profileLink.click();
        await assertFragmentRoute(page, ROUTES[lang].home, '#vite/franja-bojc-bidovec', `${lang} ${entrance.name} → Franja profile`);
        assert.match(await mainReady(page), /Franja|Bojc/i, `${lang} map profile does not identify Franja Bojc Bidovec`);
        await assertNoHorizontalOverflow(page, `${lang} Franja map profile`, width);
      }

      const canonicalLink = page.locator('a[data-citation-permalink]').first();
      const canonical = new URL(await canonicalLink.evaluate(anchor => anchor.href));
      assert.equal(routeKey(canonical.pathname), routeKey(target.franjaPerson), `${lang} Franja profile has an unexpected canonical page ${canonical.href}`);
      await open(page, target.franjaPerson);
      assert.match(await mainReady(page), /Franja|Bojc/i, `${lang} standalone person page does not identify Franja Bojc Bidovec`);
      await assertNoHorizontalOverflow(page, `${lang} standalone Franja person`, width);

      const dossierLink = page.locator('main a[href*="ospedale-franja/index.html"][href*="i-primi-ricoveri"]').first();
      await dossierLink.waitFor({ state: 'visible', timeout: 10000 });
      const dossierHref = new URL(await dossierLink.evaluate(anchor => anchor.href));
      assert.equal(routeKey(dossierHref.pathname), routeKey(target.franjaDossier), `${lang} person page points to ${dossierHref.href}`);
      assert.equal(dossierHref.hash, '#i-primi-ricoveri', `${lang} person page link has the wrong dossier fragment`);
      await dossierLink.click();
      await assertFragmentRoute(page, target.franjaDossier, '#i-primi-ricoveri', `${lang} person → first admissions`);
      await page.locator('#i-primi-ricoveri').waitFor({ state: 'visible', timeout: 10000 });
      await mainReady(page);
      await assertNoHorizontalOverflow(page, `${lang} Franja dossier`, width);
      await checkFranjaPlayer(page, network, lang);
    }
    return `story map → Franja profile → canonical person page → first admissions; player ID checked without remote media; ${FOCUSED_WIDTHS.join('/')}px without overflow`;
  } finally {
    await page.close();
    await context.close();
  }
}

async function main() {
  assert.equal(process.platform, 'linux', 'The browser check is intentionally Linux-only.');
  const installedVersion = require('playwright/package.json').version;
  assert.equal(installedVersion, EXPECTED_PLAYWRIGHT, `Expected Playwright ${EXPECTED_PLAYWRIGHT}, found ${installedVersion}`);
  assert.ok(fs.existsSync(CHROME), `Runner Chrome not found: ${CHROME}`);
  await startServer();
  console.log(`Local site server: ${baseURL}; browser requests to other origins are blocked.`);
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: CHROME,
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-background-networking', '--no-first-run']
    });
    for (const lang of LANGS) {
      await check(`Home → children study → Pola reading ${lang.toUpperCase()} with JavaScript`, () => checkJourney(browser, lang, true));
      await check(`Home → children study → Pola reading ${lang.toUpperCase()} without JavaScript`, () => checkJourney(browser, lang, false));
      await check(`Responsive routes ${lang.toUpperCase()}`, () => checkResponsive(browser, lang));
      await check(`Newspaper chapter ${lang.toUpperCase()} · index, language and responsive layout`, () => checkNewspapersChapter(browser, lang));
      await check(`Cerkno → Franja → hospital ${lang.toUpperCase()} · player and responsive layout`, () => checkFranjaJourney(browser, lang));

      const context = await browser.newContext({ viewport: { width: 1024, height: 900 }, locale: lang, serviceWorkers: 'block' });
      const network = makeNetworkPolicy(context);
      const page = await context.newPage();
      instrument(page);
      try {
        for (const [label, route, isHome] of [
          ['home', ROUTES[lang].home, true],
          ['children study', ROUTES[lang].study, false],
          ['Pola reading', ROUTES[lang].reading, false]
        ]) {
          await check(`Titles and localized metadata ${label} ${lang.toUpperCase()}`, async () => {
            await open(page, route);
            await mainReady(page, isHome);
            return checkMetadata(page, lang, route, `${label} ${lang}`);
          });
        }
        await check(`Static source links and attribution ${lang.toUpperCase()}`, async () => {
          await open(page, ROUTES[lang].reading);
          return checkReadingSources(page, lang);
        });
        await check(`Language of the Pola map panel ${lang.toUpperCase()}`, async () => {
          await open(page, ROUTES[lang].home + '#vite/luogo/pola');
          await page.waitForFunction(([heading, lead]) => {
            const panel = document.querySelector('.story-selection[data-place="pola"]');
            return panel?.querySelector('h2')?.textContent.trim().startsWith(heading)
              && panel.querySelector('.selection-intro')?.textContent.trim().startsWith(lead);
          }, POLA_MAP_COPY[lang], { timeout: 10000 });
        });
        await check(`Skip link stays on reading page ${lang.toUpperCase()}`, async () => {
          await open(page, ROUTES[lang].reading);
          await mainReady(page);
          return checkSkipLink(page, lang);
        });
        assert.deepEqual(network.external, [], `${lang} metadata/source checks made external requests: ${network.external.join(', ')}`);
      } finally {
        await page.close();
        await context.close();
      }

      await check(`Luce player opt-in and close ${lang.toUpperCase()}`, () => checkPlayer(browser, lang));
    }
  } finally {
    if (browser) await browser.close();
    if (server) await new Promise(resolve => server.close(resolve));
  }

  for (const item of diagnostics.pageErrors) results.push({ status: 'FAIL', name: 'Browser page errors', detail: item });
  for (const item of diagnostics.localFailures) results.push({ status: 'FAIL', name: 'Local request failures', detail: item });
  for (const item of diagnostics.badLocalResponses) results.push({ status: 'FAIL', name: 'Bad local responses', detail: item });

  const passed = results.filter(result => result.status === 'PASS').length;
  const failed = results.filter(result => result.status === 'FAIL').length;
  console.log(`\nBrowser QA complete: ${passed} passed, ${failed} failed`);
  for (const item of results.filter(result => result.status === 'FAIL')) console.error(`- ${item.name}: ${item.detail}`);
  if (failed) process.exitCode = 1;
}

main().catch(error => {
  console.error(error?.stack || error);
  if (server) server.close();
  process.exitCode = 1;
});
