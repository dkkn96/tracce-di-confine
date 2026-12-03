function unique(items) {
  return [...new Set(items || [])];
}

function safePath(id) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error("Unexpected parallel reading route " + id);
  return id;
}

function sourceMarkup(ids, sources, escapeHtml) {
  const entries = unique(ids).map(id => {
    const source = sources[id];
    if (!source) throw new Error("Missing parallel reading reference " + id);
    const title = `<a${source.localizedTitle ? "" : ' translate="no"'} href="${escapeHtml(source.url)}">${escapeHtml(source.title)}</a>`;
    const author = source.by ? ` · <span ${source.localizedBy ? "data-original-names" : 'translate="no"'}>${escapeHtml(source.by)}</span>` : "";
    const date = source.date ? ` · <span>${escapeHtml(source.date)}</span>` : "";
    const origin = source.origin ? `<span class="reference-origin">${escapeHtml(source.origin)}</span>` : "";
    const otherLinks = unique([
      source.view && source.view.url !== source.url ? [source.view.url, source.view.label] : null,
      source.alternate && source.alternate.url !== source.url ? [source.alternate.url, source.alternate.label] : null,
    ].filter(Boolean).map(([url, label]) => `<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>`));
    const extras = otherLinks.length ? `<span class="reference-alternates"> · ${otherLinks.join(" · ")}</span>` : "";
    return `<li>${title}${author}${date}${origin}${extras}</li>`;
  }).join("\n");
  if (!entries) return "";
  return `<details class="static-paragraph-refs"><summary><span>Fonti del paragrafo</span> (${unique(ids).length})</summary><ul class="static-references">${entries}</ul></details>`;
}

function absoluteImage(src, rootAddress) {
  if (!src) return "";
  try { return new URL(src, rootAddress).href; }
  catch { throw new Error("Invalid reading sharing image " + src); }
}

function socialMetadata({type, title, description, image, imageAlt, canonical, escapeHtml}) {
  const fields = [
    ["property", "og:type", type],
    ["property", "og:site_name", "Tracce di confine"],
    ["property", "og:locale", "it_IT"],
    ["property", "og:url", canonical],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:image", image],
    ["property", "og:image:alt", imageAlt],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
    ["name", "twitter:image", image],
    ["name", "twitter:image:alt", imageAlt],
  ];
  return fields.map(([kind, name, value]) => `  <meta ${kind}="${name}" content="${escapeHtml(value)}">`).join("\n");
}

function cleanStaticShell(html, {baseHref, canonical, skipHref, title, description, image, imageAlt, main, includeReaderScript, escapeHtml}) {
  const metadata = socialMetadata({
    type: main.includes("class=\"parallel-reading-index\"") ? "website" : "article",
    title, description, image, imageAlt, canonical, escapeHtml,
  });
  let page = html
    .replace(/<link rel="canonical" href="[^"]*">/g, "")
    .replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">/g, "")
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n  <base href="${escapeHtml(baseHref)}">\n  <link rel="canonical" href="${escapeHtml(canonical)}">`)
    .replace(/^\s*<meta property="og:[^>]*>[ \t]*\n?/gm, "")
    .replace(/^\s*<meta name="twitter:[^>]*>[ \t]*\n?/gm, "")
    .replace('  <meta name="viewport"', `${metadata}\n  <meta name="viewport"`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<script defer src="[^"]+"><\/script>/g, "")
    .replace(/<script\b[^>]*\bdata-tools\b[^>]*><\/script>/g, "")
    .replace(/<dialog\b[\s\S]*?<\/dialog>/g, "")
    .replace(/<template id="home-template">[\s\S]*?<\/template>/g, "")
    .replace(/\s*<noscript>[\s\S]*?<\/noscript>/g, "")
    .replace(/<main id="contenuto" tabindex="-1"><\/main>/, `<main id="contenuto" tabindex="-1">${main}</main>`)
    .replace('<a class="skip" href="#contenuto">', `<a class="skip" href="${escapeHtml(skipHref)}">`)
    .replace('<a class="brand" href="#inizio"', '<a class="brand" href="index.html"')
    .replace('<a href="#inizio" class="foot-brand"', '<a href="index.html" class="foot-brand"')
    .replace('<a href="#vite">Storie</a>', '<a href="index.html#vite">Storie</a>')
    .replace('<a href="#atlante">Periodi</a>', '<a href="index.html#atlante">Periodi</a>')
    .replace('<a href="#luoghi">Luoghi</a>', '<a href="index.html#luoghi">Luoghi</a>')
    .replace('<a href="#carta">Carta</a>', '<a href="index.html#carta">Carta</a>')
    .replace('<a href="#percorsi">Dossier</a>', '<a href="index.html#percorsi">Dossier</a>')
    .replace('<a href="#fonti">Fonti</a>', '<a href="index.html#fonti">Fonti</a>')
    .replace('<button type="button" data-reference="credits">Crediti e riproduzioni</button>', '');

  if (includeReaderScript) {
    page = page.replace("</head>", '  <script defer src="lettori-dossier.js"></script>\n</head>');
  }
  return page.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n");
}

function personLink(personId, people, escapeHtml) {
  const person = people[personId];
  if (!person) throw new Error("Missing parallel reading person " + personId);
  return `<a href="persone/${escapeHtml(personId)}/index.html">${escapeHtml(person.name)}</a>`;
}

function protagonists(peopleIds, people, escapeHtml) {
  return `<section class="reading-protagonists"><h2>Persone</h2><ul class="entry-links">${peopleIds.map(id => `<li>${personLink(id, people, escapeHtml)}</li>`).join("")}</ul></section>`;
}

function documentPanels(item, people, sources, escapeHtml) {
  return item.documents.map(doc => {
    if (!people[doc.person]) throw new Error("Missing parallel reading person " + doc.person);
    return `<section class="reading-voice"><p class="micro overline">${escapeHtml(doc.date)}</p>
      <h2>${escapeHtml(doc.title)}</h2><p class="reading-name">${personLink(doc.person, people, escapeHtml)}</p>
      <p>${escapeHtml(doc.text)}</p>${sourceMarkup(doc.refs, sources, escapeHtml)}</section>`;
  }).join("\n");
}

function timeline(item, sources, escapeHtml) {
  const rows = item.sequence.map(([date, event, refs]) => `<li><strong>${escapeHtml(date)}</strong><div><p>${escapeHtml(event)}</p>${sourceMarkup(refs, sources, escapeHtml)}</div></li>`).join("\n");
  return `<section class="reading-time"><h2>Le date</h2><ol>${rows}</ol></section>`;
}

function closingSection(item, people, sources, escapeHtml) {
  const main = `<section class="reading-interpretation"><h2>${escapeHtml(item.closingTitle)}</h2><p>${escapeHtml(item.closing)}</p>${sourceMarkup(item.closingRefs, sources, escapeHtml)}</section>`;
  if (!item.further) return main;
  const links = item.further.people.map(id => `<li>${personLink(id, people, escapeHtml)}</li>`).join("");
  return `${main}<section class="reading-interpretation"><h2>${escapeHtml(item.further.title)}</h2><p>${escapeHtml(item.further.text)}</p>${sourceMarkup(item.further.refs, sources, escapeHtml)}<ul class="entry-links">${links}</ul></section>`;
}

function allSources(item) {
  return unique([
    ...item.documents.flatMap(doc => doc.refs || []),
    ...item.sequence.flatMap(step => step[2] || []),
    ...(item.closingRefs || []),
    ...(item.further?.refs || []),
  ]);
}

function readingArticle({template, id, item, people, sources, eras, plates, rootAddress, escapeHtml, relatedFilmList, atlasVideosByRoute, readingSourceShelf}) {
  const canonical = new URL(`letture/${id}/`, rootAddress).href;
  const title = `${item.title} · Tracce di confine`;
  const firstPerson = people[item.people[0]];
  if (!firstPerson) throw new Error("Missing parallel reading person " + item.people[0]);
  const share = item.shareImage || firstPerson.shareImage || (firstPerson.plateId && plates[firstPerson.plateId]) || null;
  const image = absoluteImage(share?.src || "assets/atlante-1800.jpg", rootAddress);
  const imageAlt = share?.alt || share?.caption || "La Riva di Spalato in un fotocromo di fine Ottocento. Photoglob Zürich, Library of Congress.";
  const sourceIds = allSources(item);
  for (const sourceId of sourceIds) if (!sources[sourceId]) throw new Error("Missing parallel reading reference " + sourceId);
  const voices = documentPanels(item, people, sources, escapeHtml);
  const shelf = typeof readingSourceShelf === "function" ? readingSourceShelf(item, escapeHtml, src => src) : "";
  if (item.sourceShelf && typeof readingSourceShelf !== "function") throw new Error("Missing readingSourceShelf renderer for " + id);
  const relatedFilms = relatedFilmList(atlasVideosByRoute[`index.html#letture/${id}`], escapeHtml);
  const eraLink = eras[item.era]
    ? `<a class="text-action" href="cronologia/index.html"><span>Cronologia degli eventi</span> · <span>${escapeHtml(eras[item.era].title)}</span></a>` : "";
  const content = `<article class="wrap inner-page parallel-reading"><nav class="crumbs" aria-label="Posizione"><a href="index.html">Atlante</a><span aria-hidden="true">/</span><a href="letture/index.html">Letture incrociate</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(item.title)}</span></nav>
    <header class="person-head"><p class="micro overline"><span>${escapeHtml(item.period)}</span> · <span>${escapeHtml(item.places)}</span></p>
      <h1>${escapeHtml(item.title)}</h1><p class="lead">${escapeHtml(item.teaser)}</p>${protagonists(item.people, people, escapeHtml)}
    </header>
    <div class="reading-voices">${voices}</div>
    ${shelf}
    <div class="reading-bottom"><div>${closingSection(item, people, sources, escapeHtml)}
      ${relatedFilms}${eraLink}
      <p class="citation-permalink"><span>Collegamento permanente</span>: <a data-citation-permalink translate="no" href="${escapeHtml(canonical)}">${escapeHtml(canonical)}</a></p>
    </div>${timeline(item, sources, escapeHtml)}</div>
    <a class="text-action" href="letture/index.html"><span aria-hidden="true">←</span> <span>Tutte le letture incrociate</span></a></article>`;
  return cleanStaticShell(template, {
    baseHref: "../../index.html", canonical, skipHref: `letture/${id}/index.html#contenuto`, title, description: item.teaser, image, imageAlt, main: content,
    includeReaderScript: Boolean(item.sourceShelf), escapeHtml,
  });
}

function readingIndex({template, readings, people, rootAddress, escapeHtml}) {
  const canonical = new URL("letture/", rootAddress).href;
  const title = "Letture incrociate · Tracce di confine";
  const description = "A Vergarolla un ragazzo vide l’esplosione dal pontile. In città un chirurgo ne conobbe le conseguenze all’arrivo dei feriti. Ogni lettura affianca due persone e permette di confrontare ciò che ciascuna poté vedere, sapere e ricordare.";
  const image = absoluteImage("assets/atlante-1800.jpg", rootAddress);
  const imageAlt = "La Riva di Spalato in un fotocromo di fine Ottocento. Photoglob Zürich, Library of Congress.";
  const cards = Object.entries(readings).map(([rawId, item]) => {
    const id = safePath(rawId);
    if (!Array.isArray(item.people) || item.people.some(personId => !people[personId])) throw new Error("Missing people for parallel reading " + id);
    return `<li><a href="letture/${escapeHtml(id)}/index.html"><small>${escapeHtml(item.places)}</small><strong>${escapeHtml(item.title)}</strong><span>${item.people.map(personId => escapeHtml(people[personId].name)).join(" · ")}</span><p>${escapeHtml(item.teaser)}</p></a></li>`;
  }).join("\n");
  const content = `<div class="wrap inner-page readings-index parallel-reading-index"><nav class="crumbs" aria-label="Posizione"><a href="index.html">Atlante</a><span aria-hidden="true">/</span><span aria-current="page">Letture incrociate</span></nav><header class="person-head"><h1>Letture incrociate</h1><p class="lead">${escapeHtml(description)}</p></header><ul class="reading-cards">${cards}</ul></div>`;
  return cleanStaticShell(template, {
    baseHref: "../index.html", canonical, skipHref: "letture/index.html#contenuto", title, description, image, imageAlt, main: content,
    includeReaderScript: false, escapeHtml,
  });
}

export function staticReadingPages(options) {
  const output = [{path: "letture/index.html", html: readingIndex(options)}];
  for (const [rawId, item] of Object.entries(options.readings)) {
    const id = safePath(rawId);
    output.push({
      path: `letture/${id}/index.html`,
      html: readingArticle({...options, id, item}),
    });
  }
  return output;
}
