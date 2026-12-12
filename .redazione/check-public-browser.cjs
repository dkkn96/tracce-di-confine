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
const orseraReading = JSON.parse(fs.readFileSync(path.join(ROOT, 'edizioni/ricerche/nomi.json'), 'utf8'))
  .places.find(place => place.id === 'orsera').mapEntry.reading;
const LANGS = ['it', 'en', 'sl'];
const SITE_NAMES = {it:'Storie del confine orientale',en:'Stories from the Eastern Borderlands',sl:'Zgodbe z vzhodne meje'};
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
    marongiuPerson: '/persone/giulio-marongiu/index.html',
    franjaDossier: '/studi/ospedale-franja/index.html'
  },
  en: {
    newspapers: '/en/studi/una-piazza-due-stati/index.html',
    franjaPerson: '/en/persone/franja-bojc-bidovec/index.html',
    marongiuPerson: '/en/persone/giulio-marongiu/index.html',
    franjaDossier: '/en/studi/ospedale-franja/index.html'
  },
  sl: {
    newspapers: '/sl/studi/una-piazza-due-stati/index.html',
    franjaPerson: '/sl/persone/franja-bojc-bidovec/index.html',
    marongiuPerson: '/sl/persone/giulio-marongiu/index.html',
    franjaDossier: '/sl/studi/ospedale-franja/index.html'
  }
};
const FOCUSED_STUDY_ROUTES = {
  it: { rotte: '/studi/rotte/index.html', schools: '/studi/scuole/index.html' },
  en: { rotte: '/en/studi/rotte/index.html', schools: '/en/studi/scuole/index.html' },
  sl: { rotte: '/sl/studi/rotte/index.html', schools: '/sl/studi/scuole/index.html' }
};
const FOCUSED_WIDTHS = [375, 1440];
const POLA_MAP_COPY = {
  it: ['Le storie di Pola', 'Silvio Zulle portò con sé i libri di scuola.'],
  en: ['Stories from Pula', 'Silvio Zulle took his schoolbooks with him.'],
  sl: ['Zgodbe iz Pulja', 'Silvio Zulle je s seboj vzel šolske knjige.']
};
const STORY_PLACE_SEARCH_COPY = {
  it: {
    label: 'Cerca un luogo sulla carta',
    clear: 'Cancella',
    found: 'Luoghi trovati',
    noResults: 'Nessun luogo trovato. Prova un altro nome.',
    names: { orsera: /Orsera/i, gorizia: /Gorizia/i, parenzo: /Parenzo/i, cerkno: /Circhina/i }
  },
  en: {
    label: 'Find a place on the map',
    clear: 'Clear',
    found: 'Places found',
    noResults: 'No places found. Try another name.',
    names: { orsera: /Vrsar \/ Orsera/i, gorizia: /Gorizia|Gorica/i, parenzo: /Parenzo|Poreč/i, cerkno: /Circhina|Cerkno/i }
  },
  sl: {
    label: 'Poiščite kraj na zemljevidu',
    clear: 'Počisti',
    found: 'Najdeni kraji',
    noResults: 'Ni zadetkov. Poskusite z drugim imenom.',
    names: { orsera: /Vrsar/i, gorizia: /Gorica|Gorizia/i, parenzo: /Poreč|Parenzo/i, cerkno: /Cerkno/i }
  }
};
const STORY_PLACE_SEARCH_CASES = [
  { scale: 'istria-quarnaro', query: 'Vrsar', place: 'orsera' },
  { scale: 'adriatico', query: 'Orsera', place: 'orsera' },
  { scale: 'istria-quarnaro', query: 'Görz', place: 'gorizia' },
  { scale: 'golfo', query: 'Porec', place: 'parenzo' },
  { scale: 'adriatico', query: 'Circhina', place: 'cerkno' },
  { scale: 'golfo', query: 'Gorz', place: 'gorizia' }
];
const STORY_PLACE_SEARCH_WIDTHS = [375, 1440];
const VENIER_METADATA = {
  it: { place: 'Grado', cohort: /^Classe 1932/, date: /^11 aprile 2026$/ },
  en: { place: 'Grado / Gradež', cohort: /^Born in 1932/, date: /^11 April 2026$/ },
  sl: { place: 'Gradež', cohort: /^Letnik 1932/, date: /^11\. aprila? 2026$/ }
};
const VIDEO_ID = 'hWRjMVX1Mo0';
const FRANJA_VIDEO_ID = '4pWkjHoOLRw';
const BRONZIN_VIDEO_ID = '09Tkn_8kFAM';
const MARONGIU_PLAYERS = [
  { id: 'RfL90KxNNPw', second: '60', label: 'TV2000', activation: 'moment' },
  { id: '3cNzK76uUGY', second: '2276', label: 'Quirinale', activation: 'button' }
];
const STUB_HTML = '<!doctype html><html lang="en"><meta charset="utf-8"><title>Local player stub</title><body>Remote player request intercepted by the local QA check.</body></html>';
const results = [];
const checkedLocalPDFs = new Set();
const diagnostics = { pageErrors: [], localFailures: [], badLocalResponses: [] };
let server;
let baseURL = '';

function mime(file) {
  const ext = path.extname(file).toLowerCase();
  return ({
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
    '.mp3': 'audio/mpeg', '.woff': 'font/woff', '.woff2': 'font/woff2', '.pdf': 'application/pdf'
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
      const range = mime(target)==='audio/mpeg' && /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
      if (range) {
        const start = Number(range[1]);
        const end = range[2] ? Math.min(stat.size-1,Number(range[2])) : stat.size-1;
        if (start > end) {
          res.writeHead(416, {'Content-Range':'bytes */'+stat.size});
          res.end();
          return;
        }
        res.writeHead(206, {'Content-Type':'audio/mpeg', 'Accept-Ranges':'bytes','Content-Length':end-start+1,
          'Content-Range':'bytes '+start+'-'+end+'/'+stat.size,'Cache-Control':'no-store'});
        fs.createReadStream(target,{start,end}).pipe(res);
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
  const state = { allowPlayer: false, allowedPlayerURLs: new Set(), external: [], stubbedPlayers: [] };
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
    if ((state.allowPlayer && isExpectedPlayer) || state.allowedPlayerURLs.has(url.href)) {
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
  const opening = page.locator('.study-opening .study-intro a');
  const expected = ['silvio-zulle', 'egea-haffner', 'giulio-marongiu', 'sergio-endrigo', 'claudio-bronzin', 'lidia-bastianich', 'fulvia-mattioli'];
  assert.deepEqual(await opening.evaluateAll(links => links.map(link => link.hash.slice(1))), expected);
  const chapterIds = await page.locator('.study-chapters > section').evaluateAll(
    sections => sections.map(section => section.id));
  assert.deepEqual(chapterIds.slice(0, expected.length), expected);
  for (const [index, id] of expected.entries()) {
    const entry = opening.nth(index);
    const name = (await entry.innerText()).trim();
    const heading = page.locator('#' + id + ' > h2');
    assert.ok((await heading.innerText()).includes(name), `${lang} opening name and chapter differ for ${id}`);
    if (index === 0) {
      await entry.focus();
      await entry.press('Enter');
    } else {
      await entry.click();
    }
    await assertFragmentRoute(page, ROUTES[lang].study, '#' + id, lang + ' opening → ' + id);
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

async function checkReview(browser) {
  const context = await browser.newContext({viewport:{width:375,height:850},serviceWorkers:'block'});
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page,'/revisione.html');
    await page.locator('#desk').waitFor();
    assert.equal(await page.locator('#group option').count(),4);
    assert.equal(await page.locator('#item').inputValue(),'bambini-apertura');
    const original = await page.locator('#replacement').inputValue();
    const marker = 'Una proposta di prova <em>solo testo</em>';
    await page.locator('#rewrite summary').click();
    await page.locator('#replacement').fill(original+' '+marker);
    await page.locator('#note').fill('Controllare la didascalia');
    await page.locator('#photos select').first().selectOption('Togliere');
    await page.locator('#sources summary').click();
    await page.locator('#sources select').first().selectOption('Verificare');
    assert.equal(await page.locator('#decision').inputValue(),'Propongo modifiche');
    await page.locator('#next').click();
    assert.equal(await page.locator('#note').inputValue(),'');
    await page.locator('#decision').selectOption({label:'Prima lettura conclusa'});
    await page.reload();
    assert.equal(await page.locator('#item').inputValue(),'bambini-silvio-zulle');
    await page.locator('#back').click();
    assert.equal(await page.locator('#replacement').inputValue(),original+' '+marker);
    assert.ok(!(await page.locator('#prose').innerText()).includes(marker));
    await page.locator('#scope').selectOption('all');
    await page.locator('#export [data-export]').click();
    const text = await page.locator('#summary').inputValue();
    assert.equal(await page.locator('#photos select').first().inputValue(),'Togliere');
    for(const part of [marker,'Controllare la didascalia','Prima lettura conclusa','Togliere —','Verificare —'])assert.ok(text.includes(part));
    const download=page.waitForEvent('download');
    await page.locator('#download').click();
    assert.equal(await fsp.readFile(await (await download).path(),'utf8'),text);
    await page.locator('#scope').selectOption('one');
    await page.locator('#export [data-export]').click();
    assert.ok(!(await page.locator('#summary').inputValue()).includes('Prima lettura conclusa'));
    await page.evaluate(()=>{
      const key='storie.revisione.v1.bambini-apertura';
      const draft=JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key,JSON.stringify({...draft,version:'older'}));
    });
    await page.reload();
    await page.locator('#changed').waitFor();
    assert.equal(await page.locator('#decision').inputValue(),'');
    assert.equal(await page.locator('#replacement').inputValue(),original+' '+marker);
    for(const group of ['bambini','vergarolla','norma','parigi']){
      await page.locator('#group').selectOption(group);
      await page.locator('#sources summary').click();
      assert.ok(await page.locator('#sources a').count());
      for(const width of WIDTHS){
        await page.setViewportSize({width,height:850});
        await assertNoHorizontalOverflow(page, 'Review '+group,width);
      }
    }
    assert.deepEqual(network.external,[]);
  } finally {await context.close();}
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
    assert.equal(await page.locator('.brand span').innerText(), SITE_NAMES[lang]);
    assert.equal(await page.locator('meta[property="og:site_name"]').getAttribute('content'), SITE_NAMES[lang]);
    assert.ok(await page.locator('.masthead .brand-sub').isVisible());
    const opening = page.locator((javascriptEnabled?'main':'noscript')+' .opening-questions a');
    await opening.first().waitFor();
    const targets = await opening.evaluateAll(links=>links.map(a=>a.getAttribute('href')));
    assert.deepEqual(targets,['studi/bambini-esuli-di-pola/index.html','dossier/vergarolla/index.html','persone/norma-cossetto/index.html','studi/trattati/index.html#parigi']);
    assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'),PUBLISHED_BASE+'assets/edizione-'+lang+'.jpg');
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
    for (const person of ['giulio-marongiu', 'sergio-endrigo']) {
      const chapter = page.locator('#' + person);
      assert.equal(await chapter.locator(`nav a[href*="persone/${person}/"]`).count(), 1);
    }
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
      ['sport', ROUTES[lang].study.replace('bambini-esuli-di-pola', 'sport-esodo'), false],
      ['holidays', ROUTES[lang].study.replace('bambini-esuli-di-pola', 'feste-prima-e-dopo-esodo'), false],
      ['orsera', ROUTES[lang].study.replace('studi/bambini-esuli-di-pola', 'luoghi/orsera'), false],
      ['orsera-map', ROUTES[lang].home + '#luoghi/orsera', false],
      ['interview', ROUTES[lang].study.replace('studi/bambini-esuli-di-pola', 'persone/abdon-pamich'), false],
      ['reading', ROUTES[lang].reading, false]
    ];
    const measurements = [];
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      for (const [label, route, isHome] of routes) {
        await open(page, route);
        await mainReady(page, isHome);
        if (label === 'orsera' || label === 'orsera-map') {
          const reading = page.locator('main section#' + orseraReading.id);
          const {article, context: parish} = orseraReading;
          await reading.getByRole('heading', {name:orseraReading.title[lang], exact:true}).waitFor({timeout:12000});
          assert.deepEqual(await reading.locator(':scope > p').allTextContents(),
            orseraReading.paragraphs.map(p => p[lang]));
          const links = reading.locator('footer a');
          assert.deepEqual(await links.evaluateAll(nodes => nodes.map(a => a.href)),
            [article.url, article.scan, parish.url]);
          assert.deepEqual(await links.allTextContents(), [article.title, article.page[lang], parish.label[lang]]);
          assert.equal(await links.nth(1).getAttribute('aria-label'), article.scanLabel[lang]);
          assert.ok((await reading.locator('footer').textContent()).includes(article.issue[lang]));
          const photo = page.locator('main figure').filter({has:page.locator('img[src$="orsera-polischuk-2021-720.webp"]')});
          await photo.waitFor({state:'visible',timeout:12000});
          await photo.locator('img').evaluate(img => img.decode());
          const caption = await photo.locator('figcaption').innerText();
          assert.match(caption, {it:/Orsera, 28 agosto 2021/,en:/Vrsar \/ Orsera, 28 August 2021/,sl:/Vrsar, 28\. avgusta 2021/}[lang]);
          assert.match(caption, /Ekaterina Polischuk/);
          assert.equal(await photo.locator('a[href="https://commons.wikimedia.org/wiki/File:Aerial_view_to_Vrsar.jpg"]').count(), 1);
          assert.equal(await photo.locator('a[href="https://creativecommons.org/licenses/by-sa/4.0/"]').count(), 1);
          if (width === 375 || width === 1440) {
            if (process.env.ATLAS_PREVIEW_DIR) {
              await page.screenshot({path:path.join(process.env.ATLAS_PREVIEW_DIR, label+'-'+lang+'-'+width+'.png'),fullPage:true});
            }
            const trigger = photo.locator('[data-local-photo],[data-open-plate]');
            await trigger.focus();
            await trigger.press('Enter');
            const viewer = page.locator('#plate-viewer[open]');
            await viewer.waitFor({state:'visible',timeout:8000});
            const full = viewer.locator('#plate-stage img[src$="orsera-polischuk-2021-1600.webp"]');
            assert.equal(await full.evaluate(async img => { await img.decode(); return img.naturalWidth; }), 1600);
            assert.match(await viewer.locator('.viewer-caption').innerText(), /Ekaterina Polischuk/);
            await page.keyboard.press('Escape');
            await viewer.waitFor({state:'hidden',timeout:8000});
          }
        }
        if (label === 'holidays') {
          const cover = page.locator('main .study-opening img');
          await cover.evaluate(img => img.decode());
          assert.equal(await page.locator('main .study-intro').count(), 2);
          assert.deepEqual(await page.locator('.study-index a').evaluateAll(links => links.map(a => a.hash)),
            ['#san-nicolo', '#natale', '#pasqua']);
          const source = page.locator('#san-nicolo .study-reading [data-page-pdf]');
          const pdf = await source.getAttribute('data-page-pdf');
          assert.match(pdf, /^https:\/\/www\.anvgd\.it\/wp-content\/uploads\/.+\.pdf$/);
          const entry = source.locator('..');
          assert.match(await entry.innerText(), /Maria Grazia Ziberna/);
          assert.equal(await entry.locator('a[href="https://www.anvgd.it/arriva-san-nicolo-i-ricordi-degli-esuli/"]').count(), 1);
          assert.deepEqual(await source.locator('a').evaluateAll(links => links.map(a => a.href)),
            [1, 2, 5, 6, 7].map(n => pdf + '#page=' + n));
          assert.ok(await source.locator('a').evaluateAll(links => links.every(a => a.getClientRects().length === 1)),
            `${lang} page references should stay on one line at ${width}px`);
          assert.equal(await page.locator('#pasqua a.paragraph-citation').count(), 2);
          for (const chapter of ['natale','pasqua']) {
            const place = page.locator('#' + chapter + ' .study-people a').first();
            assert.match(await place.getAttribute('href'), /(?:#luoghi\/orsera|luoghi\/orsera\/index\.html)$/);
            assert.equal((await place.innerText()).trim(), {it:'Orsera', en:'Vrsar / Orsera', sl:'Vrsar'}[lang]);
          }
          assert.match(await page.locator('#san-nicolo .study-reading').innerText(), /Fiume\. La città smarrita/);
          if (process.env.ATLAS_PREVIEW_DIR && [375, 1440].includes(width)) {
            await page.screenshot({path:path.join(process.env.ATLAS_PREVIEW_DIR, 'feste-'+lang+'-'+width+'.png'),fullPage:true});
            await entry.screenshot({path:path.join(process.env.ATLAS_PREVIEW_DIR, 'san-nicolo-'+lang+'-'+width+'.png')});
          }
        }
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

async function waitForStoryPlaceIndex(page, lang, scale) {
  const copy = STORY_PLACE_SEARCH_COPY[lang];
  await page.locator('#story-place-find').waitFor({ state: 'visible', timeout: 20000 });
  await page.waitForFunction(({ expectedScale, label }) => {
    const nav = document.querySelector('.story-place-index');
    const input = document.querySelector('#story-place-find');
    const clear = document.querySelector('#story-place-clear');
    const toggle = document.querySelector('#story-place-toggle');
    const list = document.querySelector('#story-place-list');
    const status = document.querySelector('#story-place-status');
    const currentScale = document.querySelector('#story-scale-control [aria-current="page"]');
    const searchLabel = document.querySelector('label[for="story-place-find"]');
    return nav?.dataset.scale === expectedScale
      && input?.tagName === 'INPUT'
      && input?.getAttribute('aria-controls') === 'story-place-list'
      && clear?.tagName === 'BUTTON'
      && clear?.getAttribute('type') === 'button'
      && toggle?.tagName === 'BUTTON'
      && toggle?.getAttribute('type') === 'button'
      && toggle?.getAttribute('aria-controls') === 'story-place-list'
      && toggle?.hasAttribute('aria-expanded')
      && list?.tagName === 'UL'
      && status?.getAttribute('role') === 'status'
      && status?.getAttribute('aria-live') === 'polite'
      && status?.getAttribute('aria-atomic') === 'true'
      && currentScale?.getAttribute('data-story-scale') === expectedScale
      && searchLabel?.textContent.trim() === label
      && list.querySelectorAll('a[id^="story-place-link-"]').length > 0;
  }, { expectedScale: scale, label: copy.label }, { timeout: 20000 });
  const caption = await page.locator('.people-map-figure figcaption > span').first().innerText();
  const captionPrefix = { it: 'Carta fisica', en: 'Relief map', sl: 'Fizični zemljevid' }[lang];
  assert.ok(caption.startsWith(captionPrefix), lang + ' ' + scale + ' map caption uses the wrong language: ' + caption);
  const credits = page.locator('.people-map-figure figcaption .relief-sources');
  const creditsLabel = { it:'Fonti della carta', en:'Map sources', sl:'Viri zemljevida' }[lang];
  assert.equal((await credits.locator('summary').textContent()).trim(), creditsLabel);
  assert.equal(await credits.locator('a[href="https://doi.org/10.12770/36821cff-56db-4e96-8426-ddfe68240c4b"]').count(), 1);
  assert.equal(await credits.locator('a[href="https://doi.org/10.5281/zenodo.7254221"]').count(), 1);
  const alt = await page.locator('#story-map img').getAttribute('alt');
  const altPrefix = captionPrefix;
  assert.ok(alt.startsWith(altPrefix), lang + ' ' + scale + ' map image description uses the wrong language: ' + alt);
  const expectedImage = 'carta-rilievo-' + (scale === 'golfo' ? 'golfo' : scale === 'istria-quarnaro' ? 'istria-quarnaro' : 'adriatico');
  await page.waitForFunction(file => {
    const image = document.querySelector('#story-map img');
    return image?.complete && image.naturalWidth > 0 && image.currentSrc.includes('/assets/' + file);
  }, expectedImage, {timeout:8000});
  const mapShape = await page.locator('#story-map').evaluate(map => {
    const photo = map.querySelector('img');
    const labels = [...map.querySelectorAll('.map-label-copy')].map(label => label.getBoundingClientRect());
    const overlaps = labels.some((a,i) => labels.slice(i+1).some(b =>
      a.x < b.right && a.right > b.x && a.y < b.bottom && a.bottom > b.y));
    return {overlaps, points:map.querySelectorAll('[data-map-place-id]').length,
      crop:Math.abs(photo.clientHeight - photo.clientWidth * photo.naturalHeight / photo.naturalWidth)};
  });
  assert.equal(mapShape.overlaps, false, lang + ' ' + scale + ' place labels overlap');
  assert.ok(mapShape.points >= 10 && mapShape.crop <= 2, lang + ' ' + scale + ' georeferenced map geometry');
}

async function checkStoryPlaceSearch(browser, lang) {
  const context = await browser.newContext({ viewport: { width: STORY_PLACE_SEARCH_WIDTHS[0], height: 900 }, locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  const copy = STORY_PLACE_SEARCH_COPY[lang];
  try {
    for (const width of STORY_PLACE_SEARCH_WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, ROUTES[lang].home);
      await mainReady(page, true);
      await waitForStoryPlaceIndex(page, lang, 'adriatico');

      const input = page.locator('#story-place-find');
      const clear = page.locator('#story-place-clear');
      const toggle = page.locator('#story-place-toggle');
      const list = page.locator('#story-place-list');
      const status = page.locator('#story-place-status');
      assert.equal(await clear.isVisible(), false, lang + ' map clear button must start hidden');
      assert.equal(await clear.evaluate(button => button.hidden), true, lang + ' empty map clear button must carry the hidden state');
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false', lang + ' map place list must start closed');
      assert.equal(await status.innerText(), '', lang + ' map place status must start empty');

      if (width <= 760) {
        assert.equal(await toggle.isVisible(), true, lang + ' map place toggle must show at ' + width + 'px');
        assert.equal(await list.isVisible(), false, lang + ' closed map place list must be hidden at ' + width + 'px');
        await toggle.click();
        await page.waitForFunction(() => document.querySelector('#story-place-toggle')?.getAttribute('aria-expanded') === 'true');
        await list.waitFor({ state: 'visible', timeout: 10000 });
        const firstLink = page.locator('#story-place-list a[id^="story-place-link-"]').first();
        await firstLink.waitFor({ state: 'visible', timeout: 10000 });
        assert.ok((await firstLink.innerText()).trim().length > 0, lang + ' expanded place list must show a usable place link');
        await toggle.click();
        await page.waitForFunction(() => document.querySelector('#story-place-toggle')?.getAttribute('aria-expanded') === 'false');
        await list.waitFor({ state: 'hidden', timeout: 10000 });
      } else {
        assert.equal(await toggle.isVisible(), false, lang + ' map place toggle must be hidden at ' + width + 'px');
        assert.equal(await list.isVisible(), true, lang + ' map place list must remain available at ' + width + 'px');
      }

      for (const search of STORY_PLACE_SEARCH_CASES) {
        const scaleLink = page.locator('#story-scale-' + search.scale);
        await scaleLink.waitFor({ state: 'visible', timeout: 10000 });
        await scaleLink.click();
        await waitForStoryPlaceIndex(page, lang, search.scale);
        assert.equal(await page.locator('#story-scale-control [aria-current="page"]').getAttribute('data-story-scale'), search.scale,
          lang + ' map scale control did not retain the selected ' + search.scale + ' view');
        await assertNoHorizontalOverflow(page, lang + ' story map search', width);

        // The scale control rebuilds the index DOM; locate the live input again before each fill.
        await page.locator('#story-place-find').fill(search.query);
        const foundStatus = copy.found + ' · 1';
        await page.waitForFunction(({ query, place, expectedStatus }) => {
          const currentInput = document.querySelector('#story-place-find');
          const currentStatus = document.querySelector('#story-place-status');
          const result = document.getElementById('story-place-link-' + place);
          return currentInput?.value === query
            && currentStatus?.textContent.trim() === expectedStatus
            && result
            && result.closest('li')?.hidden === false;
        }, { query: search.query, place: search.place, expectedStatus: foundStatus }, { timeout: 10000 });
        assert.equal(await page.locator('#story-place-clear').isVisible(), true, lang + ' clear button must show for ' + search.query);
        assert.equal(await page.locator('#story-place-clear').evaluate(button => button.hidden), false, lang + ' active search clear button must not be hidden');
        assert.equal((await page.locator('#story-place-clear').innerText()).trim(), copy.clear, lang + ' clear button is not localized');
        assert.equal(await page.locator('#story-place-toggle').isVisible(), false, lang + ' place toggle must hide while a search is active');
        assert.equal(await page.locator('#story-place-toggle').evaluate(button => button.hidden), true, lang + ' active search toggle must carry the hidden state');
        assert.equal(await page.locator('#story-place-list').isVisible(), true, lang + ' search result list must be visible');
        assert.equal(await page.locator('#story-place-list').evaluate(placeList => placeList.hidden), false, lang + ' matching place list must not be hidden');
        const visibleItems = await page.locator('#story-place-list > li').evaluateAll(items => items.filter(item => !item.hidden).length);
        assert.equal(visibleItems, 1, lang + ' ' + search.query + ' must return exactly one visible place');

        const result = page.locator('#story-place-link-' + search.place);
        assert.equal(await result.count(), 1, lang + ' ' + search.query + ' result link must be unique');
        await result.waitFor({ state: 'visible', timeout: 10000 });
        assert.match((await result.innerText()).trim(), copy.names[search.place], lang + ' ' + search.query + ' result label is not localized');
        const resultHref = await result.getAttribute('href');
        assert.ok(resultHref?.endsWith('/' + search.place), lang + ' ' + search.query + ' result has an unexpected place link: ' + resultHref);
        await assertNoHorizontalOverflow(page, lang + ' story map search results', width);

        if (search.place === 'cerkno') {
          const resultFragment = new URL(resultHref, baseURL).hash;
          const useEnter = lang === 'it' && width === STORY_PLACE_SEARCH_WIDTHS[0];
          if (useEnter) await page.locator('#story-place-find').press('Enter');
          else await result.click();
          await assertFragmentRoute(page, ROUTES[lang].home, resultFragment, lang + ' Circhina search result');
          const selection = page.locator('.story-selection[data-place="cerkno"]');
          await selection.waitFor({ state: 'visible', timeout: 10000 });
          if (useEnter) {
            const heading = selection.locator('#selection-title');
            await heading.waitFor({ state: 'visible', timeout: 10000 });
            assert.equal(await heading.evaluate(element => document.activeElement === element), true, lang + ' Enter must focus the single-result place heading');
          }
          const franjaLink = selection.locator('a[href="#vite/franja-bojc-bidovec"]');
          await franjaLink.waitFor({ state: 'visible', timeout: 10000 });
          assert.match((await franjaLink.innerText()).trim(), /Franja|Bojc/i, lang + ' Cerkno story link must identify Franja');
          if (useEnter) {
            await franjaLink.click();
            await assertFragmentRoute(page, ROUTES[lang].home, '#vite/franja-bojc-bidovec', lang + ' search → Franja story');
            assert.match(await mainReady(page), /Franja|Bojc/i, lang + ' activated map story does not show Franja');
            await open(page, ROUTES[lang].home);
            await mainReady(page, true);
            await waitForStoryPlaceIndex(page, lang, 'adriatico');
          }
        }
      }

      await page.locator('#story-place-find').fill('Atlantis');
      await page.waitForFunction(expectedText => document.querySelector('#story-place-status')?.textContent.trim() === expectedText,
        copy.noResults, { timeout: 10000 });
      assert.equal(await page.locator('#story-place-clear').isVisible(), true, lang + ' no-result search must offer Clear');
      assert.equal(await page.locator('#story-place-clear').evaluate(button => button.hidden), false, lang + ' no-result clear button must not be hidden');
      assert.equal((await page.locator('#story-place-clear').innerText()).trim(), copy.clear, lang + ' no-result clear button is not localized');
      assert.equal(await page.locator('#story-place-toggle').isVisible(), false, lang + ' place toggle must hide during a no-result search');
      assert.equal(await page.locator('#story-place-toggle').evaluate(button => button.hidden), true, lang + ' no-result search toggle must carry the hidden state');
      assert.equal(await page.locator('#story-place-list').isVisible(), false, lang + ' no-result list must be hidden');
      assert.equal(await page.locator('#story-place-list').evaluate(placeList => placeList.hidden), true, lang + ' no-result list must carry the hidden state');
      assert.equal(await page.locator('#story-place-list > li').evaluateAll(items => items.filter(item => !item.hidden).length), 0,
        lang + ' no-result search left visible place links');
      await assertNoHorizontalOverflow(page, lang + ' story map no-result search', width);

      await page.locator('#story-place-clear').click();
      await page.waitForFunction(() => {
        const currentInput = document.querySelector('#story-place-find');
        const currentClear = document.querySelector('#story-place-clear');
        const currentStatus = document.querySelector('#story-place-status');
        return currentInput?.value === '' && currentClear?.hidden === true && currentStatus?.textContent.trim() === '';
      }, null, { timeout: 10000 });
      assert.equal(await input.evaluate(element => document.activeElement === element), true, lang + ' clearing the map search must restore input focus');
      assert.equal(await toggle.isVisible(), width <= 760, lang + ' empty search toggle has the wrong visibility at ' + width + 'px');
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false', lang + ' cleared search must return to the closed state');
      assert.equal(await list.isVisible(), width > 760, lang + ' cleared list has the wrong visibility at ' + width + 'px');

      if (width === STORY_PLACE_SEARCH_WIDTHS[0]) {
        await page.setViewportSize({ width: 760, height: 900 });
        assert.equal(await toggle.isVisible(), true, lang + ' map place toggle must show at the 760px breakpoint');
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false', lang + ' map place list must remain closed at 760px');
        assert.equal(await list.isVisible(), false, lang + ' closed map place list must be hidden at 760px');
        await assertNoHorizontalOverflow(page, lang + ' story map search at breakpoint', 760);
        await page.setViewportSize({ width: 761, height: 900 });
        assert.equal(await toggle.isVisible(), false, lang + ' map place toggle must hide above 760px');
        assert.equal(await list.isVisible(), true, lang + ' desktop map place list must show above 760px');
        await assertNoHorizontalOverflow(page, lang + ' story map search above breakpoint', 761);
      }
    }

    assert.deepEqual(network.external, [], lang + ' map place search made external requests: ' + network.external.join(', '));
    return 'Görz/Gorz, Porec and Circhina from all map scales; localized results and no-result clear/focus; mobile, 760/761px boundary and desktop; Cerkno → Franja';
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

async function checkBronzinMedia(browser, lang) {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    const route = ROUTES[lang].study;
    await open(page, `${route}#claudio-bronzin`);
    await mainReady(page);
    await assertFragmentRoute(page, route, '#claudio-bronzin', `${lang} Claudio Bronzin chapter`);
    assert.match(await page.locator('html').getAttribute('lang'), new RegExp(`^${lang}(?:-|$)`), `${lang} Bronzin route has the wrong language`);

    const chapter = page.locator('#claudio-bronzin');
    await chapter.waitFor({ state: 'visible', timeout: 10000 });
    const links = await chapter.locator('a').evaluateAll(anchors => anchors.map(anchor => ({
      href: anchor.href,
      text: anchor.innerText.trim()
    })));
    const oldGoogleGallery = links.filter(link => /(?:photos\.google\.[a-z.]+|photos\.app\.goo\.gl|goo\.gl\/photos|picasaweb)/i.test(link.href));
    const oldLinoPage = links.filter(link => /lino/i.test(link.href) || /\blino\b/i.test(link.text));
    assert.deepEqual(oldGoogleGallery, [], `${lang} Bronzin chapter still links to the old Google photo gallery`);
    assert.deepEqual(oldLinoPage, [], `${lang} Bronzin chapter still links to Lino’s page`);

    const archivePDF = chapter.locator('.chapter-originals a[href*="/data/arena/1955/0427.pdf"]');
    assert.equal(await archivePDF.count(), 1, `${lang} Bronzin chapter must link to the 1955 newspaper page`);
    const pdfURL = new URL(await archivePDF.evaluate(anchor => anchor.href));
    assert.equal(pdfURL.hostname, 'ino.unipu.hr', `${lang} 1955 newspaper link points to ${pdfURL.hostname}`);
    assert.equal(pdfURL.pathname, '/data/arena/1955/0427.pdf', `${lang} 1955 newspaper PDF path is incorrect`);
    assert.equal(pdfURL.hash, '#page=2', `${lang} 1955 newspaper link does not open page 2`);

    const button = chapter.locator(`button[data-remote-reader="film"][data-url*="${BRONZIN_VIDEO_ID}"]`);
    assert.equal(await button.count(), 1, `${lang} Bronzin chapter must declare FlorenceTV interview ${BRONZIN_VIDEO_ID}`);
    const panelId = await button.getAttribute('aria-controls');
    assert.ok(panelId, `${lang} FlorenceTV button does not identify its panel`);
    const panel = chapter.locator(`[id="${panelId}"]`);
    const moment = chapter.locator('.chapter-interview a[data-film-moment="861"]');
    assert.equal(await moment.count(), 1, `${lang} FlorenceTV interview must expose the 14:21 moment`);
    assert.match(await moment.innerText(), /14:21/, `${lang} 861-second moment has the wrong clock label`);
    assert.equal(await moment.getAttribute('aria-controls'), panelId, `${lang} 14:21 moment does not control its interview panel`);
    assert.equal(await button.getAttribute('aria-expanded'), 'false', `${lang} FlorenceTV player must start closed`);
    assert.equal(await panel.isVisible(), false, `${lang} FlorenceTV panel must start hidden`);
    assert.equal(await page.locator('iframe').count(), 0, `${lang} interview iframe exists before consent`);
    await assertNoHorizontalOverflow(page, `${lang} Bronzin chapter`, 375);
    assert.deepEqual(network.external, [], `${lang} Bronzin page made an external request before playback: ${network.external.join(', ')}`);

    const videoURL = new URL(await button.getAttribute('data-url'));
    assert.equal(videoURL.hostname, 'www.youtube-nocookie.com', `${lang} FlorenceTV player does not use the privacy-enhanced embed`);
    assert.equal(videoURL.pathname, `/embed/${BRONZIN_VIDEO_ID}`, `${lang} FlorenceTV player has the wrong video ID`);
    videoURL.searchParams.set('start', '861');
    videoURL.searchParams.set('autoplay', '1');
    const expectedURL = videoURL.href;
    const initialStubCount = network.stubbedPlayers.length;
    const responsePromise = page.waitForResponse(response => response.url() === expectedURL, { timeout: 10000 })
      .then(response => ({ response }), error => ({ error }));
    network.allowedPlayerURLs.add(expectedURL);
    try {
      await moment.click();
      await panel.waitFor({ state: 'visible', timeout: 10000 });
      const frame = panel.locator('iframe');
      await frame.waitFor({ state: 'attached', timeout: 10000 });
      assert.equal(await frame.count(), 1, `${lang} 14:21 panel must contain one iframe`);
      assert.equal(await frame.getAttribute('src'), expectedURL, `${lang} FlorenceTV iframe does not start at 861 seconds`);
      assert.equal(await button.getAttribute('aria-expanded'), 'true', `${lang} FlorenceTV button does not report playback`);
      assert.equal(await moment.getAttribute('aria-current'), 'true', `${lang} 14:21 moment is not marked current`);
      await assertNoHorizontalOverflow(page, `${lang} Bronzin player open`, 375);
      const result = await responsePromise;
      if (result.error) throw result.error;
      assert.equal(result.response.status(), 200, `${lang} FlorenceTV player did not receive the local stub`);
      assert.equal(network.stubbedPlayers[initialStubCount], expectedURL, `${lang} FlorenceTV URL was not locally stubbed`);
    } finally {
      network.allowedPlayerURLs.delete(expectedURL);
    }
    await button.click();
    await panel.waitFor({ state: 'hidden', timeout: 10000 });
    assert.equal(await panel.locator('iframe').count(), 0, `${lang} closing the FlorenceTV reader left an iframe attached`);
    assert.deepEqual(network.external, [expectedURL], `${lang} Bronzin page made an unexpected external request: ${network.external.join(', ')}`);
    assert.deepEqual(network.stubbedPlayers, [expectedURL], `${lang} FlorenceTV media request did not use only its local stub`);
    return `375px; no Google gallery or Lino link; FlorenceTV 14:21 locally stubbed; 1955 PDF link targets page 2`;
  } finally {
    await page.close();
    await context.close();
  }
}

async function checkNewSources(browser, lang) {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  const path = relative => ROUTES[lang].study.replace('studi/bambini-esuli-di-pola', relative);
  try {
    for (const [study, id] of [['una-piazza-due-stati', 'gorica-darovi-1907'], ['bambini-esuli-di-pola', 'mattioli-arena-1964']]) {
      await open(page, path('studi/' + study));
      await mainReady(page);
      if (lang === 'sl' && study === 'bambini-esuli-di-pola') {
        assert.match(await page.locator('.study-opening').innerText(), /Pulj na parniku »Pola«/);
      }
      if (lang === 'it' && study === 'una-piazza-due-stati') {
        assert.match(await page.locator('#jerkic-cartoline-gregorcic').innerText(), /giornale sloveno «Gorica»/);
      }
      const detail = page.locator('a[href*="area-' + id + '="]');
      await detail.click();
      const figure = page.locator('#documento-' + id);
      await figure.waitFor({ state: 'visible' });
      await figure.locator('img').scrollIntoViewIfNeeded();
      await figure.locator('img').evaluate(image => image.decode());
      await page.waitForFunction(id => document.querySelector('#documento-' + id + ' .facsimile-zoom')?.getAttribute('aria-expanded') === 'true', id);
      await assertNoHorizontalOverflow(page, lang + ' ' + id, 375);
    }
    assert.deepEqual(network.external, []);
    const url = 'https://www.youtube-nocookie.com/embed/DB9_1-xN1Pc?playsinline=1&rel=0';
    for (const route of ['studi/sport-esodo', 'persone/abdon-pamich']) {
      await open(page, path(route));
      await mainReady(page);
      const button = page.locator('button[data-url*="/embed/DB9_1-xN1Pc"]');
      assert.equal(await button.getAttribute('data-url'), url);
      assert.equal(await page.locator('iframe').count(), 0);
      assert.equal(await button.getAttribute('aria-expanded'), 'false');
      network.allowedPlayerURLs.add(url);
      const loaded = page.waitForResponse(response => response.url() === url, { timeout: 10000 });
      await button.click();
      assert.equal((await loaded).status(), 200);
      assert.equal(await button.getAttribute('aria-expanded'), 'true');
      await button.click();
      assert.equal(await page.locator('iframe').count(), 0);
      network.allowedPlayerURLs.delete(url);
    }
    assert.deepEqual(network.stubbedPlayers, [url, url]);
    assert.deepEqual(network.external, [url, url]);
    return '375px; both newspaper details open; both Pamich players open only on request and close (local stub)';
  } finally {
    await context.close();
  }
}

async function checkMarongiuPlayers(browser, lang) {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    const route = FOCUSED_STUDY_ROUTES[lang].rotte;
    await open(page, `${route}#giulio-marongiu-pola-fertilia`);
    await mainReady(page);
    await assertFragmentRoute(page, route, '#giulio-marongiu-pola-fertilia', `${lang} Giulio Marongiu chapter`);
    assert.match(await page.locator('html').getAttribute('lang'), new RegExp(`^${lang}(?:-|$)`), `${lang} Marongiu route has the wrong language`);

    const chapter = page.locator('#giulio-marongiu-pola-fertilia');
    await chapter.waitFor({ state: 'visible', timeout: 10000 });
    const buttons = chapter.locator('button[data-remote-reader="film"]');
    assert.equal(await buttons.count(), 2, `${lang} Marongiu chapter must expose exactly two independent film players`);
    await assertNoHorizontalOverflow(page, `${lang} Marongiu chapter`, 375);
    assert.equal(await page.locator('iframe').count(), 0, `${lang} Marongiu chapter has an iframe before consent`);
    assert.deepEqual(network.external, [], `${lang} Marongiu chapter made an external request before playback: ${network.external.join(', ')}`);

    const players = [];
    for (const item of MARONGIU_PLAYERS) {
      const button = chapter.locator(`button[data-remote-reader="film"][data-url*="/embed/${item.id}"]`);
      assert.equal(await button.count(), 1, `${lang} Marongiu chapter is missing the ${item.label} player ${item.id}`);
      await button.waitFor({ state: 'visible', timeout: 10000 });
      const panelId = await button.getAttribute('aria-controls');
      assert.ok(panelId, `${lang} ${item.label} player does not identify its panel`);
      const panel = chapter.locator(`[id="${panelId}"]`);
      const moment = chapter.locator(`a[data-film-moment="${item.second}"][aria-controls="${panelId}"]`);
      assert.equal(await moment.count(), 1, `${lang} ${item.label} player must expose its ${item.second}-second moment`);
      assert.equal(await moment.getAttribute('aria-controls'), panelId, `${lang} ${item.label} moment does not control its own panel`);
      assert.equal(await button.getAttribute('aria-expanded'), 'false', `${lang} ${item.label} player must start closed`);
      assert.equal(await panel.isVisible(), false, `${lang} ${item.label} panel must start hidden`);
      players.push({ ...item, button, panel, panelId, moment });
    }
    assert.notEqual(players[0].panelId, players[1].panelId, `${lang} TV2000 and Quirinale players share a panel`);

    const expectedURLs = [];
    for (const [index, player] of players.entries()) {
      const other = players[1 - index];
      const videoURL = new URL(await player.button.getAttribute('data-url'));
      assert.equal(videoURL.hostname, 'www.youtube-nocookie.com', `${lang} ${player.label} does not use the privacy-enhanced embed`);
      assert.equal(videoURL.pathname, `/embed/${player.id}`, `${lang} ${player.label} player has the wrong video ID`);
      if (player.activation === 'moment') {
        videoURL.searchParams.set('start', player.second);
        videoURL.searchParams.set('autoplay', '1');
      } else {
        assert.equal(videoURL.searchParams.get('start'), player.second, `${lang} ${player.label} main button must start at ${player.second} seconds`);
      }
      const expectedURL = videoURL.href;
      const stubCount = network.stubbedPlayers.length;
      const responsePromise = page.waitForResponse(response => response.url() === expectedURL, { timeout: 10000 })
        .then(response => ({ response }), error => ({ error }));
      network.allowedPlayerURLs.add(expectedURL);
      try {
        await (player.activation === 'moment' ? player.moment : player.button).click();
        await player.panel.waitFor({ state: 'visible', timeout: 10000 });
        const frame = player.panel.locator('iframe');
        await frame.waitFor({ state: 'attached', timeout: 10000 });
        assert.equal(await frame.count(), 1, `${lang} ${player.label} panel must contain exactly one iframe`);
        assert.equal(await frame.getAttribute('src'), expectedURL, `${lang} ${player.label} starts at the wrong time`);
        assert.equal(await player.button.getAttribute('aria-expanded'), 'true', `${lang} ${player.label} button did not open its panel`);
        assert.equal(await player.moment.getAttribute('aria-current'), player.activation === 'moment' ? 'true' : null,
          `${lang} ${player.label} moment selection does not match the activated control`);
        assert.equal(await other.button.getAttribute('aria-expanded'), 'false', `${lang} opening ${player.label} also changed the other player`);
        assert.equal(await other.panel.isVisible(), false, `${lang} opening ${player.label} also opened the other panel`);
        assert.equal(await other.panel.locator('iframe').count(), 0, `${lang} opening ${player.label} created an iframe in the other panel`);
        assert.equal(await page.locator('iframe').count(), 1, `${lang} ${player.label} playback created more than one iframe`);
        await assertNoHorizontalOverflow(page, `${lang} ${player.label} player open`, 375);
        const result = await responsePromise;
        if (result.error) throw result.error;
        assert.equal(result.response.status(), 200, `${lang} ${player.label} player did not receive the local stub`);
        assert.equal(network.stubbedPlayers[stubCount], expectedURL, `${lang} ${player.label} URL was not locally stubbed`);
      } finally {
        network.allowedPlayerURLs.delete(expectedURL);
      }
      expectedURLs.push(expectedURL);
      await player.button.click();
      await player.panel.waitFor({ state: 'hidden', timeout: 10000 });
      await player.panel.locator('iframe').waitFor({ state: 'detached', timeout: 10000 });
      assert.equal(await player.button.getAttribute('aria-expanded'), 'false', `${lang} ${player.label} did not close its own panel`);
      assert.equal(await other.button.getAttribute('aria-expanded'), 'false', `${lang} closing ${player.label} changed the other player`);
      assert.equal(await page.locator('iframe').count(), 0, `${lang} closing ${player.label} left an iframe attached`);
    }
    assert.deepEqual(network.stubbedPlayers, expectedURLs, `${lang} Marongiu players did not use only their exact local stubs`);
    assert.deepEqual(network.external, expectedURLs, `${lang} Marongiu players made an unexpected external request`);
    assert.equal(network.allowedPlayerURLs.size, 0, `${lang} Marongiu check left an external player URL allowed`);
    return `375px; TV2000 moment at 60s and Quirinale main button at 2276s open and close independent, locally stubbed panels`;
  } finally {
    await page.close();
    await context.close();
  }
}

async function checkCrasti(browser, lang) {
  const route = ROUTES[lang].study.replace('studi/bambini-esuli-di-pola', 'persone/anna-maria-crasti');
  const embed = 'https://video.corriere.it/video-embed/35ae5d59-52bb-413f-a055-919d7c33bxlk';
  const context = await browser.newContext({ locale: lang, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, ROUTES[lang].study);
    await page.locator('main a[href*="persone/anna-maria-crasti/"]').first().click();
    await assertRoute(page, route, 'Orsera companion story');
    const media = page.locator('main .story-testimony');
    const button = media.locator('button[data-remote-reader]');
    await button.waitFor({state:'visible'});
    assert.match(await media.locator('a[href*="raiplaysound.it/audio/"]').innerText(), /3 min/);
    assert.equal(await media.locator('a[href*="video.corriere.it/sette/"]').count(), 1);
    assert.equal(await media.locator('a[href*="il-natale-del-1945"]').count(), 1);
    assert.equal(await page.locator('iframe').count(), 0);
    for (const width of WIDTHS) {
      await page.setViewportSize({width, height:900});
      await page.evaluate(() => document.fonts.ready);
      await assertNoHorizontalOverflow(page, 'Crasti ' + lang, width);
      for (const box of await media.locator('button,a').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().toJSON()))) {
        assert.ok(box.height >= 44 && box.left >= 0 && box.right <= width+1, JSON.stringify(box));
      }
      if (process.env.ATLAS_PREVIEW_DIR && [375,1440].includes(width)) {
        await page.screenshot({path:path.join(process.env.ATLAS_PREVIEW_DIR, 'crasti-'+lang+'-'+width+'.png'),fullPage:true});
      }
    }
    assert.deepEqual(network.external, []);
    network.allowedPlayerURLs.add(embed);
    await button.focus();
    await button.press('Enter');
    await media.locator('iframe').waitFor({state:'attached'});
    assert.equal(await media.locator('iframe').getAttribute('src'), embed);
    assert.equal(await button.getAttribute('aria-expanded'),'true');
    await button.press('Enter');
    assert.equal(await media.locator('iframe').count(),0);
    assert.equal(await button.getAttribute('aria-expanded'),'false');
    await page.locator('main .atlas-films a[href*="bambini-esuli-di-pola"]').first().click();
    await assertRoute(page, ROUTES[lang].study, 'Return to the children of Pola');
  } finally { await context.close(); }
  const plain = await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:820}});
  try {
    const page = await plain.newPage();
    await open(page, route);
    assert.equal(await page.locator('.story-testimony a:visible').count(),3);
    assert.equal(await page.locator('.story-testimony button:visible').count(),0);
    await assertNoHorizontalOverflow(page, 'Crasti without scripts',320);
  } finally { await plain.close(); }
  return 'Study, recording links, opt-in frame, keyboard, five widths and script-free reading';
}

async function checkMarongiuPersonPlayer(browser, lang) {
  const route = FOCUSED_ROUTES[lang].marongiuPerson;
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, route);
    await mainReady(page);
    await assertRoute(page, route, `${lang} Giulio Marongiu person page`);
    assert.match(await page.locator('html').getAttribute('lang'), new RegExp(`^${lang}(?:-|$)`), `${lang} Marongiu person page has the wrong language`);

    const player = page.locator('main figure.film-player');
    await player.waitFor({ state: 'visible', timeout: 15000 });
    assert.equal(await player.count(), 1, `${lang} Marongiu page must render exactly one interview player`);
    const button = player.locator('button[data-remote-reader="film"][data-url*="/embed/RfL90KxNNPw"]');
    assert.equal(await button.count(), 1, `${lang} Marongiu interview player is missing its consent button`);
    await button.waitFor({ state: 'visible', timeout: 15000 });
    const panelId = await button.getAttribute('aria-controls');
    assert.ok(panelId, `${lang} Marongiu interview button does not identify its panel`);
    const panel = player.locator(`[id="${panelId}"]`);
    const moment = player.locator('a[data-film-moment="259"]');
    assert.equal(await moment.count(), 1, `${lang} Marongiu TV2000 chapter 2 (04:19) is missing`);
    assert.match(await moment.innerText(), /4:19/, `${lang} Marongiu chapter 2 does not identify 4:19`);
    assert.equal(await moment.getAttribute('aria-controls'), panelId, `${lang} Marongiu 04:19 link does not control its interview panel`);
    assert.equal(await button.getAttribute('aria-expanded'), 'false', `${lang} Marongiu player must start closed`);
    assert.equal(await panel.isVisible(), false, `${lang} Marongiu panel must start hidden`);
    assert.equal(await page.locator('iframe').count(), 0, `${lang} Marongiu page has an iframe before consent`);
    await assertNoHorizontalOverflow(page, `${lang} Marongiu person page`, 375);
    assert.deepEqual(network.external, [], `${lang} Marongiu page made an external request before playback: ${network.external.join(', ')}`);

    const expectedURL = new URL('https://www.youtube-nocookie.com/embed/RfL90KxNNPw?playsinline=1&rel=0');
    expectedURL.searchParams.set('start', '259');
    expectedURL.searchParams.set('autoplay', '1');
    const exactPlayerURL = expectedURL.href;
    const responsePromise = page.waitForResponse(response => response.url() === exactPlayerURL, { timeout: 10000 })
      .then(response => ({ response }), error => ({ error }));
    network.allowedPlayerURLs.add(exactPlayerURL);
    try {
      await moment.click();
      await panel.waitFor({ state: 'visible', timeout: 10000 });
      const frame = panel.locator('iframe');
      await frame.waitFor({ state: 'attached', timeout: 10000 });
      assert.equal(await frame.count(), 1, `${lang} Marongiu interview panel must contain exactly one iframe`);
      assert.equal(await frame.getAttribute('src'), exactPlayerURL, `${lang} Marongiu player does not start at 04:19`);
      assert.equal(await button.getAttribute('aria-expanded'), 'true', `${lang} Marongiu player did not report playback`);
      assert.equal(await moment.getAttribute('aria-current'), 'true', `${lang} Marongiu chapter 2 is not marked current`);
      await assertNoHorizontalOverflow(page, `${lang} Marongiu person player open`, 375);
      const result = await responsePromise;
      if (result.error) throw result.error;
      assert.equal(result.response.status(), 200, `${lang} Marongiu player did not receive the local stub`);
      assert.equal(network.stubbedPlayers[0], exactPlayerURL, `${lang} Marongiu video was not locally stubbed`);
    } finally {
      network.allowedPlayerURLs.delete(exactPlayerURL);
    }
    await button.click();
    await panel.waitFor({ state: 'hidden', timeout: 10000 });
    assert.equal(await panel.locator('iframe').count(), 0, `${lang} closing the Marongiu player left an iframe attached`);
    assert.deepEqual(network.external, [exactPlayerURL], `${lang} Marongiu player made an unexpected external request: ${network.external.join(', ')}`);
    assert.deepEqual(network.stubbedPlayers, [exactPlayerURL], `${lang} Marongiu player did not use only its exact local stub`);
  } finally {
    await page.close();
    await context.close();
  }

  const staticContext = await browser.newContext({
    viewport: { width: 375, height: 900 }, locale: lang, serviceWorkers: 'block', javaScriptEnabled: false
  });
  const staticNetwork = makeNetworkPolicy(staticContext);
  const staticPage = await staticContext.newPage();
  instrument(staticPage);
  try {
    await open(staticPage, route);
    await mainReady(staticPage);
    const fallback = staticPage.locator('main a[data-film-moment="259"][href*="youtube.com/watch?v=RfL90KxNNPw"][href*="t=259s"]');
    assert.equal(await fallback.count(), 1, `${lang} static Marongiu page must keep the 04:19 TV2000 fallback link`);
    await fallback.waitFor({ state: 'visible', timeout: 10000 });
    const fallbackURL = new URL(await fallback.evaluate(anchor => anchor.href));
    assert.equal(fallbackURL.searchParams.get('t'), '259s', `${lang} static TV2000 fallback does not retain the 259-second start time`);
    assert.deepEqual(staticNetwork.external, [], `${lang} no-JavaScript page made an external request: ${staticNetwork.external.join(', ')}`);
    await assertNoHorizontalOverflow(staticPage, `${lang} static Marongiu page`, 375);
  } finally {
    await staticPage.close();
    await staticContext.close();
  }
  return `375px; runtime TV2000 chapter 4:19 opens a locally stubbed player; no-JavaScript fallback preserves t=259s`;
}


async function checkCitablePassages(browser, lang) {
  const copyLabels = {
    it: { copied: 'Citazione copiata.', manual: 'Seleziona e copia la citazione' },
    en: { copied: 'Citation copied.', manual: 'Select and copy the citation' },
    sl: { copied: 'Navedba je kopirana.', manual: 'Označite in kopirajte navedbo' }
  };
  const playFromLabels = {
    it: /^Riproduci da\s+/,
    en: /^Play from\s+/,
    sl: /^Predvajaj od\s+/
  };
  const passages = [
    { label: 'Endrigo newsreel', page: '/studi/pola-in-un-disco/index.html', appShell: false, panel: 'film-ascoltare-1947', seconds: 465, displayTime: '7:45', videoId: VIDEO_ID },
    { label: 'Giulio Marongiu testimony', page: '/persone/giulio-marongiu/index.html', appShell: true, panel: 'person-recording', seconds: 259, displayTime: '4:19', videoId: 'RfL90KxNNPw' }
  ];
  const nextLanguage = { it: 'en', en: 'sl', sl: 'it' }[lang];

  for (const item of passages) {
    const prefix = lang === 'it' ? '' : '/' + lang;
    const route = prefix + item.page;
    const targetId = 'passaggio-' + item.panel + '-' + item.seconds;
    const hash = '#' + targetId;
    const canonicalExpected = new URL(route.slice(1).replace(/index\.html$/, ''), PUBLISHED_BASE).href;
    const context = await browser.newContext({ viewport: { width: 375, height: 900 }, locale: lang, serviceWorkers: 'block' });
    const network = makeNetworkPolicy(context);
    const page = await context.newPage();
    instrument(page);
    await page.addInitScript(() => {
      window.__qaClipboardCalls = [];
      window.__qaClipboardShouldReject = true;
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async value => {
            window.__qaClipboardCalls.push(value);
            if (window.__qaClipboardShouldReject) throw new Error('test-denied');
          }
        }
      });
    });

    try {
      await open(page, route);
      await mainReady(page);
      assert.match(await page.locator('html').getAttribute('lang'), new RegExp('^' + lang + '(?:-|$)'), lang + ' ' + item.label + ' page has the wrong language');
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), canonicalExpected, lang + ' ' + item.label + ' canonical edition URL is wrong');

      const row = page.locator('#' + targetId);
      await row.waitFor({ state: 'visible', timeout: 10000 });
      assert.equal(await row.evaluate(node => node.matches('.film-moments li')), true, lang + ' ' + item.label + ' target is not a film-moment list item');
      assert.equal(await row.locator('time').innerText(), item.displayTime, lang + ' ' + item.label + ' displayed time does not match the cited seconds');
      const originalLink = row.locator('a[data-film-moment="' + item.seconds + '"]');
      assert.equal(await originalLink.count(), 1, lang + ' ' + item.label + ' original timestamp link is missing');
      const originalURL = new URL(await originalLink.evaluate(anchor => anchor.href));
      assert.equal(originalURL.hostname, 'www.youtube.com', lang + ' ' + item.label + ' original link does not lead to YouTube');
      assert.equal(originalURL.pathname, '/watch', lang + ' ' + item.label + ' original link is not a watch URL');
      assert.equal(originalURL.searchParams.get('v'), item.videoId, lang + ' ' + item.label + ' original link has the wrong video ID');
      assert.equal(originalURL.searchParams.get('t'), String(item.seconds) + 's', lang + ' ' + item.label + ' original link lost its timestamp');

      const citationButton = row.locator('button[data-cite-seconds="' + item.seconds + '"]');
      await citationButton.waitFor({ state: 'visible', timeout: 10000 });
      await citationButton.click();
      const fallback = row.locator('.citation-feedback textarea');
      await fallback.waitFor({ state: 'visible', timeout: 10000 });
      const citation = await fallback.inputValue();
      assert.equal(await fallback.getAttribute('aria-label'), copyLabels[lang].manual, lang + ' ' + item.label + ' fallback label is not localized');
      assert.equal(await fallback.evaluate(field => field.readOnly), true, lang + ' ' + item.label + ' fallback textarea must be read-only');
      assert.ok(citation.includes(canonicalExpected + hash), lang + ' ' + item.label + ' citation must use the canonical edition URL and passage ID');
      assert.equal(await fallback.evaluate(field => document.activeElement === field && field.selectionStart === 0 && field.selectionEnd === field.value.length), true,
        lang + ' ' + item.label + ' fallback textarea is not focused with its text selected');
      assert.deepEqual(await page.evaluate(() => window.__qaClipboardCalls), [citation], lang + ' ' + item.label + ' clipboard stub did not receive only the citation');
      assert.deepEqual(network.external, [], lang + ' ' + item.label + ' page contacted an external service before playback: ' + network.external.join(', '));

      await page.evaluate(() => { window.__qaClipboardShouldReject = false; });
      await citationButton.click();
      await page.waitForFunction(({ targetId, copied }) => {
        const status = document.querySelector('#' + targetId + ' .citation-feedback');
        return status?.textContent.trim() === copied && !status.querySelector('textarea');
      }, { targetId, copied: copyLabels[lang].copied }, { timeout: 10000 });
      assert.deepEqual(await page.evaluate(() => window.__qaClipboardCalls), [citation, citation], lang + ' ' + item.label + ' clipboard stub must record the same citation twice');
      assert.deepEqual(network.external, [], lang + ' ' + item.label + ' citation actions made an external request');

      await open(page, route + hash);
      await assertFragmentRoute(page, route, hash, lang + ' ' + item.label + ' shared passage URL');
      await mainReady(page);
      const target = page.locator('#' + targetId);
      assert.equal(await target.evaluate(node => node.matches(':target')), true, lang + ' ' + item.label + ' direct shared URL did not land on the passage');
      const appLoader = page.locator('script[src*="avvio-app.js"][data-app-mode="page"]');
      assert.equal(await appLoader.count(), Number(item.appShell), lang + ' ' + item.label + ' page has the wrong app loader');
      const appSources = await appLoader.evaluateAll(nodes => nodes.flatMap(node =>
        JSON.parse(node.dataset.appSrcs || '[]').map(source => new URL(source, document.baseURI).href)));
      assert.equal(appSources.length > 0, item.appShell, lang + ' ' + item.label + ' unexpected app source list');
      const loadedResources = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name));
      const scriptPreloads = await page.locator('link[rel="preload"][as="script"]').evaluateAll(links => links.map(link => link.href));
      const loadedAtlasRuntime = [...loadedResources, ...scriptPreloads].some(url =>
        /\/(?:atlante|storie|vite-ricerche|interfaccia)\.js$/.test(new URL(url).pathname));
      assert.equal(loadedAtlasRuntime, false, lang + ' ' + item.label + ' loaded the atlas on a direct passage link');
      for (const source of appSources) {
        assert.equal(loadedResources.includes(source), false, lang + ' ' + item.label + ' shared passage startup loaded an app module: ' + source);
        assert.equal(scriptPreloads.includes(source), false, lang + ' ' + item.label + ' shared passage startup preloaded an app module: ' + source);
      }
      assert.equal(await page.locator('main h1').isVisible(), true, lang + ' ' + item.label + ' static page heading disappeared on shared startup');
      assert.equal(await page.locator('iframe').count(), 0, lang + ' ' + item.label + ' shared passage startup must not create a player iframe');
      assert.deepEqual(network.external, [], lang + ' ' + item.label + ' shared passage startup made an external request');

      const nextPrefix = nextLanguage === 'it' ? '' : '/' + nextLanguage;
      const nextRoute = nextPrefix + item.page;
      const languageLink = page.locator('.edition-switch a[hreflang="' + nextLanguage + '"]');
      await page.waitForFunction(({ nextLanguage, targetId }) => {
        const link = document.querySelector('.edition-switch a[hreflang="' + nextLanguage + '"]');
        return link && new URL(link.href).hash === '#' + targetId;
      }, { nextLanguage, targetId }, { timeout: 10000 });
      await languageLink.click();
      await assertFragmentRoute(page, nextRoute, hash, lang + ' → ' + nextLanguage + ' ' + item.label + ' language switch');
      await mainReady(page);
      assert.equal(await page.locator('#' + targetId).evaluate(node => node.matches(':target')), true,
        nextLanguage + ' ' + item.label + ' language switch lost the target passage');
      assert.equal(await page.locator('iframe').count(), 0, nextLanguage + ' ' + item.label + ' language switch created a player iframe');
      assert.deepEqual(network.external, [], nextLanguage + ' ' + item.label + ' language switch made an external request');

      const button = page.locator('button[data-remote-reader="film"][data-url*="/embed/' + item.videoId + '"]');
      assert.equal(await button.count(), 1, nextLanguage + ' ' + item.label + ' playback button is missing');
      await button.waitFor({ state: 'visible', timeout: 10000 });
      const panelId = await button.getAttribute('aria-controls');
      assert.equal(panelId, item.panel, nextLanguage + ' ' + item.label + ' playback button controls the wrong panel');
      const panel = page.locator('#' + panelId);
      assert.equal(await panel.isVisible(), false, nextLanguage + ' ' + item.label + ' player must start closed');
      assert.match((await button.innerText()).replace(/\s+/g, ' '), playFromLabels[nextLanguage],
        nextLanguage + ' ' + item.label + ' button must offer playback from the shared passage');
      assert.equal(await page.locator('iframe').count(), 0, nextLanguage + ' ' + item.label + ' player iframe exists before activation');
      assert.deepEqual(network.external, [], nextLanguage + ' ' + item.label + ' destination contacted YouTube before activation');

      const expectedURL = new URL(await button.getAttribute('data-url'));
      expectedURL.searchParams.set('start', String(item.seconds));
      expectedURL.searchParams.set('autoplay', '1');
      const playerURL = expectedURL.href;
      const responsePromise = page.waitForResponse(response => response.url() === playerURL, { timeout: 10000 })
        .then(response => ({ response }), error => ({ error }));
      network.allowedPlayerURLs.add(playerURL);
      try {
        await button.click();
        await panel.waitFor({ state: 'visible', timeout: 10000 });
        const frame = panel.locator('iframe');
        await frame.waitFor({ state: 'attached', timeout: 10000 });
        assert.equal(await frame.getAttribute('src'), playerURL, nextLanguage + ' ' + item.label + ' playback did not start at the shared passage');
        assert.equal(await button.getAttribute('aria-expanded'), 'true', nextLanguage + ' ' + item.label + ' player button did not report playback');
        assert.equal(await page.locator('#' + targetId).evaluate(node => node.matches(':target')), true,
          nextLanguage + ' ' + item.label + ' playback changed the passage fragment');
        const result = await responsePromise;
        if (result.error) throw result.error;
        assert.equal(result.response.status(), 200, nextLanguage + ' ' + item.label + ' player did not receive the local stub');
      } finally {
        network.allowedPlayerURLs.delete(playerURL);
      }
      await button.click();
      await panel.waitFor({ state: 'hidden', timeout: 10000 });
      await panel.locator('iframe').waitFor({ state: 'detached', timeout: 10000 });
      assert.equal(await page.locator('iframe').count(), 0, nextLanguage + ' ' + item.label + ' closing the player left an iframe attached');
      assert.equal(new URL(page.url()).hash, hash, nextLanguage + ' ' + item.label + ' closing the player changed the passage fragment');
      assert.deepEqual(network.stubbedPlayers, [playerURL], nextLanguage + ' ' + item.label + ' playback did not use only its exact local stub');
      assert.deepEqual(network.external, [playerURL], nextLanguage + ' ' + item.label + ' made an unexpected external request');
      assert.equal(network.allowedPlayerURLs.size, 0, nextLanguage + ' ' + item.label + ' left a player URL allowed');
    } finally {
      await page.close();
      await context.close();
    }

    const staticContext = await browser.newContext({
      viewport: { width: 375, height: 900 }, locale: lang, serviceWorkers: 'block', javaScriptEnabled: false
    });
    const staticNetwork = makeNetworkPolicy(staticContext);
    const staticPage = await staticContext.newPage();
    instrument(staticPage);
    try {
      await open(staticPage, route + hash);
      await mainReady(staticPage);
      await assertFragmentRoute(staticPage, route, hash, lang + ' ' + item.label + ' no-JavaScript URL');
      const target = staticPage.locator('#' + targetId);
      assert.equal(await target.evaluate(node => node.matches(':target')), true, lang + ' ' + item.label + ' no-JavaScript fragment is not native');
      const bounds = await target.boundingBox();
      assert.ok(bounds && bounds.y >= -2 && bounds.y < 900, lang + ' ' + item.label + ' no-JavaScript page did not scroll to the native anchor');
      const fallbackLink = target.locator('a[data-film-moment="' + item.seconds + '"]');
      assert.equal(await fallbackLink.count(), 1, lang + ' ' + item.label + ' no-JavaScript timestamp link is missing');
      const fallbackURL = new URL(await fallbackLink.evaluate(anchor => anchor.href));
      assert.equal(fallbackURL.searchParams.get('v'), item.videoId, lang + ' ' + item.label + ' no-JavaScript link has the wrong video ID');
      assert.equal(fallbackURL.searchParams.get('t'), String(item.seconds) + 's', lang + ' ' + item.label + ' no-JavaScript link lost its timestamp');
      const hiddenPlayer = staticPage.locator('button[data-remote-reader="film"][data-url*="/embed/' + item.videoId + '"]');
      assert.equal(await hiddenPlayer.count(), 1, lang + ' ' + item.label + ' no-JavaScript static player control is missing');
      assert.equal(await hiddenPlayer.isVisible(), false, lang + ' ' + item.label + ' no-JavaScript page must retain its static fallback presentation');
      assert.equal(await staticPage.locator('iframe').count(), 0, lang + ' ' + item.label + ' no-JavaScript page must not create a player iframe');
      assert.deepEqual(staticNetwork.external, [], lang + ' ' + item.label + ' no-JavaScript page made an external request');
    } finally {
      await staticPage.close();
      await staticContext.close();
    }
  }
  return 'All three editions: canonical passage citation, clipboard fallback, shared-anchor startup, opt-in player stub, close, language switch and native no-JavaScript timestamp link';
}

async function checkSchoolFacsimiles(browser, lang) {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, locale: lang, serviceWorkers: 'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    const route = FOCUSED_STUDY_ROUTES[lang].schools;
    await open(page, `${route}#diplomi-e-scuola-slovena`);
    await mainReady(page);
    await assertFragmentRoute(page, route, '#diplomi-e-scuola-slovena', `${lang} teacher diploma chapter`);
    assert.match(await page.locator('html').getAttribute('lang'), new RegExp(`^${lang}(?:-|$)`), `${lang} schools route has the wrong language`);
    const chapter = page.locator('#diplomi-e-scuola-slovena');
    const facsimiles = chapter.locator('details.chapter-facsimile');
    assert.equal(await facsimiles.count(), 3, `${lang} schools chapter must contain all three Chamber pages`);
    assert.deepEqual(network.external, [], `${lang} schools page made an external request before opening a page: ${network.external.join(', ')}`);

    for (const pageNumber of ['42343', '42344', '42345']) {
      const imageSelector = `img[src$="camera-bernetic-1968-${pageNumber}.webp"]`;
      const details = chapter.locator(`details.chapter-facsimile:has(${imageSelector})`);
      assert.equal(await details.count(), 1, `${lang} Chamber page ${pageNumber} is missing its facsimile details`);
      if (!(await details.evaluate(element => element.open))) await details.locator('summary').click();
      const image = details.locator(imageSelector);
      await image.scrollIntoViewIfNeeded();
      await image.waitFor({ state: 'attached', timeout: 10000 });
      await image.evaluate(element => element.decode());
      const dimensions = await image.evaluate(element => ({ width: element.naturalWidth, height: element.naturalHeight, src: element.currentSrc }));
      assert.ok(dimensions.width > 0 && dimensions.height > 0, `${lang} Chamber page ${pageNumber} facsimile did not load`);
      assert.ok(dimensions.src.startsWith(baseURL + '/assets/'), `${lang} Chamber page ${pageNumber} is not served locally: ${dimensions.src}`);
      await assertNoHorizontalOverflow(page, `${lang} Chamber page ${pageNumber}`, 375);
    }

    const download = chapter.locator('a[download][href*="camera-1968-01-16-bernetic.pdf"]');
    assert.equal(await download.count(), 1, `${lang} schools chapter must link the complete local Chamber PDF`);
    const pdfURL = new URL(await download.evaluate(anchor => anchor.href));
    assert.equal(pdfURL.origin, new URL(baseURL).origin, `${lang} Chamber PDF is not local`);
    assert.equal(pdfURL.pathname, '/assets/camera-1968-01-16-bernetic.pdf', `${lang} Chamber PDF path is incorrect`);
    if (!checkedLocalPDFs.has(pdfURL.href)) {
      const response = await page.request.get(pdfURL.href, { timeout: 10000 });
      assert.equal(response.status(), 200, `${lang} local Chamber PDF returned HTTP ${response.status()}`);
      assert.equal((await response.body()).subarray(0, 5).toString('ascii'), '%PDF-', `${lang} local Chamber download is not a PDF`);
      checkedLocalPDFs.add(pdfURL.href);
    }
    assert.deepEqual(network.external, [], `${lang} facsimile check made an external request: ${network.external.join(', ')}`);
    return `375px; all three full-page scans and local PDF opened without third-party requests or overflow`;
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
    for (const [widthIndex, width] of FOCUSED_WIDTHS.entries()) {
      if (widthIndex > 0) await page.reload({ waitUntil: 'domcontentloaded' });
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

      const primorskiDocument = chapter.locator('#documento-primorski-list-appello-1906');
      assert.equal(await primorskiDocument.count(), 1, `${lang} chapter must include the Primorski list appeal scan`);
      const primorskiState = await primorskiDocument.evaluate(element => ({
        open: element.matches('details') ? element.open : element.closest('details')?.open === true,
        hasImage: Boolean(element.querySelector('img'))
      }));
      assert.ok(primorskiState.open, `${lang} Primorski list scan must be open in the reading view`);
      assert.ok(primorskiState.hasImage, `${lang} Primorski list scan must contain its image`);
      const primorskiImage = primorskiDocument.locator('img').first();
      await primorskiImage.scrollIntoViewIfNeeded();
      await primorskiImage.evaluate(image => image.decode());
      const primorskiImageURL = new URL(await primorskiImage.evaluate(image => image.src));
      assert.equal(primorskiImageURL.origin, new URL(baseURL).origin, `${lang} Primorski list image is not served locally`);
      assert.ok(await primorskiImage.evaluate(image => image.naturalWidth > 0), `${lang} Primorski list scan image did not decode`);

      const primorskiDownloads = primorskiDocument.locator('a[download]');
      assert.equal(await primorskiDownloads.count(), 1, `${lang} Primorski list scan must have exactly one download link`);
      const primorskiPDF = new URL(await primorskiDownloads.evaluate(anchor => anchor.href));
      assert.equal(primorskiPDF.origin, new URL(baseURL).origin, `${lang} Primorski list PDF is not served locally`);
      assert.equal(primorskiPDF.pathname, '/assets/primorski-list-1906-07-12.pdf', `${lang} Primorski list download does not use the shared scan PDF`);
      if (!checkedLocalPDFs.has(primorskiPDF.href)) {
        const pdfResponse = await page.request.get(primorskiPDF.href, { timeout: 10000 });
        assert.equal(pdfResponse.status(), 200, `${lang} Primorski list PDF returned HTTP ${pdfResponse.status()}`);
        const pdfHeader = (await pdfResponse.body()).subarray(0, 5).toString('ascii');
        assert.equal(pdfHeader, '%PDF-', `${lang} Primorski list download does not have a PDF signature`);
        checkedLocalPDFs.add(primorskiPDF.href);
      }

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
      const sheet = grazerDocument.locator('.facsimile-sheet');
      assert.equal(await zoom.getAttribute('aria-expanded'), 'false', `${lang} Grazer Tagblatt zoom must start off at ${width}px`);
      assert.equal(await sheet.evaluate(element => element.classList.contains('zoomed')), false, `${lang} Grazer Tagblatt sheet must start unzoomed at ${width}px`);
      const initialImageWidth = await grazerImage.evaluate(image => image.getBoundingClientRect().width);
      await zoom.click();
      assert.equal(await zoom.getAttribute('aria-expanded'), 'true', `${lang} Grazer Tagblatt zoom button did not activate`);
      assert.equal(await sheet.evaluate(element => element.classList.contains('zoomed')), true, `${lang} Grazer Tagblatt sheet did not enter zoom mode`);
      const zoomedGeometry = await sheet.evaluate(element => {
        const image = element.querySelector('img');
        return {
          clientWidth: element.clientWidth,
          scrollWidth: element.scrollWidth,
          imageWidth: image.getBoundingClientRect().width,
          naturalWidth: image.naturalWidth,
          tabIndex: element.getAttribute('tabindex')
        };
      });
      assert.ok(zoomedGeometry.imageWidth > initialImageWidth + 1, `${lang} Grazer Tagblatt image did not grow in zoom mode at ${width}px`);
      assert.ok(zoomedGeometry.imageWidth >= zoomedGeometry.naturalWidth - 1, `${lang} Grazer Tagblatt zoom does not expose the image's full ${zoomedGeometry.naturalWidth}px resolution`);
      assert.ok(zoomedGeometry.scrollWidth > zoomedGeometry.clientWidth, `${lang} Grazer Tagblatt zoom did not provide a pannable image area`);
      assert.equal(zoomedGeometry.tabIndex, '0', `${lang} Grazer Tagblatt zoom area is not keyboard focusable`);
      await sheet.evaluate(element => { element.scrollLeft = element.scrollWidth; });
      assert.ok(await sheet.evaluate(element => element.scrollLeft > 0), `${lang} Grazer Tagblatt zoom area cannot pan horizontally`);
      await assertNoHorizontalOverflow(page, `${lang} newspaper chapter`, width);
      await zoom.click();
      assert.equal(await zoom.getAttribute('aria-expanded'), 'false', `${lang} Grazer Tagblatt zoom button did not turn off at ${width}px`);
      assert.equal(await sheet.evaluate(element => element.classList.contains('zoomed')), false, `${lang} Grazer Tagblatt sheet retained its zoom class at ${width}px`);
      const collapsedGeometry = await sheet.evaluate(element => ({
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        imageWidth: element.querySelector('img').getBoundingClientRect().width,
        tabIndex: element.getAttribute('tabindex')
      }));
      assert.ok(collapsedGeometry.imageWidth < zoomedGeometry.imageWidth - 1, `${lang} Grazer Tagblatt image did not shrink after zoom at ${width}px`);
      assert.ok(collapsedGeometry.scrollWidth <= collapsedGeometry.clientWidth + 1, `${lang} collapsed Grazer Tagblatt image still overflows its pan area`);
      assert.equal(collapsedGeometry.tabIndex, null, `${lang} collapsed Grazer Tagblatt pan area remained keyboard-focusable`);
      await assertNoHorizontalOverflow(page, `${lang} newspaper chapter after zoom`, width);
    }
    return `index jump; two Slovene originals; quote readings visible in IT/EN and hidden in SL; readable document open; Grazer Tagblatt full-resolution zoom and pan on/off; ${FOCUSED_WIDTHS.join('/')}px without overflow`;
  } finally {
    await page.close();
    await context.close();
  }
}

async function checkFranjaPlayer(page, network, lang) {
  const button = page.locator(`[data-remote-reader="film"][data-url*="${FRANJA_VIDEO_ID}"]`);
  assert.equal(await button.count(), 1, `${lang} hospital dossier must declare one Franja player`);
  await button.waitFor({ state: 'visible', timeout: 10000 });
  const hasPlayer = await button.evaluate((element, videoId) => Array.from(element.attributes).some(attribute => attribute.value.includes(videoId)), FRANJA_VIDEO_ID);
  assert.ok(hasPlayer, `${lang} hospital dossier does not declare YouTube player ${FRANJA_VIDEO_ID}`);

  const panelId = await button.getAttribute('aria-controls');
  assert.ok(panelId, `${lang} Franja player does not identify its controlled panel`);
  const panel = page.locator(`#${panelId}`);
  const moments = page.locator('.chapter-interview a[data-film-moment]');
  const firstMoment = page.locator('.chapter-interview a[data-film-moment="170"]');
  const secondMoment = page.locator('.chapter-interview a[data-film-moment="220"]');
  assert.equal(await moments.count(), 3, `${lang} Franja film should expose all three moment links`);
  assert.match(await firstMoment.innerText(), /2:50/, `${lang} 170-second segment is not labelled 2:50`);
  assert.match(await secondMoment.innerText(), /3:40/, `${lang} 220-second segment is not labelled 3:40`);

  const initialStubCount = network.stubbedPlayers.length;
  const initialVideoRequestCount = network.external.filter(url => url.includes(FRANJA_VIDEO_ID)).length;
  assert.equal(initialVideoRequestCount, initialStubCount, `${lang} dossier attempted a Franja video request outside the local stub`);
  assert.equal(await page.locator('iframe').count(), 0, `${lang} Franja iframe exists before user input`);
  assert.equal(await panel.isVisible(), false, `${lang} Franja player panel is visible before user input`);
  assert.equal(await button.getAttribute('aria-expanded'), 'false', `${lang} Franja player must start collapsed`);
  assert.equal(await button.evaluate(element => element.tabIndex), 0, `${lang} Franja player button is not keyboard focusable`);
  assert.equal(await page.locator('.chapter-interview a[data-film-moment][aria-current]').count(), 0, `${lang} a film moment is marked current before playback`);

  const baseURL = new URL(await button.getAttribute('data-url'));
  assert.equal(baseURL.hostname, 'www.youtube-nocookie.com', `${lang} Franja player does not use the privacy-enhanced embed`);
  assert.equal(baseURL.pathname, `/embed/${FRANJA_VIDEO_ID}`, `${lang} Franja player has the wrong video ID`);
  const expectedURLs = [];

  const openWithLocalStub = async (expectedURL, activate, label) => {
    const stubCount = network.stubbedPlayers.length;
    const requestCount = network.external.filter(url => url.includes(FRANJA_VIDEO_ID)).length;
    const responsePromise = page.waitForResponse(response => response.url() === expectedURL, { timeout: 10000 })
      .then(response => ({ response }), error => ({ error }));
    network.allowedPlayerURLs.add(expectedURL);
    try {
      await activate();
      const result = await responsePromise;
      if (result.error) throw result.error;
      assert.equal(result.response.status(), 200, `${lang} ${label} did not receive the local player stub`);
      assert.equal(network.stubbedPlayers.length, stubCount + 1, `${lang} ${label} created an unexpected number of local player requests`);
      assert.equal(network.stubbedPlayers[stubCount], expectedURL, `${lang} ${label} used an unexpected stub URL`);
      assert.equal(network.external.filter(url => url.includes(FRANJA_VIDEO_ID)).length, requestCount + 1, `${lang} ${label} triggered an unexpected media request`);
      expectedURLs.push(expectedURL);
    } finally {
      network.allowedPlayerURLs.delete(expectedURL);
    }
  };

  const assertCurrentMoment = async start => {
    const active = page.locator('.chapter-interview a[data-film-moment][aria-current="true"]');
    assert.equal(await active.count(), 1, `${lang} must mark only one film moment current`);
    assert.equal(await active.getAttribute('data-film-moment'), start, `${lang} the wrong Franja film moment is current`);
  };

  const assertClosed = async label => {
    await panel.waitFor({ state: 'hidden', timeout: 10000 });
    await panel.locator('iframe').waitFor({ state: 'detached', timeout: 10000 });
    assert.equal(await button.getAttribute('aria-expanded'), 'false', `${lang} ${label} did not close the player`);
    assert.equal(await page.locator('iframe').count(), 0, `${lang} ${label} left an iframe attached`);
    assert.equal(await page.locator('.chapter-interview a[data-film-moment][aria-current]').count(), 0, `${lang} ${label} left a film moment current`);
  };

  for (const [start, label, link] of [['170', '2:50', firstMoment], ['220', '3:40', secondMoment]]) {
    const segmentURL = new URL(baseURL);
    segmentURL.searchParams.set('start', start);
    segmentURL.searchParams.set('autoplay', '1');
    const expectedURL = segmentURL.href;
    assert.equal(await link.evaluate(element => element.tabIndex), 0, `${lang} ${label} segment is not keyboard focusable`);
    await link.focus();
    assert.equal(await link.evaluate(element => document.activeElement === element), true, `${lang} ${label} segment did not receive keyboard focus`);
    await openWithLocalStub(expectedURL, async () => {
      await page.keyboard.press('Enter');
      await panel.waitFor({ state: 'visible', timeout: 10000 });
      const frame = panel.locator('iframe');
      await frame.waitFor({ state: 'attached', timeout: 10000 });
      assert.equal(await frame.count(), 1, `${lang} ${label} panel must contain exactly one iframe`);
      assert.equal(await page.locator('iframe').count(), 1, `${lang} ${label} playback must create only one iframe`);
      assert.equal(await button.getAttribute('aria-expanded'), 'true', `${lang} ${label} button did not report the open state`);
      const source = new URL(await frame.getAttribute('src'));
      assert.equal(source.href, expectedURL, `${lang} ${label} iframe URL is not the selected segment`);
      assert.equal(source.searchParams.get('start'), start, `${lang} ${label} iframe starts at the wrong time`);
      assert.equal(source.searchParams.get('autoplay'), '1', `${lang} ${label} iframe does not autoplay the selected segment`);
      await assertCurrentMoment(start);
    }, `${label} segment`);
    await button.focus();
    await page.keyboard.press('Enter');
    await assertClosed(`${label} close`);
    assert.equal(network.external.filter(url => url.includes(FRANJA_VIDEO_ID)).length, initialVideoRequestCount + expectedURLs.length, `${lang} ${label} close caused an extra media request`);
  }

  const startURL = baseURL.href;
  await button.focus();
  await openWithLocalStub(startURL, async () => {
    await page.keyboard.press('Enter');
    await panel.waitFor({ state: 'visible', timeout: 10000 });
    const frame = panel.locator('iframe');
    await frame.waitFor({ state: 'attached', timeout: 10000 });
    assert.equal(await frame.count(), 1, `${lang} start playback must contain exactly one iframe`);
    assert.equal(await page.locator('iframe').count(), 1, `${lang} start playback must create only one iframe`);
    assert.equal(await button.getAttribute('aria-expanded'), 'true', `${lang} start button did not report the open state`);
    const source = new URL(await frame.getAttribute('src'));
    assert.equal(source.href, startURL, `${lang} reopening the film must start from the beginning`);
    assert.equal(source.searchParams.has('start'), false, `${lang} reopening the film unexpectedly kept a segment start time`);
    assert.equal(source.searchParams.has('autoplay'), false, `${lang} reopening the film unexpectedly kept segment autoplay`);
    assert.equal(await page.locator('.chapter-interview a[data-film-moment][aria-current]').count(), 0, `${lang} reopening the film must clear the current moment`);
  }, 'start playback');
  await button.focus();
  await page.keyboard.press('Enter');
  await assertClosed('start playback close');

  const expectedVideoRequests = network.external.filter(url => url.includes(FRANJA_VIDEO_ID)).slice(initialVideoRequestCount);
  assert.deepEqual(network.stubbedPlayers.slice(initialStubCount), expectedURLs, `${lang} Franja player requests did not all use the approved local stubs`);
  assert.deepEqual(expectedVideoRequests, expectedURLs, `${lang} Franja player attempted an unapproved remote media request`);
  assert.equal(network.allowedPlayerURLs.size, 0, `${lang} Franja player left a remote URL temporarily allowed`);
  return `keyboard 2:50 and 3:40 segment playback, one iframe, matching aria-current, close/reopen from start; all media fulfilled locally`;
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
      const homeHref = new URL(await page.locator('link[rel="home"]').getAttribute('href'));
      const canonicalRelativePath = target.franjaPerson
        .replace(/^\/(?:en|sl)\//, '')
        .replace(/^\/+/, '')
        .replace(/index\.html$/, '');
      const expectedCanonical = new URL(canonicalRelativePath, homeHref);
      assert.equal(canonical.origin, new URL(PUBLISHED_BASE).origin, `${lang} Franja profile has unexpected canonical origin ${canonical.origin}`);
      assert.equal(canonical.href, expectedCanonical.href, `${lang} Franja profile has unexpected canonical URL ${canonical.href}`);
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

function parseRISRecords(content) {
  const blocks = content.trim().split(/\r?\n\s*\r?\n/);
  assert.ok(blocks.length > 0 && blocks[0], 'RIS download is empty');
  return blocks.map((block, index) => {
    const type = block.match(/^TY  - ([^\r\n]+)$/m);
    const title = block.match(/^TI  - ([^\r\n]+)$/m);
    const url = block.match(/^UR  - ([^\r\n]+)$/m);
    assert.ok(type && title && url, `RIS record ${index + 1} is missing TY, TI or UR`);
    assert.match(block, /^ER  -\s*$/m, `RIS record ${index + 1} is not terminated`);
    return { type: type[1], title: title[1], url: url[1],
      authors: Array.from(block.matchAll(/^AU  - ([^\r\n]+)$/gm), row => row[1]),
      year: block.match(/^PY  - (\d{4})$/m)?.[1] };
  });
}

async function checkRISDownloadsWithoutJavaScript(page, lang) {
  const prefix = lang === 'it' ? '' : `/${lang}`;
  const labels = {
    it: 'Scarica la bibliografia in formato RIS',
    en: 'Download the RIS bibliography',
    sl: 'Prenesite bibliografijo RIS'
  };
  const studies = [
    { slug: 'rotte' },
    { slug: 'gorizia-buenos-aires' },
    { slug: 'ana-vidovic-anka-i-stanko' },
    { slug: 'nomi' }
  ];
  const recordsByStudy = new Map();

  for (const study of studies) {
    const route = `${prefix}/studi/${study.slug}/index.html`;
    await open(page, route);
    await mainReady(page);
    assert.match(await page.locator('html').getAttribute('lang'), new RegExp(`^${lang}(?:-|$)`), `${lang} study has the wrong language`);

    const citation = page.locator('details[data-reading-citation]');
    assert.equal(await citation.count(), 1, `${lang} ${study.slug} citation section is missing or duplicated`);
    if (!(await citation.evaluate(element => element.open))) await citation.locator('summary').click();
    const link = citation.locator('a[download][href*="bibliography.ris"]');
    assert.equal(await link.count(), 1, `${lang} ${study.slug} must have exactly one RIS link`);
    assert.equal((await link.innerText()).trim(), labels[lang], `${lang} ${study.slug} RIS label is not localized`);

    const target = new URL(await link.getAttribute('href'), page.url());
    assert.equal(target.origin, new URL(baseURL).origin, `${lang} ${study.slug} RIS link is not local`);
    assert.equal(target.pathname, `/studi/${study.slug}/bibliography.ris`, `${lang} ${study.slug} RIS link points to the wrong shared file`);
    const bounds = await link.boundingBox();
    assert.ok(bounds && bounds.height >= 44, `${lang} ${study.slug} RIS link is too small for touch`);
    await assertNoHorizontalOverflow(page, `${lang} ${study.slug} RIS citation`, 375);

    const downloadPromise = page.waitForEvent('download', { timeout: 10000 });
    await link.click();
    const download = await downloadPromise;
    assert.equal(download.suggestedFilename(), 'bibliography.ris', `${lang} ${study.slug} download has the wrong filename`);
    const downloadPath = await download.path();
    assert.ok(downloadPath, `${lang} ${study.slug} download did not produce a readable file`);
    const records = parseRISRecords(await fs.promises.readFile(downloadPath, 'utf8'));
    assert.ok(records.length > 0, `${lang} ${study.slug} download has no records`);
    const expectedTypes = {
      rotte:{ELEC:33, JOUR:5},
      'gorizia-buenos-aires':{ELEC:8, JOUR:4},
      'ana-vidovic-anka-i-stanko':{ELEC:5, JOUR:3},
      nomi:{ELEC:166, JOUR:8, BOOK:2, ENCYC:1, RPRT:1}
    };
    const types = {};
    for (const record of records) {
      types[record.type] = (types[record.type] || 0) + 1;
      if (record.type === 'ELEC') continue;
      assert.ok(record.authors.length && record.year, 'A reviewed publication lacks an author or year: '+record.title);
    }
    assert.deepEqual(types,expectedTypes[study.slug], `${lang} ${study.slug} has an unexpected RIS type`);
    const urls = records.map(record => record.url);
    assert.equal(new Set(urls).size, urls.length, `${lang} ${study.slug} export repeats an identical source URL`);
    recordsByStudy.set(study.slug, records);
  }

  const rotte = recordsByStudy.get('rotte');
  assert.ok(rotte.some(r=>r.type==='JOUR' && r.year==='2007' && r.authors.includes('Kalc, Aleksej')));
  const decreeURL = 'https://www.gazzettaufficiale.it/do/gazzetta/downloadPdf?dataPubblicazioneGazzetta=20260402&edizione=0&estensione=pdf&home=true&numeroGazzetta=77&numeroSupplemento=12&progressivo=0&tipoSerie=SG&tipoSupplemento=SO#page=5';
  assert.ok(rotte.some(record => record.url === decreeURL), `${lang} Rotte export lost the complete Gazzetta Ufficiale #page URL`);
  const sharedQuirinaleURL = 'https://www.quirinale.it/allegati_statici/ebookapp/20250210_ricordo.pdf#page=32';
  assert.equal(rotte.filter(record => record.url === sharedQuirinaleURL).length, 1, `${lang} Rotte must export a shared Quirinale destination only once`);

  const gorizia = recordsByStudy.get('gorizia-buenos-aires');
  const gospodarstvoURLs = [
    'https://www.dlib.si/details/URN%3ANBN%3ASI%3ADOC-GQFIKQCA',
    'https://dlib.si/stream/URN%3ANBN%3ASI%3ADOC-GQFIKQCA/9e31dfea-7c3d-4dd7-9e3c-87f126ad7637/PDF#page=5',
    'https://dlib.si/stream/URN%3ANBN%3ASI%3ADOC-GQFIKQCA/9e31dfea-7c3d-4dd7-9e3c-87f126ad7637/PDF#page=8',
    'https://dlib.si/stream/URN%3ANBN%3ASI%3ADOC-GQFIKQCA/9e31dfea-7c3d-4dd7-9e3c-87f126ad7637/PDF#page=9'
  ];
  for (const url of gospodarstvoURLs) {
    assert.ok(gorizia.some(record => record.title === 'Gospodarstvo' && record.url === url), `${lang} Gospodarstvo export lost ${url}`);
  }

  const ana = recordsByStudy.get('ana-vidovic-anka-i-stanko');
  assert.ok(ana.some(record => record.title === 'Ana Vidović: književni profil'), `${lang} RIS download lost title diacritics`);
  const placeNames = recordsByStudy.get('nomi');
  assert.ok(placeNames.some(record => record.url === 'https://vocab.getty.edu/page/tgn/7050592'), `${lang} place-name directory lost the Pieris authority record`);
  return '375×812, JavaScript disabled: 4 localized downloads, exact page fragments, one shared-source destination and diacritics';
}

async function checkGuideNavigation(browser, lang) {
  const root = ROUTES[lang].home.replace('index.html', '');
  const context = await browser.newContext({viewport:{width:320,height:740}, locale:lang});
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, root + 'studi/index.html#ricerche');
    const input = page.locator('#guide-query');
    const topic = page.locator('select[name="tema"]');
    const material = page.locator('select[name="materiale"]');
    const results = page.locator('[data-guide-keywords]:visible');
    const count = await results.count();
    assert.ok(count >= 66);
    await input.fill('Gruden');
    await topic.selectOption('scuola');
    await material.selectOption('documenti');
    assert.equal(await results.count(), 1);
    assert.match(await results.getAttribute('href'), /scuola-bilingue-di-speter/);
    await assertNoHorizontalOverflow(page, 'Filtered study index', 320);
    const next = lang === 'sl' ? 'en' : 'sl';
    await page.locator('.edition-switch a[hreflang="' + next + '"]').click();
    await input.waitFor({state:'visible'});
    assert.equal(await input.inputValue(), 'Gruden');
    assert.equal(await topic.inputValue(), 'scuola');
    assert.equal(await material.inputValue(), 'documenti');
    assert.equal(await results.count(), 1);
    await topic.selectOption('guerra');
    assert.ok(await page.locator('[data-guide-empty]').isVisible());
    await page.locator('[data-guide-clear]').click();
    assert.equal(await results.count(), count);
    assert.equal(new URL(page.url()).search, '');

    await input.fill('Senpeter Slovenov');
    const history = page.locator('[data-guide-keywords][href*="il-nome-di-san-pietro"]:visible');
    await history.click();
    const decree = page.locator('#il-decreto [data-quote-reading]').last();
    assert.match(await decree.textContent(), /San Pietro degli Schiavi.*San Pietro al Natisone/);
    const sheet = page.locator('#documento-il-consiglio');
    await page.locator('#il-consiglio .sheet-details a').first().click();
    await sheet.locator('.facsimile-sheet.zoomed').waitFor();
    const controls = sheet.locator('.sheet-controls');
    const bottom = await page.locator('.chapter-jump summary').evaluate(el => el.getBoundingClientRect().bottom);
    assert.ok(await controls.evaluate((el, edge) => el.getBoundingClientRect().top >= edge - 1, bottom));
    await assertNoHorizontalOverflow(page, 'Council minutes', 320);

    const study = root + 'studi/merna-cimitero/index.html';
    await open(page, study + '#merna-ricordo-di-famiglia-e-confine');
    const menu = page.locator('.chapter-jump details');
    const toggle = menu.locator('summary');
    await toggle.click();
    assert.equal(await menu.locator('[aria-current]').getAttribute('href'), '#merna-ricordo-di-famiglia-e-confine');
    await toggle.press('Escape');
    assert.equal(await menu.evaluate(el => el.open), false);
    await toggle.click();
    await menu.locator('a[href="#spostamento-del-confine"]').click();
    await assertFragmentRoute(page, study, '#spostamento-del-confine', 'Mobile chapter index');
    await menu.locator('a[aria-current][href="#spostamento-del-confine"]').waitFor({state:'attached'});
    assert.equal(await menu.evaluate(el => el.open), false);
    assert.ok(await page.locator('#spostamento-del-confine h2').evaluate(el => el.getBoundingClientRect().top >= 48));
    await page.setViewportSize({width:1100,height:800});
    assert.equal(await toggle.isVisible(), false);
    assert.ok(await page.locator('nav.study-index').isVisible());
    assert.deepEqual(network.external, []);
  } finally {
    await context.close();
  }
  return 'Combined study filters survive language changes. Mobile chapter navigation preserves visible headings.';
}

async function checkSourceNotes(browser, lang) {
  const root = ROUTES[lang].home.replace('index.html', '');
  const school = root + 'studi/scuola-bilingue-di-speter/index.html';
  const merna = root + 'studi/merna-cimitero/index.html';
  const viewport = {width:320, height:740};
  const context = await browser.newContext({viewport, locale:lang});
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, school + '#le-voci-dei-nonni');
    const link = page.locator('#le-voci-dei-nonni .paragraph-citation').first();
    const note = page.locator('.source-preview:visible');
    const initial = page.url();
    await link.focus();
    const top = await link.evaluate(el => el.getBoundingClientRect().top);
    await link.press('Enter');
    assert.equal(page.url(), initial);
    assert.equal(await link.getAttribute('aria-expanded'), 'true');
    assert.ok(await note.evaluate(el => el === document.activeElement));
    assert.equal(await note.locator('button').innerText(), {it:'Chiudi',en:'Close',sl:'Zapri'}[lang]);
    assert.equal(await note.locator('[id]').count(), 0);
    assert.match(await note.innerText(), /Živa Gruden/);
    await assertNoHorizontalOverflow(page, 'Inline source note', 320);
    await page.keyboard.press('Escape');
    assert.ok(await link.evaluate(el => el === document.activeElement));
    assert.equal(await note.count(), 0);
    assert.ok(Math.abs(await link.evaluate(el => el.getBoundingClientRect().top) - top) < 3);
    await link.click();
    await note.locator('a[href="#documento-gruden-377"]').click();
    await assertFragmentRoute(page, school, '#documento-gruden-377', 'Note to exact page');
    assert.ok(await page.locator('#documento-gruden-377 img').isVisible());

    await open(page, merna + '#spostamento-del-confine');
    const citations = page.locator('#spostamento-del-confine .paragraph-citations').first().locator('a');
    await citations.first().click();
    await citations.nth(1).click();
    assert.equal(await citations.first().getAttribute('aria-expanded'), 'false');
    const hash = await citations.nth(1).getAttribute('href');
    await note.locator('button').click();
    assert.ok(await citations.nth(1).evaluate(el => el === document.activeElement));
    await citations.nth(1).click();
    await note.locator('.source-preview-links a').last().click();
    await assertFragmentRoute(page, merna, hash, 'Note to bibliography');
    assert.deepEqual(network.external, []);
  } finally {
    await context.close();
  }

  const plain = await browser.newContext({viewport, javaScriptEnabled:false});
  try {
    const fallback = await plain.newPage();
    await open(fallback, merna);
    const citation = fallback.locator('.paragraph-citation').first();
    const hash = await citation.getAttribute('href');
    await citation.click();
    await assertFragmentRoute(fallback, merna, hash, 'Native citation without JavaScript');
  } finally {
    await plain.close();
  }
  return 'Localised notes, reading position, exact page and native bibliography links at 320px';
}

async function checkSchoolNamesAndMaps(browser, lang) {
  const root = ROUTES[lang].home.replace('index.html', '');
  const study = 'studi/pola-fotografie-di-scuola/index.html';
  const context = await browser.newContext({viewport:{width:375,height:812}, locale:lang});
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, root + study + '#nomi-due-classi');
    const names = page.locator('[data-caption-index]');
    const input = names.locator('input');
    await input.fill('Gherini');
    assert.deepEqual(await names.locator('.caption-match').allTextContents(), ['Silva Gherini','Silvia Gherini']);
    assert.equal(await names.locator('[data-caption-row]:visible').count(), 2);
    assert.equal(await names.locator('output').textContent(), '2');
    await assertNoHorizontalOverflow(page, 'School photograph names', 375);
    const next = {it:'en',en:'sl',sl:'it'}[lang];
    await page.locator(`.edition-switch a[hreflang="${next}"]`).click();
    await input.waitFor({state:'visible'});
    assert.equal(await input.inputValue(), 'Gherini');
    await input.fill('Nerina Milia');
    assert.deepEqual(await names.locator('.caption-match').allTextContents(), ['[Nerina Milia]','Nerina Milia']);
    await input.fill('zzzzzz');
    assert.ok(await names.locator('[data-empty]').isVisible());
    await names.locator('button').click();
    assert.ok(await input.evaluate(el => document.activeElement === el));
    assert.equal(await names.locator('[data-caption-row]:visible').count(), 9);
    await names.locator('a[href="#documento-pola-classe-quinta"]').click();
    assert.ok(await page.locator('#documento-pola-classe-quinta img').isVisible());
    await open(page, root + 'luoghi/torino/index.html');
    await page.locator('a[href$="torino-famiglie/index.html#scalo-3"]').first().click();
    await assertFragmentRoute(page, root + 'studi/torino-famiglie/index.html', '#scalo-3', 'Turin itinerary');
    assert.equal(await page.locator('.journey-marker').count(), 3);
    assert.equal(await page.locator('.study-comparison tbody th a').count(), 2);
    await assertNoHorizontalOverflow(page, 'Turin itinerary', 375);
    await page.setViewportSize({width:320, height:740});
    await open(page, root + 'luoghi/vienna/index.html');
    await page.locator('a[href$="wagna/index.html#luoghi-di-wagna"]').first().click();
    const camp = root + 'studi/wagna/index.html';
    await assertFragmentRoute(page, camp, '#luoghi-di-wagna', 'Map from Vienna');
    const mapLabels = page.locator('#luoghi-di-wagna .reference-point b');
    assert.equal(await mapLabels.count(), 6);
    await page.evaluate(() => document.fonts.ready);
    const clearLabels = await mapLabels.evaluateAll(labels => {
      const boxes = labels.map(label => label.getBoundingClientRect());
      return boxes.every((box, i) => boxes.slice(i + 1).every(other =>
        box.right <= other.left || other.right <= box.left ||
        box.bottom <= other.top || other.bottom <= box.top));
    });
    assert.ok(clearLabels, 'Place labels must stay separate on the Wagna map');
    await assertNoHorizontalOverflow(page, 'Wagna map', 320);
    await page.locator('#luoghi-di-wagna a[href="#riferimento-trieste"] b').click();
    await page.locator('#riferimento-trieste a[href="#il-treno-dei-furlani"]').click();
    await assertFragmentRoute(page, camp, '#il-treno-dei-furlani', 'From the map to the Furlani account');
    await page.setViewportSize({width:375, height:812});
    await open(page, root + 'luoghi/el-khatatba/index.html');
    await page.locator('a[href$="studi/el-shatt/index.html#campi-egitto"]').first().click();
    await assertFragmentRoute(page, root + 'studi/el-shatt/index.html', '#campi-egitto', 'Nile Delta map');
    assert.equal(await page.locator('.journey-marker').count(), 3);
    const sites = page.locator('#campi-egitto .reference-point');
    assert.equal(await sites.count(), 2);
    for (const image of await page.locator('.journey-map > img').all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(el => el.decode());
    }
    await sites.first().click();
    await assertFragmentRoute(page, root + 'studi/el-shatt/index.html', '#riferimento-el-khatatba', 'Camp IV location note');
    assert.match(await page.locator('#abbecedario-el-shatt dd[lang="hr"]').innerText(), /ŠATORIMA/);
    await assertNoHorizontalOverflow(page, 'Egypt maps', 375);
    await open(page, root + 'studi/scuola-bilingue-di-speter/index.html#le-voci-dei-nonni');
    const pages = page.locator('#le-voci-dei-nonni .document-pages a');
    assert.deepEqual(await pages.allTextContents(), ['375', '376', '377', '378']);
    assert.equal(await page.locator('a[download][href$="/gruden-traditiones-1997.pdf"]').count(), 1);
    await pages.nth(2).click();
    const recording = page.locator('#documento-gruden-377');
    await page.locator('details:has(#documento-gruden-377) .sheet-details a').click();
    const scan = recording.locator('.facsimile-sheet img');
    await scan.evaluate(element => element.decode());
    assert.ok(await scan.evaluate(element => element.clientWidth > 2 * element.parentElement.clientWidth),
      'The recording passage must be legible on a phone');
    await assertNoHorizontalOverflow(page, 'Gruden article', 375);
    await open(page, root + 'luoghi/merna/index.html');
    assert.equal((await page.locator('h1').innerText()).trim(), {it:'Merna', en:'Miren / Merna', sl:'Miren'}[lang]);
    await open(page, root + 'studi/merna-cimitero/index.html#spostamento-del-confine');
    assert.equal(await page.locator('#spostamento-del-confine .study-comparison tbody th a').count(), 4);
    await assertNoHorizontalOverflow(page, 'Cemetery boundary chronology', 375);
    await open(page, root + 'studi/trattati/index.html#carta-1d-1946');
    assert.equal(await page.locator('#carta-1d-1946 .study-comparison tbody th a').count(), 3);
    assert.ok(await page.locator('#carta-1d-1946 .comparison-label').first().isVisible());
    const mapSheet = page.locator('#carta-1d-1946 .facsimile-sheet img');
    await mapSheet.scrollIntoViewIfNeeded();
    await mapSheet.evaluate(image => image.decode());
    assert.match(await mapSheet.evaluate(image => image.currentSrc), /bnf-mobile-preview\.jpg$/);
    await page.locator('#carta-1d-1946 .facsimile-zoom').click();
    await mapSheet.evaluate(image => image.decode());
    assert.match(await mapSheet.evaluate(image => image.currentSrc), /bnf-reading\.jpg$/);
    await assertNoHorizontalOverflow(page, 'Diplomatic maps', 375);
    assert.deepEqual(network.external, []);
    return 'Two caption spellings and row context survive language change. Linked maps, the cemetery chronology, the Gruden article and treaty documents open on mobile.';
  } finally {
    await context.close();
  }
}

async function checkSharedDetail(browser, lang) {
  const route = ROUTES[lang].home.replace('index.html', 'studi/trattati/index.html');
  const context = await browser.newContext({viewport:{width:375,height:812}, locale:lang});
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {value:undefined}));
  const figure = page.locator('#documento-carta-1d-1946');
  const sheet = figure.locator('.facsimile-sheet');
  const rectangle = () => sheet.evaluate(panel => {
    const image = panel.querySelector('img');
    return {
      x:(panel.scrollLeft + panel.clientWidth / 2) / image.offsetWidth,
      y:(panel.scrollTop + panel.clientHeight / 2) / image.offsetHeight,
      width:panel.clientWidth / image.offsetWidth
    };
  });
  try {
    await open(page, route + '#carta-1d-1946');
    const views = page.locator('#carta-1d-1946 .sheet-details a');
    assert.equal(await views.count(), 4);
    await views.last().click();
    await figure.locator('[data-larger]').waitFor({state:'visible'});
    const harbour = await rectangle();
    assert.ok(Math.abs(harbour.x - .335) < .015 && Math.abs(harbour.y - .789) < .015);
    await figure.locator('[data-larger]').click();
    const enlarged = await rectangle();
    assert.ok(enlarged.width < harbour.width && Math.abs(enlarged.x - harbour.x) < .01);
    await sheet.focus();
    await page.keyboard.press('Escape');
    assert.ok(await figure.locator('.facsimile-zoom').evaluate(button => button === document.activeElement));
    assert.equal(new URL(page.url()).searchParams.has('area-carta-1d-1946'), false);
    const image = sheet.locator('img');
    const point = await image.evaluate(node => ({x:node.clientWidth * .55, y:node.clientHeight * .46}));
    await image.click({position:point});
    const tapped = await rectangle();
    assert.ok(Math.abs(tapped.x - .55) < .015 && Math.abs(tapped.y - .46) < .015);
    await figure.locator('[data-share-area]').click();
    const address = new URL(await figure.locator('.citation-feedback textarea').inputValue());
    assert.equal(address.href.split('?')[0], new URL(route.slice(1).replace(/index\.html$/, ''), PUBLISHED_BASE).href);
    assert.equal(address.hash, '#documento-carta-1d-1946');
    assert.match(address.searchParams.get('area-carta-1d-1946'), /^\d+,\d+,\d+,\d+$/);
    await page.setViewportSize({width:320,height:640});
    await open(page, route + address.search + address.hash);
    const next = {it:'en',en:'sl',sl:'it'}[lang];
    await page.locator(`.edition-switch a[hreflang="${next}"]`).click();
    await figure.locator('[data-share-area]').waitFor({state:'visible'});
    const reopened = await rectangle();
    assert.ok(Math.abs(reopened.x - tapped.x) < .015 && Math.abs(reopened.y - tapped.y) < .015);
    assert.ok(reopened.width >= tapped.width - .01);
    await assertNoHorizontalOverflow(page, 'Shared detail', 320);
    await open(page, route + '?area-carta-1d-1946=99999,0,0,0' + address.hash);
    assert.equal(await figure.locator('.facsimile-zoom').getAttribute('aria-expanded'), 'false');
    assert.deepEqual(network.external, []);
    return 'Map detail, tap, zoom, Escape, clipboard fallback, shared crop across languages and invalid URL';
  } finally {
    await context.close();
  }
}

async function checkStaticPlaceJourney(browser, lang) {
  const root = ROUTES[lang].home.replace('index.html', '');
  const names = {it:'Bergogna',en:'Breginj / Bergogna',sl:'Breginj'};
  const context = await browser.newContext({javaScriptEnabled:false, viewport:{width:375,height:812}, locale:lang, acceptDownloads:true});
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, root + 'video/i-mamuli-del-23/index.html');
    await page.locator('.masthead nav a[href$="luoghi/index.html"]').click();
    await assertRoute(page, root + 'luoghi/index.html', 'Place directory without JavaScript');
    const places = page.locator('.static-place-index .place-list > a');
    assert.ok(await places.count() >= 45);
    await places.filter({has:page.locator('strong', {hasText:names[lang]})}).click();
    await assertRoute(page, root + 'luoghi/breginj/index.html', 'Place detail without JavaScript');
    assert.equal((await page.locator('main h1').innerText()).trim(), names[lang]);
    assert.equal(await page.title(), names[lang] + ' · ' + SITE_NAMES[lang]);
    assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'), await page.title());
    await assertNoHorizontalOverflow(page, 'Place page', 375);
    await page.locator('.place-related-stories summary').click();
    const father = page.locator('a[href="persone/valentin-zdravko-mazora/index.html"]').first();
    const son = page.locator('a[href="persone/zdravko-mazora/index.html"]').first();
    assert.ok(await father.isVisible() && await son.isVisible());
    await son.click();
    await assertRoute(page, root + 'persone/zdravko-mazora/index.html', 'Distinct second generation');
    await checkRISDownloadsWithoutJavaScript(page, lang);
    await open(page, root + 'video/i-mamuli-del-23/index.html');
    await page.locator('footer a[data-credit-link]').click();
    await assertRoute(page, root + 'crediti-riproduzioni/index.html', 'Edition-specific credits without JavaScript');
    const creditsHeading = {it:'Crediti e riproduzioni',en:'Credits and reproductions',sl:'Zahvale in reprodukcije'};
    assert.deepEqual(await page.locator('main h1').allTextContents(), [creditsHeading[lang]]);
    assert.equal(await page.locator('main h2').count(), 4);
    await assertNoHorizontalOverflow(page, 'Image credits', 375);
    const nextLanguage = {it:'sl',sl:'en',en:'it'}[lang];
    await page.locator(`.edition-switch a[hreflang="${nextLanguage}"]`).click();
    assert.deepEqual(await page.locator('main h1').allTextContents(), [creditsHeading[nextLanguage]]);
    await page.locator(`.edition-switch a[hreflang="${lang}"]`).click();
    await page.locator('main a[href*="servola-donne-del-pane"]').click();
    await assertFragmentRoute(page, root + 'studi/servola-donne-del-pane/index.html', '#documento-la-scritta-sul-retro', 'Credits → Wulz print');
    const recto = page.locator('#documento-la-scritta-sul-retro img');
    const verso = page.locator('#documento-servola-wulz-verso img');
    assert.match(await recto.getAttribute('src'), /servola-wulz-recto\.webp$/);
    assert.match(await verso.getAttribute('src'), /servola-wulz-verso\.webp$/);
    assert.ok((await verso.getAttribute('alt')).length > 30);
    assert.deepEqual(network.external, []);
    return 'Film → place directory → Breginj → biography; four RIS downloads; credits → language switch → both sides of the Wulz print, without JavaScript';
  } finally {
    await context.close();
  }
}

async function checkLocalPlacePhotoViewer(browser, lang) {
  const root = ROUTES[lang].home.replace('index.html', '');
  const route = root + 'luoghi/isola/index.html';
  const labels = {
    it: { trigger: 'Apri immagine a dimensione naturale', close: 'Chiudi e torna alla lettura' },
    en: { trigger: 'Open image at its original size', close: 'Close and return to reading' },
    sl: { trigger: 'Odpri sliko v izvirni velikosti', close: 'Zapri in se vrni k branju' }
  }[lang];
  const context = await browser.newContext({ viewport:{width:375,height:812}, locale:lang, serviceWorkers:'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    const fullAssetRequests = [];
    page.on('request', request => {
      if (request.url().endsWith('/assets/isola-arrigoni-1927.webp')) fullAssetRequests.push(request.url());
    });
    await open(page, route);
    await mainReady(page);
    assert.equal(await page.locator('html').getAttribute('lang'), lang, `${lang} place page has the wrong language`);
    await assertNoHorizontalOverflow(page, 'Isola place page', 375);
    const photoTriggers = page.locator('main a[data-local-photo]');
    assert.equal(await photoTriggers.count(), 1, `${lang} Isola must have one archival photo trigger`);
    const photo = photoTriggers.first();
    assert.equal(await photo.getAttribute('aria-label'), labels.trigger, `${lang} photo trigger is not localized`);
    const directURL = new URL(await photo.evaluate(link => link.href));
    assert.equal(directURL.origin, new URL(baseURL).origin, `${lang} full photograph link is not local`);
    assert.equal(directURL.pathname, '/assets/isola-arrigoni-1927.webp', `${lang} full photograph link points to the wrong file`);
    assert.equal(fullAssetRequests.length, 0, `${lang} original photo loaded before activation`);

    await page.emulateMedia({reducedMotion:'reduce'});
    await photo.focus();
    const readingY = await page.evaluate(() => window.scrollY);
    await page.keyboard.press('Enter');
    const dialog = page.locator('#plate-viewer');
    await dialog.waitFor({state:'visible'});
    await page.waitForFunction(() => {
      const image = document.querySelector('#plate-stage img');
      return image?.complete && image.naturalWidth > 0;
    });
    assert.equal(await dialog.getAttribute('open'), '');
    assert.equal(await dialog.locator('.viewer-close').getAttribute('aria-label'), labels.close, `${lang} photo dialog close label is not localized`);
    assert.equal(await dialog.locator('.viewer-interior').evaluate(element => getComputedStyle(element).animationName), 'none', `${lang} viewer animates with reduced motion enabled`);
    assert.equal(await dialog.locator('.viewer-close').evaluate(button => button === document.activeElement), true, `${lang} photo dialog did not focus its close control`);
    assert.equal(fullAssetRequests.length, 1, `${lang} original photo was not loaded exactly on activation`);
    const dimensions = await dialog.locator('#plate-stage').evaluate(stage => {
      const image = stage.querySelector('img');
      return {
        naturalWidth: image.naturalWidth,
        renderedWidth: image.getBoundingClientRect().width,
        detailWidth: stage.style.getPropertyValue('--detail-width'),
        clientWidth: stage.clientWidth,
        scrollWidth: stage.scrollWidth
      };
    });
    assert.equal(dimensions.detailWidth, `${dimensions.naturalWidth}px`, `${lang} viewer does not use natural image width`);
    assert.ok(Math.abs(dimensions.renderedWidth - dimensions.naturalWidth) < 1, `${lang} viewer interpolates the original image width`);
    assert.ok(dimensions.scrollWidth > dimensions.clientWidth, `${lang} phone viewer cannot pan across the full-width image`);

    await page.keyboard.press('Tab');
    assert.equal(await dialog.locator('#plate-stage').evaluate(stage => stage === document.activeElement), true, `${lang} Tab did not reach the pannable image region`);
    const viewerCaption = dialog.locator('.viewer-caption');
    assert.ok(await viewerCaption.isVisible(), `${lang} photo dialog hides its caption and credit`);
    assert.ok((await viewerCaption.innerText()).trim().length > 40, `${lang} photo dialog caption or credit is missing`);
    const lastCaptionLink = viewerCaption.locator('a').last();
    assert.ok(await lastCaptionLink.count(), `${lang} photo dialog has no readable source or rights link`);
    await lastCaptionLink.focus();
    await page.keyboard.press('Tab');
    assert.equal(await dialog.locator('.viewer-close').evaluate(button => button === document.activeElement), true, `${lang} Tab escaped the modal instead of cycling to close`);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => {
      const dialog = document.querySelector('#plate-viewer');
      const photo = document.querySelector('main a[data-local-photo]');
      return !dialog.open && document.activeElement === photo;
    });
    assert.ok(Math.abs((await page.evaluate(() => window.scrollY)) - readingY) <= 1, `${lang} Escape did not restore the reading position`);
    assert.deepEqual(network.external, [], `${lang} photo viewer made a third-party request`);
  } finally {
    await context.close();
  }

  const plainContext = await browser.newContext({ javaScriptEnabled:false, viewport:{width:375,height:812}, locale:lang, serviceWorkers:'block' });
  const plainNetwork = makeNetworkPolicy(plainContext);
  try {
    const plain = await plainContext.newPage();
    instrument(plain);
    await open(plain, route);
    await mainReady(plain);
    const direct = plain.locator('main a[data-local-photo]').first();
    const target = new URL(await direct.evaluate(link => link.href));
    const responsePromise = plain.waitForResponse(response => response.url() === target.href, {timeout:10000});
    await direct.click();
    const response = await responsePromise;
    assert.equal(response.status(), 200, `${lang} direct image link failed without JavaScript`);
    assert.match(response.headers()['content-type'] || '', /^image\//, `${lang} direct link did not open the image file`);
    assert.equal(new URL(plain.url()).pathname, target.pathname, `${lang} no-JavaScript click did not navigate to the image file`);
    assert.deepEqual(plainNetwork.external, [], `${lang} no-JavaScript image link made a third-party request`);
  } finally {
    await plainContext.close();
  }
  return '375px keyboard activation, native-size panning, Tab trap, Escape focus return, lazy original load and no-JavaScript file link';
}

async function checkSourceSearch(browser, lang) {
  const route = ROUTES[lang].home.replace('index.html', 'ricerca/index.html');
  const labels = { it:'Dove compare questa fonte', en:'Where this source appears', sl:'Kje je naveden ta vir' };
  const context = await browser.newContext({ viewport:{ width:375, height:812 }, locale:lang, serviceWorkers:'block' });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, route + '?q=Gospodarstvo&type=source');
    const titles = page.getByRole('link', {name:'Gospodarstvo', exact:true});
    await titles.first().waitFor();
    assert.equal(await titles.count(), 4, 'The issue and three distinct page links remain individually searchable');
    const list = page.locator('#search-results .search-citations').first();
    const summary = list.locator('summary');
    assert.equal(await summary.innerText(), labels[lang] + ' (2)');
    await summary.click();
    const person = list.getByRole('link', {name:'Rudolf Leban',exact:true});
    const chapter = list.locator('a[href*="#fonte-gorizia-buenos-aires-"]');
    assert.equal(await person.count(), 1);
    assert.equal(await chapter.count(), 1);
    await assertNoHorizontalOverflow(page, 'Citations in search', 375);
    const expected = new URL(await chapter.getAttribute('href'), page.url());
    await chapter.click();
    await assertFragmentRoute(page, expected.pathname, expected.hash, 'Cited chapter');
    assert.equal(await page.locator(expected.hash).count(), 1);
    await open(page, route + '?q=garb%C3%ADna');
    const biography = page.locator('#search-results a[href*="antonia-e-maria-dalino/index.html#passo-2"]');
    const study = page.locator('#search-results a[href*="wagna/index.html#passo-la-fermata-di-darda-2"]');
    await biography.waitFor();
    await study.waitFor();
    assert.equal(await page.locator('#search-results mark').first().innerText(), 'Garbina');
    await assertNoHorizontalOverflow(page, 'Paragraph matches', 375);
    for (const link of [biography, study]) {
      const passage = new URL(await link.getAttribute('href'), page.url());
      await link.click();
      await assertFragmentRoute(page, passage.pathname, passage.hash, 'Matching paragraph');
      assert.match(await page.locator('p:target').innerText(), /Garbina/);
      await page.goBack();
    }
    await open(page, route + '?q=Zoppolato&type=document');
    await page.locator('#search-results a[href$="#fila-pola-classe-quinta-6"]').click();
    const row = page.locator('[data-caption-row]:target');
    await row.waitFor({state:'visible'});
    assert.match(await row.innerText(), /Ersilia Zoppolato/);
    assert.deepEqual(network.external, []);
    return 'Grouped citations, scanned pages and direct links to matching passages in biographies and studies';
  } finally {
    await context.close();
  }
}

async function checkTimelineSearch(browser, lang) {
  const route = ROUTES[lang].home.replace('index.html','cronologia/index.html');
  const label = {it:'Trova un evento',en:'Find an event',sl:'Poiščite dogodek'}[lang];
  const context = await browser.newContext({viewport:{width:375,height:812},locale:lang,serviceWorkers:'block'});
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  instrument(page);
  try {
    await open(page, route);
    const input = page.getByRole('searchbox',{name:label});
    await input.waitFor();
    const events = page.locator('#timeline-events > li');
    const total = await events.count();
    assert.ok(total >= 64);
    await input.fill('1916');
    assert.ok(await page.locator('#evento-fronte-isonzo').isVisible(), 'Year inside a range');
    await input.fill('1922');
    assert.ok(await page.locator('#evento-italianizzazione-fascista').isVisible(), 'Years written as decades');
    assert.equal(await page.locator('#evento-rapallo-roma').isVisible(),false,'Two treaty dates are distinct');
    await input.fill('1947 Pulj');
    await page.locator('#evento-partenze-pola').waitFor();
    assert.equal(await page.locator('#evento-pola-in-un-disco-disco-e-memoria-pubblica').isVisible(),false,'The record, titled 1947, is dated 1969');
    assert.equal(new URL(page.url()).searchParams.get('timeline'),'1947 Pulj');
    const shown = await page.locator('#timeline-events > li:visible').count();
    assert.ok(shown > 0 && shown < total);
    assert.equal(await page.locator('[data-chronology-total]').textContent(),String(shown));
    await page.emulateMedia({media:'print'});
    assert.equal(await page.locator('#timeline-events > li:visible').count(),total);
    assert.equal(await input.isVisible(),false);
    await page.emulateMedia({media:'screen'});
    await assertNoHorizontalOverflow(page,'timeline query',375);
    await page.locator('[data-chronology-view]').click();
    await input.waitFor();
    assert.equal(await input.inputValue(),'1947 Pulj');
    await page.locator('#evento-partenze-pola').waitFor();
    await page.locator('[data-chronology-view]').click();
    await input.waitFor();
    assert.equal(await input.inputValue(),'1947 Pulj');
    const next = {it:'en',en:'sl',sl:'it'}[lang];
    await page.locator(`.edition-switch a[hreflang="${next}"]`).click();
    const translated = page.locator('#timeline-query');
    await translated.waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'),next);
    assert.equal(await translated.inputValue(),'1947 Pulj');
    await page.locator('#evento-partenze-pola').waitFor();
    await translated.fill('zzzzzz');
    assert.ok(await page.locator('[data-chronology-empty]').isVisible());
    await page.locator('[data-chronology-clear]').click();
    assert.equal(await translated.evaluate(node => node === document.activeElement),true);
    assert.equal(await page.locator('#timeline-events > li:visible').count(),total);
    assert.equal(new URL(page.url()).searchParams.has('timeline'),false);
    assert.deepEqual(network.external,[]);
  } finally { await context.close(); }
  const offline = await browser.newContext({javaScriptEnabled:false,viewport:{width:375,height:812}});
  try {
    const plain = await offline.newPage();
    await open(plain, route + '#evento-fronte-isonzo');
    assert.ok(await plain.locator('#evento-fronte-isonzo').isVisible());
    assert.ok(await plain.locator('#timeline-events > li:visible').count() >= 64);
    assert.equal(await plain.locator('[data-chronology-filter]').isVisible(),false);
  } finally { await offline.close(); }
}

async function checkZlobec(browser, lang) {
  const root = lang === 'it' ? '/' : '/' + lang + '/';
  const context = await browser.newContext({
    locale: lang, viewport: {width:375, height:844}, reducedMotion:'reduce', hasTouch:true, serviceWorkers:'block'
  });
  const network = makeNetworkPolicy(context);
  const page = await context.newPage();
  page.setDefaultTimeout(7500);
  instrument(page);
  const audioRequests = [];
  page.on('request', req => { if (req.url().endsWith('.mp3')) audioRequests.push(req.url()); });
  async function measure(label) {
    for (const width of WIDTHS) {
      await page.setViewportSize({width,height:844});
      await page.evaluate(() => document.fonts.ready.then(() => true));
      await assertNoHorizontalOverflow(page, lang + ' ' + label, width);
      const failures = await page.locator('audio, [data-reviewed-excerpt] a, #gesture, #zoom, .langs a').evaluateAll(nodes => nodes.filter(el=>{
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.left < -1 || r.right > innerWidth+1 || (el.tagName==='AUDIO' && r.width<180));
      }).map(el=>el.outerHTML.slice(0,100)));
      assert.deepEqual(failures, [], label + ' has clipped controls at ' + width);
      if (process.env.ATLAS_PREVIEW_DIR && [320,375,1440].includes(width) && ['voice','context','name'].includes(label)) {
        const part = page.locator({voice:'[data-reviewed-excerpt="voice"]',context:'#voce .source',name:'[data-reviewed-excerpt="name"]'}[label]);
        await part.first().screenshot({path:path.join(process.env.ATLAS_PREVIEW_DIR, label+'-'+lang+'-'+width+'.png')});
      }
    }
    await page.setViewportSize({width:375, height:844});
  }
  try {
    await open(page, root+'persone/ciril-zlobec/index.html');
    const audio = page.locator('main [data-reviewed-excerpt="voice"] audio');
    await audio.waitFor();
    assert.equal(await audio.count(),1);
    const durationLabel = {it:'Sloveno', en:'Slovenian', sl:'Slovenščina'}[lang];
    assert.equal(await page.locator('[data-reviewed-excerpt="voice"] .micro').textContent(), 'Ciril Zlobec · '+durationLabel+' · 8 s');
    assert.ok((await audio.getAttribute('aria-label')).length>15);
    assert.equal(await audio.getAttribute('preload'), 'none');
    assert.equal(await audio.evaluate(a=>a.paused && a.controls && !a.autoplay), true);
    assert.match(await page.locator('#zlobec-transcript').textContent(),/učitelju/);
    if (lang!=='sl') {
      const summary=page.locator('#zlobec-transcript summary');
      await summary.focus();
      await page.keyboard.press('Enter');
      await page.locator('#zlobec-transcript details[open] [lang="sl"]').waitFor();
    }
    await measure('voice');
    assert.deepEqual(audioRequests,[], 'Preloading the biography excerpt is not allowed');
    await audio.focus();
    await page.keyboard.press('Space');
    await page.waitForFunction(()=>document.querySelector('main audio')?.currentTime>0.15, null, {timeout:5000});
    const result = await audio.evaluate(async a=>{
      const response = await fetch(a.currentSrc);
      const data = await response.arrayBuffer();
      const size = data.byteLength; // decodeAudioData transfers and detaches the input buffer.
      const decoded = await new OfflineAudioContext(1,44100,44100).decodeAudioData(data);
      const samples = decoded.getChannelData(0);
      const rms = Math.sqrt(samples.reduce((n,x)=>n+x*x,0)/samples.length);
      return {duration:a.duration, decoded:decoded.duration, size, rms, type:response.headers.get('content-type')};
    });
    assert.ok(Math.abs(result.duration-7.85)<0.12 && Math.abs(result.decoded-7.85)<0.12 && result.rms>0.005, JSON.stringify(result));
    assert.equal(result.size,95248);
    assert.equal(result.type,'audio/mpeg');
    await audio.evaluate(a=>{a.currentTime=7.51;});
    await page.waitForFunction(()=>document.querySelector('main audio').ended);
    await open(page,root+'index.html#vite/ciril-zlobec');
    await audio.waitFor();
    assert.equal(await audio.count(),1);
    assert.equal(await audio.evaluate(a=>new URL(a.src).pathname),'/assets/ciril-zlobec-02.mp3');
    await page.locator('[data-reviewed-excerpt="voice"] a[href$="#voce"]').tap();
    await page.locator('#gesture').waitFor();
    assert.equal(new URL(page.url()).pathname,root+'letture/voce-e-giornale.html');
    assert.equal(await page.locator('html').getAttribute('lang'),lang);
    await measure('context');
    await page.locator('#gesture').tap();
    await page.waitForFunction(()=>{const a=document.querySelector('#sound');return !a.paused && a.currentTime>24 && a.currentTime<28;});
    await page.locator('#sound').evaluate(a=>{a.currentTime=32.8;});
    await page.waitForFunction(()=>{const a=document.querySelector('#sound');return a.paused && a.currentTime>=33 && a.currentTime<34;});
    await page.locator('#whole').tap();
    await page.waitForFunction(()=>{const a=document.querySelector('#sound');return !a.paused && a.currentTime>0 && a.currentTime<3;});
    await page.locator('#whole').tap();
    assert.ok(await page.locator('#sound').evaluate(a=>a.paused && !a.error));
    await page.locator('#zoom').tap();
    await page.locator('#sheet.big').waitFor();
    await page.waitForFunction(()=>document.querySelector('#birth').naturalWidth>0);
    await page.locator('#zoom').tap();
    await open(page,root+'index.html#vite/anita-glavicich');
    const note = page.locator('main [data-reviewed-excerpt="name"]');
    await note.waitFor();
    const name=await note.textContent();
    assert.ok(name.includes('Amalia') && name.includes('Amelia'));
    await measure('name');
    await note.locator('a').tap();
    await page.locator('#giornale').waitFor();
    await open(page,root+'letture/index.html');
    await page.locator('.reading-cards [href*="studi/lanischie"]').waitFor();
    await measure('readings');
    await page.locator('.reading-cards [href*="studi/lanischie"]').tap();
    await page.locator('main #ana-sverko').waitFor();
    assert.equal(await page.locator('main dd[lang="hr"]').count(),2);
    await measure('sisters');
    await open(page,root+'studi/due-ritorni/index.html');
    await page.locator('main #elenco-casa-rossa').waitFor();
    await measure('returns');
    await open(page,root+'studi/index.html');
    await page.locator('main [href$="quattro-tempi-esodo.pdf"]').waitFor();
    await measure('resources');
    assert.deepEqual(network.external, []);
    return 'native play, decode, seek and end, context playback, 7 views at 5 widths. '+JSON.stringify(result);
  } finally { await context.close(); }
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
      await check('Zlobec audio, source comparison and new studies '+lang.toUpperCase(),()=>checkZlobec(browser,lang));
    }
    await check('Review on mobile, local drafts, changed originals and text export', () => checkReview(browser));
    for (const lang of LANGS) {
      await check(`Home → children study → Pola reading ${lang.toUpperCase()} with JavaScript`, () => checkJourney(browser, lang, true));
      await check(`Home → children study → Pola reading ${lang.toUpperCase()} without JavaScript`, () => checkJourney(browser, lang, false));
      await check(`Responsive routes ${lang.toUpperCase()}`, () => checkResponsive(browser, lang));
      await check(`Newspaper details and Pamich interview ${lang.toUpperCase()}`, () => checkNewSources(browser, lang));
      await check(`Story map name search ${lang.toUpperCase()} · responsive, aliases, clear and Franja`, () => checkStoryPlaceSearch(browser, lang));
      await check(`Timeline search ${lang.toUpperCase()} · dates, place aliases, sharing and print`, () => checkTimelineSearch(browser, lang));
      await check(`Source search ${lang.toUpperCase()} · grouped citations and distinct scans`, () => checkSourceSearch(browser, lang));
      await check(`Static places and RIS export ${lang.toUpperCase()} · mobile without JavaScript`, () => checkStaticPlaceJourney(browser, lang));
      await check(`Guide navigation ${lang.toUpperCase()}`, () => checkGuideNavigation(browser, lang));
      await check(`Paragraph notes ${lang.toUpperCase()}`, () => checkSourceNotes(browser, lang));
      await check(`School photograph index and linked maps ${lang.toUpperCase()}`, () => checkSchoolNamesAndMaps(browser, lang));
      await check(`Share a document detail ${lang.toUpperCase()}`, () => checkSharedDetail(browser, lang));
      await check(`Static place photo viewer ${lang.toUpperCase()} · 375px keyboard, natural size and no-JavaScript link`, () => checkLocalPlacePhotoViewer(browser, lang));
      await check(`Newspaper chapter ${lang.toUpperCase()} · index, language and responsive layout`, () => checkNewspapersChapter(browser, lang));
      await check(`Cerkno → Franja → hospital ${lang.toUpperCase()} · player and responsive layout`, () => checkFranjaJourney(browser, lang));
      await check(`Claudio Bronzin ${lang.toUpperCase()} · 14:21 player, archive PDF and stale links`, () => checkBronzinMedia(browser, lang));
      await check(`Giulio Marongiu ${lang.toUpperCase()} · independent TV2000 and Quirinale players`, () => checkMarongiuPlayers(browser, lang));
      await check(`Anna Maria Crasti ${lang.toUpperCase()}`, () => checkCrasti(browser, lang));
      await check(`Giulio Marongiu person page ${lang.toUpperCase()} · TV2000 at 04:19 and no-JavaScript fallback`, () => checkMarongiuPersonPlayer(browser, lang));
      await check(`Citable film passages ${lang.toUpperCase()} · canonical anchors, opt-in playback and no-JavaScript fallback`, () => checkCitablePassages(browser, lang));
      await check(`Teacher diplomas ${lang.toUpperCase()} · Chamber scans and local PDF`, () => checkSchoolFacsimiles(browser, lang));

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
        await check(`Dionis and Mattioli sharing images ${lang.toUpperCase()}`, async () => {
          const prefix = lang === 'it' ? '/' : '/' + lang + '/';
          for (const slug of ['erminia-dionis', 'fulvia-mattioli']) {
            await open(page, prefix + 'persone/' + slug + '/index.html');
            const image = await page.locator('meta[property="og:image"]').getAttribute('content');
            const alt = await page.locator('meta[property="og:image:alt"]').getAttribute('content');
            assert.ok(alt && !/Spalato|Split\b/i.test(alt));
            if (slug === 'fulvia-mattioli') {
              assert.equal(image, PUBLISHED_BASE + 'assets/fulvia-mattioli-1964.jpg');
              continue;
            }
            assert.equal(image, PUBLISHED_BASE + 'assets/biografie/erminia-dionis-' + lang + '.jpg');
            assert.ok(alt.includes('Erminia Dionis Bernobi') && alt.includes(lang === 'sl' ? 'Labinci' : 'Santa Domenica di Visinada'));
            const size = await page.evaluate(async url => {
              const preview = new Image();
              preview.src = url;
              await preview.decode();
              return [preview.naturalWidth, preview.naturalHeight];
            }, baseURL + '/' + image.slice(PUBLISHED_BASE.length));
            assert.deepEqual(size, [1200, 630]);
          }
        });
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
        await check(`Place list, biography search and source date ${lang.toUpperCase()}`, async () => {
          const copy = VENIER_METADATA[lang];
          await open(page, ROUTES[lang].home);
          await mainReady(page, true);
          await page.locator('#story-place-link-grado').getByText(copy.place, { exact: true }).waitFor();
          await page.locator('#people-find').fill('Veniero Venier');
          const hit = page.locator('#people-list a[href="#vite/veniero-venier"]');
          await hit.getByText(copy.cohort).waitFor();
          await hit.click();
          const bibliography = page.locator('.person-bibliography');
          await bibliography.locator('summary').click();
          await bibliography.locator('dd').filter({ hasText: copy.date }).first().waitFor();
          await open(page, ROUTES[lang].home.replace('index.html', 'persone/veniero-venier/index.html'));
          await page.locator('.person-head').getByText(copy.cohort).waitFor();
          await page.locator('.person-section > ul.static-references').getByText(copy.date).first().waitFor();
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
