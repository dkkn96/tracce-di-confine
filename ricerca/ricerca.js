"use strict";

(() => {
  const scriptURL = document.currentScript.src;
  const lang = document.documentElement.lang;
  const input = document.getElementById("site-query");
  const results = document.getElementById("search-results");
  const status = document.getElementById("search-status");
  const form = input.form;
  const labels = Object.fromEntries([...document.getElementById("search-labels").content.querySelectorAll("[data-key]")]
    .map(node => [node.dataset.key, node.textContent]));
  const extraKindLabels = { dossier: { it:"Dossier", en:"Dossiers", sl:"Dosjeji" } };
  const edition = new URL("../", location.href);
  const ignored = new Set("di del della dei delle gli il la le lo e a da in the of and at a an on v na iz za o ter".split(" "));
  const fold = text => String(text).normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  let index;
  let revision = 0;

  function element(tag, value) {
    const node = document.createElement(tag);
    node.textContent = value;
    return node;
  }

  function score(entry, phrase, words) {
    const title = entry.name;
    const vocabulary = entry.vocabulary;
    if (!words.every(word => entry.full.includes(word))) return 0;
    let points = words.reduce((sum, word) => sum + (title.includes(word) ? 18 : vocabulary.includes(word) ? 7 : 1), 0);
    if (title === phrase) points += 115;
    else if (title.startsWith(phrase)) points += 55;
    else if (title.includes(phrase)) points += 30;
    if (entry.aliases.includes(phrase)) points += entry.hit.kind === "place" ? 65 : 28;
    if (entry.hit.kind === "study" && entry.hit.href.includes("#") && title.includes(words.at(-1))) points += 7;
    return points;
  }

  async function getIndex() {
    if (!index) {
      index = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = new URL("indice-" + lang + ".js", scriptURL).href;
        script.async = true;
        script.onload = () => {
          const data = window.TRACCE_SEARCH_INDEX;
          delete window.TRACCE_SEARCH_INDEX;
          script.remove();
          if (!data || data.lang !== lang || !Array.isArray(data.hits)) {
            reject(new Error("Invalid search index"));
            return;
          }
          resolve(data.hits);
        };
        script.onerror = () => {
          script.remove();
          delete window.TRACCE_SEARCH_INDEX;
          reject(new Error("Search index unavailable"));
        };
        document.head.append(script);
      }).then(hits => hits.map(hit => {
          const name = fold(hit.title);
          const aliases = hit.terms.map(fold);
          const vocabulary = aliases.join(" ");
          return {hit, name, aliases, vocabulary, full: [name,vocabulary,fold(hit.detail)].join(" ")};
        })).catch(error => { index = undefined; throw error; });
    }
    return index;
  }

  function resultRow(hit) {
    const row = document.createElement("li");
    const link = element("a", hit.title);
    link.href = new URL(hit.href, edition);
    row.append(link, element("p", hit.detail));
    return row;
  }

  function showGroup(kind, hits) {
    const section = document.createElement("section");
    const heading = element("h2", labels[kind] || extraKindLabels[kind]?.[lang] || kind);
    heading.append(" ", element("small", hits.length));
    const list = document.createElement("ul");
    list.append(...hits.slice(0, 5).map(resultRow));
    section.append(heading, list);
    if (hits.length > 5) {
      const rest = document.createElement("details");
      const summary = element("summary", labels.more + " (" + (hits.length-5) + ")");
      const extra = document.createElement("ul");
      rest.addEventListener("toggle", () => {
        if (rest.open && !extra.childElementCount) extra.append(...hits.slice(5).map(resultRow));
      });
      rest.append(summary, extra);
      section.append(rest);
    }
    return section;
  }

  async function show(raw) {
    const id = ++revision;
    const phrase = fold(raw);
    results.replaceChildren();
    status.textContent = "";
    if (!phrase) return;
    let words = phrase.split(" ").filter(word => !ignored.has(word));
    if (!words.length) words = [phrase];
    status.textContent = labels.loading;
    try {
      const entries = await getIndex();
      if (id !== revision) return;
      const matches = entries.map(entry => ({hit:entry.hit, score:score(entry, phrase, words)}))
        .filter(match => match.score).sort((a,b) => b.score-a.score || a.hit.title.localeCompare(b.hit.title, lang));
      status.textContent = matches.length ? labels.matches + " · " + matches.length : labels.empty;
      const groups = new Map();
      for (const {hit} of matches) {
        if (!groups.has(hit.kind)) groups.set(hit.kind, []);
        groups.get(hit.kind).push(hit);
      }
      for (const [kind,hits] of groups) results.append(showGroup(kind,hits));
    } catch {
      if (id !== revision) return;
      status.textContent = labels.failed;
      const retry = element("button", labels.retry);
      retry.type = "button";
      retry.className = "text-action";
      retry.onclick = () => show(input.value);
      results.append(retry);
    }
  }

  function readURL() {
    input.value = (new URLSearchParams(location.search).get("q") || "").slice(0,160);
    show(input.value);
    syncEditionLinks(location.search);
  }
  function syncEditionLinks(search) {
    document.querySelectorAll(".edition-switch a").forEach(link => {
      link.href = link.dataset.page + search;
    });
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const url = new URL(location.href);
    const q = input.value.trim().slice(0,160);
    if (q) url.searchParams.set("q", q); else url.searchParams.delete("q");
    if (location.protocol === "file:") {
      syncEditionLinks(url.search);
      form.submit();
      return;
    }
    if (url.href !== location.href) history.pushState(null, "", url);
    // Keep the search when the reader switches edition after editing the query.
    syncEditionLinks(url.search);
    readURL();
  });
  window.addEventListener("popstate", () => {
    document.querySelectorAll(".edition-switch a").forEach(link => { link.href = link.dataset.page + location.search; });
    readURL();
  });
  readURL();
})();
