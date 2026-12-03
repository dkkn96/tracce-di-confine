// Render the chronology as a regular document for print and script-free readers.
export function chronologyDocument({events, periods, yearKey, filter, sources, masthead, siteUrl, escapeHtml}) {
  const title = "Cronologia del confine orientale";
  const introduction = "Eventi politici, passaggi di amministrazione e vicende locali. Per ogni data sono indicati un riferimento e il periodo in cui approfondirla.";
  const canonical = new URL("cronologia/",siteUrl).href;
  const header = masthead.replace(/<!-- lang:switch -->[\s\S]*?<!-- \/lang:switch -->/g,"")
    .replace(/(href|src)="(?!https?:)([^"]+)"/g,(_,attribute,value) =>
      `${attribute}="../${value.startsWith("#") ? "index.html" : ""}${value}"`);
  const jumps = periods.map(({first,label}) => `<a href="#evento-${escapeHtml(first)}">${label}</a>`).join("");
  const rows = events.map(row => {
    const [date,heading,description,era,sourceKey,related,id] = row;
    const source = sources[sourceKey];
    if (!source?.url || !source.title || !id) throw new Error("Missing chronology reference for " + heading);
    let further = "";
    if (related) {
      const file = related.href.startsWith("#") ? "index.html" + related.href : related.href;
      further = `<a href="../${escapeHtml(file)}">${escapeHtml(related.title)}</a>`;
    }
    const key = "evento-" + escapeHtml(id);
    return `<li data-event-years="${escapeHtml(yearKey(row))}"><a class="time-tag" href="#${key}">${escapeHtml(date)}</a>
      <div><h2 id="${key}" tabindex="-1">${escapeHtml(heading)}</h2><p>${escapeHtml(description)}</p>
      <div class="time-links"><a class="chronology-source" href="${escapeHtml(source.url)}"><span>Fonte</span> · <cite translate="no">${escapeHtml(source.title)}</cite></a>
      <a href="../index.html#atlante/${escapeHtml(era)}">Nel contesto</a>${further}</div></div></li>`;
  }).join("\n");
  return `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Tracce di confine</title><link rel="home" href="${siteUrl}"><link rel="canonical" href="${canonical}">
<meta property="og:image" content="${new URL("assets/atlante-1800.jpg",siteUrl).href}"><meta property="og:image:alt" content="La Riva di Spalato in un fotocromo di fine Ottocento. Photoglob Zürich, Library of Congress.">
<meta name="description" content="${introduction}"><meta property="og:type" content="article"><meta property="og:site_name" content="Tracce di confine"><meta property="og:locale" content="it_IT"><meta property="og:title" content="${title}"><meta property="og:description" content="${introduction}"><meta property="og:url" content="${canonical}">
<link rel="icon" href="../assets/segno.svg" type="image/svg+xml"><link rel="stylesheet" href="../stile.css">
</head><body><a class="skip" href="#contenuto">Salta al contenuto</a>${header}
<main id="contenuto" class="wrap inner-page" tabindex="-1"><article class="chronicle printable-timeline">
<header class="essay-head"><p class="micro overline">Dal 1800 a oggi</p><h1>${title}</h1><p class="lead">${introduction}</p></header>
<div class="chronology-tools"><button type="button" class="button outline" data-print-pack hidden>Stampa la cronologia</button>
<a class="text-action" data-chronology-view href="../index.html#cronologia">Apri la cronologia nell’atlante</a></div>
${filter}<nav class="chronicle-jumps" aria-label="Vai a un intervallo di anni">${jumps}</nav><ol class="timeline" id="timeline-events">${rows}</ol></article></main>
<footer class="page-foot"><div class="wrap foot-inner"><a class="foot-brand" href="../index.html">Tracce di confine</a><span>Atlante storico e documentario</span><a class="foot-credits-link" href="../crediti-riproduzioni/index.html" data-credit-link="yes">Crediti e riproduzioni</a></div></footer>
</body></html>\n`;
}
