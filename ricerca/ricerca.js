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
  const extraKindLabels = {
    dossier: { it:"Dossier", en:"Dossiers", sl:"Dosjeji" },
    event: { it:"Date in cronologia", en:"Timeline events", sl:"Dogodki v kronologiji" }
  };
  const filterCopy = {
    it: { label:"Tipo di risultato", all:"Tutti i risultati", empty:"Nessun risultato di questo tipo. Puoi scegliere un altro tipo.", citations:"Dove compare questa fonte" },
    en: { label:"Result type", all:"All results", empty:"No matches of this type. You can choose another type.", citations:"Where this source appears" },
    sl: { label:"Vrsta zadetka", all:"Vsi zadetki", empty:"Med zadetki ni izbrane vrste. Izberete lahko drugo vrsto.", citations:"Kje je naveden ta vir" }
  }[lang];
  const kinds = ["person","place","study","dossier","document","video","event","period","route","source"];
  const filterBox = document.createElement("div");
  filterBox.className = "search-type";
  filterBox.hidden = true;
  const filter = document.createElement("select");
  filter.id = "result-type";
  const filterLabel = element("label", filterCopy.label);
  filterLabel.htmlFor = filter.id;
  filterBox.append(filterLabel, filter);
  status.before(filterBox);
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
    if (!words.every(word => containsWord(entry.full, word))) return 0;
    let points = words.reduce((sum, word) => sum + (containsWord(entry.paddedTitle, word) ? 18 : containsWord(entry.paddedVocabulary, word) ? 7 : 1), 0);
    if (title === phrase) points += 115;
    else if (title.startsWith(phrase)) points += 55;
    else if (title.includes(phrase)) points += 30;
    if (entry.aliases.includes(phrase)) points += entry.hit.kind === "place" ? 65 : 28;
    if (entry.hit.kind === "study" && entry.hit.href.includes("#") && containsWord(entry.paddedTitle, words.at(-1))) points += 7;
    return points;
  }

  // These names occur inside passages even where there is no separate place page.
  // Leave spellings in the source untouched. Never match "milj" (a distance).
  const equivalentWords = new Map();
  for (const forms of [
    ["ragusa", "dubrovnik", "dubrovniku", "dubrovnika"],
    ["muggia", "milje", "miljah", "miljskih"],
    ["alessandrine", "aleksandrinke"]
  ]) {
    for (const form of forms) equivalentWords.set(form, forms);
  }
  function containsWord(paddedText, word) {
    const alternatives = equivalentWords.get(word);
    if (alternatives) return alternatives.some(form => paddedText.includes(" " + form + " "));
    const key = " " + word;
    if (!paddedText.includes(key)) return false;
    if (word.length >= 4 && !/^\d+$/u.test(word)) return true;
    return paddedText.includes(key + " ");
  }

  function matchEntry(entry, phrase, words) {
    const points = score(entry, phrase, words);
    if (points) return {hit:entry.hit, score:points};
    if (!entry.passages.length) return null;
    const missing = words.filter(word => !containsWord(entry.full, word));
    let best;
    let relevance = 0;
    for (const passage of entry.passages) {
      if (!missing.every(word => containsWord(passage.folded, word))) continue;
      const count = words.filter(word => containsWord(passage.folded, word)).length;
      const weight = count + (passage.folded.includes(" " + phrase + " ") ? words.length : 0);
      if (weight > relevance) {
        best = passage;
        relevance = weight;
      }
    }
    if (!best) return null;
    const href = entry.hit.href.split("#")[0] + "#" + best.id;
    const hit = {...entry.hit, href, detail:best.text, words, focusWord:missing[0]};
    return {hit, score:relevance / (2 * words.length + 1)};
  }

  function excerpt(hit) {
    if (!hit.words) return element("p", hit.detail);
    // Keep original spellings, punctuation and accents in the quotation.
    const parts = hit.detail.split(/([\p{L}\p{M}\p{N}]+)/u);
    const matches = (part, word) => containsWord(" " + fold(part) + " ", word);
    const focus = parts.findIndex(part => matches(part, hit.focusWord));
    const start = Math.max(0, focus - 26);
    const end = start + 74;
    const paragraph = element("p", start ? "… " : "");
    for (const part of parts.slice(start, end)) {
      paragraph.append(hit.words.some(word => matches(part, word)) ? element("mark", part) : part);
    }
    if (end < parts.length) paragraph.append("…");
    return paragraph;
  }

  async function getIndex() {
    if (!index) {
      index = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        const indexURL = new URL("indice-" + lang + ".js", scriptURL);
        indexURL.search = new URL(scriptURL).search;
        script.src = indexURL.href;
        script.async = true;
        script.onload = () => {
          const data = window.TRACCE_SEARCH_INDEX;
          delete window.TRACCE_SEARCH_INDEX;
          script.remove();
          if (!data || data.lang !== lang || !Array.isArray(data.hits)) {
            reject(new Error("Invalid search index"));
            return;
          }
          resolve(data);
        };
        script.onerror = () => {
          script.remove();
          delete window.TRACCE_SEARCH_INDEX;
          reject(new Error("Search index unavailable"));
        };
        document.head.append(script);
      }).then(({hits, passages = {}}) => {
        const citations = new Map();
        const entries = hits.map(hit => {
          const name = fold(hit.title);
          const aliases = hit.terms.map(fold);
          const vocabulary = aliases.join(" ");
          if (hit.kind === "source" && Number.isInteger(hit.ref)) {
            if (!citations.has(hit.ref)) citations.set(hit.ref, new Map());
            citations.get(hit.ref).set(hit.href, hit.context);
          }
          const rows = hit.kind === "person" || hit.kind === "study" ? passages[hit.href] || [] : [];
          return {
            hit, name, aliases,
            paddedTitle: " " + name + " ",
            paddedVocabulary: " " + vocabulary + " ",
            full: ["", name, vocabulary, fold(hit.detail), fold(hit.context || ""), ""].join(" "),
            passages: rows.map(row => ({...row, folded:" " + fold(row.text) + " "}))
          };
        });
        return {entries, citations};
      }).catch(error => { index = undefined; throw error; });
    }
    return index;
  }

  function resultRow(hit) {
    const row = document.createElement("li");
    const link = element("a", hit.title);
    // The index already supplies the source title for this edition.
    if (hit.kind === "source") link.setAttribute("translate", "no");
    link.href = new URL(hit.href, edition);
    row.append(link, excerpt(hit));
    if (hit.citations?.size > 1) {
      const details = document.createElement("details");
      details.className = "search-citations";
      const summary = element("summary", filterCopy.citations + " (" + hit.citations.size + ")");
      const list = document.createElement("ul");
      const locations = [...hit.citations].sort((a,b) => a[1].localeCompare(b[1], lang));
      for (const [href, title] of locations) {
        const locationLink = element("a", title);
        locationLink.href = new URL(href, edition);
        const item = document.createElement("li");
        item.append(locationLink);
        list.append(item);
      }
      details.append(summary, list);
      row.append(details);
    }
    return row;
  }

  function kindLabel(kind) {
    return labels[kind] || extraKindLabels[kind]?.[lang] || kind;
  }

  function showGroup(kind, hits) {
    const section = document.createElement("section");
    const heading = element("h2", kindLabel(kind));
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

  function showResults(groups, total, kind) {
    filterBox.hidden = !kind && groups.size < 2;
    const options = [new Option(filterCopy.all + " (" + total + ")", "")];
    for (const key of kinds) {
      if (groups.has(key) || key === kind) {
        options.push(new Option(kindLabel(key) + " (" + (groups.get(key)?.length || 0) + ")", key));
      }
    }
    filter.replaceChildren(...options);
    filter.value = kind;
    const count = kind ? groups.get(kind)?.length || 0 : total;
    status.textContent = count ? labels.matches + " · " + count : total ? filterCopy.empty : labels.empty;
    for (const [key, hits] of groups) {
      if (!kind || kind === key) results.append(showGroup(key, hits));
    }
  }

  async function show(raw, kind) {
    const id = ++revision;
    const phrase = fold(raw);
    results.replaceChildren();
    status.textContent = "";
    if (!phrase) {
      filterBox.hidden = true;
      return;
    }
    let words = phrase.split(" ").filter(word => !ignored.has(word));
    if (!words.length) words = [phrase];
    status.textContent = labels.loading;
    try {
      const {entries, citations} = await getIndex();
      if (id !== revision) return;
      const matches = entries.map(entry => matchEntry(entry, phrase, words))
        .filter(Boolean).sort((a,b) => b.score-a.score || a.hit.title.localeCompare(b.hit.title, lang));
      const groups = new Map();
      const seenSources = new Set();
      let total = 0;
      for (const {hit} of matches) {
        const locations = hit.kind === "source" && citations.get(hit.ref);
        if (locations && seenSources.has(hit.ref)) continue;
        if (locations) seenSources.add(hit.ref);
        if (!groups.has(hit.kind)) groups.set(hit.kind, []);
        groups.get(hit.kind).push(locations?.size > 1 ? {...hit, citations:locations} : hit);
        total++;
      }
      showResults(groups, total, kind);
    } catch {
      if (id !== revision) return;
      filterBox.hidden = true;
      status.textContent = labels.failed;
      const retry = element("button", labels.retry);
      retry.type = "button";
      retry.className = "text-action";
      retry.onclick = readURL;
      results.append(retry);
    }
  }

  function readURL() {
    const params = new URLSearchParams(location.search);
    input.value = (params.get("q") || "").slice(0,160);
    const kind = params.get("type");
    show(input.value, kinds.includes(kind) ? kind : "");
    syncEditionLinks(location.search);
  }
  function syncEditionLinks(search) {
    document.querySelectorAll(".edition-switch a").forEach(link => {
      link.href = link.dataset.page + search;
    });
  }
  function navigate(url) {
    if (location.protocol === "file:" && url.href !== location.href) {
      location.assign(url.href);
      return;
    }
    if (url.href !== location.href) history.pushState(null, "", url);
    readURL();
  }
  function queryURL() {
    const url = new URL(location.href);
    const q = input.value.trim().slice(0,160);
    if (q) url.searchParams.set("q", q);
    else {
      url.searchParams.delete("q");
      url.searchParams.delete("type");
    }
    return url;
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    navigate(queryURL());
  });
  filter.addEventListener("change", () => {
    const url = queryURL();
    if (filter.value && url.searchParams.has("q")) url.searchParams.set("type", filter.value);
    else url.searchParams.delete("type");
    navigate(url);
  });
  window.addEventListener("popstate", readURL);
  readURL();
})();
