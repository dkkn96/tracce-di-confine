"use strict";

// Each language has its own public URLs. Navigation works without storage or a translation service.
(() => {
  const lang = document.documentElement.lang;
  let words = window.ATLAS_TRANSLATIONS || {};
  const externalLinkTargets = Object.create(null);
  for (const family of window.ATLAS_EXTERNAL_LINK_FAMILIES || []) {
    const target = family[lang];
    if (!target) continue;
    for (const sourceLang of ["it","en","sl"]) {
      const source = family[sourceLang];
      if (source && source !== target) externalLinkTargets[source] = target;
    }
  }
  const localised = lang === "en" || lang === "sl";
  const norm = value => String(value).trim().replace(/\s+/gu, " ");
  const plural = new Intl.PluralRules(lang);
  const slStories = n => ({one:"zgodba",two:"zgodbi",few:"zgodbe",other:"zgodb"})[plural.select(n)];
  const sourceCount = n => ({one:"vir",two:"vira",few:"viri",other:"virov"})[plural.select(n)];
  const storyCount = n => lang === "en" ? (n === 1 ? "story" : "stories") : slStories(n);

  const nameData = window.ATLAS_PLACE_NAMES || {rules:{},labels:{}};
  const literal = word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function placeFormatter(data) {
    const alternatives = Object.keys(data.rules).sort((a,b)=>b.length-a.length)
      .map(word=>word.split(" / ").map(literal).join("\\s*/\\s*")).join("|");
    const namePattern = alternatives && new RegExp(
      "»[^«»\\n]*«|«[^«»\\n]*»|“[^“”\\n]*”|(?<![\\p{L}\\p{N}_])(?:" + alternatives + ")(?![\\p{L}\\p{N}_])", "gu");
    return function format(value) {
      if (!namePattern || typeof value !== "string") return value;
      const label = value.trim();
      if (Object.hasOwn(data.labels,label)) return value.replace(label,()=>data.labels[label]);
      return value.replace(namePattern, match => data.rules[match.replace(/\s*\/\s*/gu," / ")] ?? match);
    }
  }
  const placeNames = placeFormatter(nameData);
  const originalItalian = nameData.italian ? placeFormatter(nameData.italian) : placeNames;

  const brand = document.querySelector('meta[property="og:site_name"]')?.content || "Storie del confine orientale";
  function t(value, preserveNames=false) {
    const result = translateValue(value, preserveNames);
    return typeof result === "string" ? result.replace(/Tracce di confine/gu, brand) : result;
  }
  function translateValue(value, preserveNames=false) {
    if (typeof value !== "string") return value;
    if (!localised) return preserveNames ? value : placeNames(value);
    const text = norm(value);
    if (!text) return value;
    let m, result;
    if ((m = text.match(/^Fonte (\d+)\. (.+)$/u))) {
      result = (lang === "en" ? "Source " : "Vir ") + m[1] + ". " + m[2];
    } else if ((m = text.match(/^Durata:\s*(.+)$/u))) {
      result = (lang === "en" ? "Duration: " : "Trajanje: ") + m[1];
    } else if ((m = text.match(/^Anteprima del film:\s*(.+)$/u))) {
      result = (lang === "en" ? "Video preview: " : "Predogled videoposnetka: ") + t(m[1]);
    } else if ((m = text.match(/^Riproduci(?: il filmato)?[:\s]+(.+)$/u))) {
      result = (lang === "en" ? "Play: " : "Predvajajte: ") + t(m[1]);
    } else if ((m = text.match(/^(\d+) (?:storie|storia)(?: · mostrat[ae] (\d+))?$/u))) {
      result = m[1] + " " + storyCount(Number(m[1]));
      if (m[2]) result += lang === "en" ? " · " + m[2] + " shown" : " · prikaz: " + m[2];
    } else if ((m = text.match(/^(\d+) di (\d+) riferiment[oi]$/u))) {
      result = lang === "en" ? m[1] + " of " + m[2] + " references" : "Prikazani viri: " + m[1] + " od " + m[2];
    } else if ((m = text.match(/^Mostra tutte le (\d+) storie$/u))) {
      result = lang === "en" ? "Show all " + m[1] + " stories" : "Prikaži vse (" + m[1] + ")";
    } else if ((m = text.match(/^Mostra le altre (\d+) storie del (.+)$/u))) {
      result = lang === "en" ? "More stories published on " + t(m[2]) + " (" + m[1] + ")" : "Več zgodb z datumom " + t(m[2]) + " (" + m[1] + ")";
    } else if ((m = text.match(/^(\d+) sched[ae] con data, diritti e storie collegate\.$/u))) {
      result = lang === "en" ? m[1] + " records with dates, rights and related stories." : "Število zapisov z datumi, pravicami uporabe in povezanimi zgodbami: " + m[1] + ".";
    } else if ((m = text.match(/^(\d+) filmat[oi] di tutti i tipi\.$/u))) {
      result = lang === "en" ? "All videos: " + m[1] + "." : "Vsi videoposnetki: " + m[1] + ".";
    } else if ((m = text.match(/^(\d+) filmat[oi] di tipo (.+)\.$/u))) {
      result = lang === "en" ? "Videos in this category: " + m[1] + "." : "Videoposnetki v tej kategoriji: " + m[1] + ".";
    } else if ((m = text.match(/^(.+), esplora le storie$/u))) {
      result = lang === "en" ? "Explore stories from " + t(m[1]) : "Raziščite zgodbe: " + t(m[1]);
    } else if ((m = text.match(/^Tappa (\d+), (.+)$/u))) {
      result = (lang === "en" ? "Stop " : "Postaja ") + m[1] + ", " + t(m[2]);
    } else if ((m = text.match(/^(\d+) oggetti e riproduzioni$/u))) {
      result = lang === "en" ? m[1]+" objects and reproductions" : "Predmeti in reprodukcije: "+m[1];
    } else if ((m = text.match(/^(\d+) riferiment[oi]$/u))) {
      result = m[1] + " " + (lang === "en" ? (m[1] === "1" ? "reference" : "references") : sourceCount(Number(m[1])));
    } else if (Object.hasOwn(words,text)) {
      result = words[text];
    } else if ((m = text.match(/^Ingrandisci il dettaglio (.+)$/u))) {
      result = (lang === "en" ? "Enlarge map detail: " : "Povečajte izsek zemljevida: ") + t(m[1]);
    } else if ((m = text.match(/^Ingrandisci [–-] (.+)$/u))) {
      result = (lang === "en" ? "Enlarge: " : "Povečajte: ") + t(m[1]);
    } else if ((m = text.match(/^Pagina (\d+) di (\d+)$/u))) {
      result = lang === "en" ? `Page ${m[1]} of ${m[2]}` : `Stran ${m[1]} od ${m[2]}`;
    } else if ((m = text.match(/^Percorso (\d+)$/u))) {
      result = (lang === "en" ? "Dossier " : "Dosje ") + m[1];
    } else if ((m = text.match(/^(.+) \((\d+)\)$/u))) {
      result = t(m[1]) + " (" + m[2] + ")";
    } else if ((m = text.match(/^«(.+)»$/su))) {
      result = "«" + t(m[1]) + "»";
    } else if (text.includes(" · ")) {
      result = text.split(" · ").map(part => t(part,preserveNames)).join(" · ");
    } else {
      result = words[originalItalian(text)] ?? text;
    }
    const rendered = preserveNames || /^Fonte \d+\. /u.test(text) ? result : placeNames(result);
    return value.slice(0, value.indexOf(value.trimStart())) + rendered + value.slice(value.trimEnd().length);
  }

  const protectedTag = "script,style,code,blockquote,[translate=no],.edition-switch,[lang]:not(html)";
  let textSeen = new WeakMap();
  const translatedAttrs = ["alt","aria-label","aria-description","placeholder","title","data-title","data-credit","data-source-date"];
  let attrSeen = new WeakMap();
  function localizeExternalLink(node) {
    if (node.tagName !== "A") return;
    const href = node.getAttribute("href");
    const target = href && externalLinkTargets[href];
    if (target && target !== href) node.setAttribute("href",target);
  }
  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.parentElement || node.parentElement.closest(protectedTag) || textSeen.get(node) === node.data) return;
      const value = t(node.data,Boolean(node.parentElement.closest("[data-original-names]")));
      if (value !== node.data) node.data = value;
      textSeen.set(node,value);
      return;
    }
    if (!(node instanceof Element)) return;
    localizeExternalLink(node);
    if (node.closest(protectedTag)) return;
    const previous = attrSeen.get(node) || {};
    for (const attr of translatedAttrs) {
      const original = node.getAttribute(attr);
      if (!original || previous[attr] === original) continue;
      const value = t(original,Boolean(node.closest("[data-original-names]")));
      if (original !== value) node.setAttribute(attr,value);
      previous[attr] = value;
    }
    attrSeen.set(node,previous);
  }
  function apply(root) {
    if (!root) return;
    translateNode(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const tree = document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,{
      acceptNode(node) {
        return node.nodeType === Node.ELEMENT_NODE && node.matches(protectedTag) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    while (tree.nextNode()) translateNode(tree.currentNode);
  }
  function updateSwitch() {
    for (const link of document.querySelectorAll(".edition-switch a[data-page]")) {
      link.href = link.dataset.page + location.search + location.hash;
    }
  }
  function syncLocation() {
    updateSwitch();
    const target = document.getElementById(location.hash.slice(1));
    const disclosure = target?.closest("details.chapter-facsimile,details[data-caption-index]");
    if (disclosure && !disclosure.open) {
      disclosure.open = true;
      target.scrollIntoView({block:"start"});
    }
  }
  function enableNameSearch() {
    const form = document.querySelector("[data-name-filter]");
    if (!form) return;
    const input = form.querySelector("input");
    const status = form.querySelector("[role=status]");
    const stories = document.querySelector(".name-story-index");
    const fold = value => value.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase(lang).trim();
    const entries = [...document.querySelectorAll("[data-name-entry],[data-name-story]")].map(node=>[node,fold(node.dataset.search)]);
    const fragment = document.getElementById(location.hash.slice(1));
    if (stories && (fragment === stories || (fragment && stories.contains(fragment)))) stories.open = true;
    let openBeforeSearch = stories?.open || false;
    let searching = false;
    input.value = new URLSearchParams(location.search).get("nome") || "";
    function filter() {
      const search = fold(input.value);
      let found = 0;
      let related = 0;
      for (const [node,names] of entries) {
        node.hidden = !names.includes(search);
        if (!node.hidden) {
          found++;
          if (node.hasAttribute("data-name-story")) related++;
        }
      }
      if (stories) {
        if (search && !searching) openBeforeSearch = stories.open;
        stories.hidden = related === 0;
        if (search || searching) stories.open = search ? related > 0 : openBeforeSearch;
      }
      searching = Boolean(search);
      const labels = {it:["Località trovate","Nessuna località corrisponde al nome cercato."],en:["Places found","No place matches this name."],sl:["Število najdenih krajev","Noben kraj ne ustreza iskanemu imenu."]};
      status.textContent = found ? labels[lang][0] + " · " + found : labels[lang][1];
    }
    form.hidden = false;
    input.addEventListener("input",() => {
      filter();
      if (location.protocol === "file:") return;
      const url = new URL(location.href);
      if (input.value.trim()) url.searchParams.set("nome",input.value.trim());
      else url.searchParams.delete("nome");
      url.hash = "";
      history.replaceState(null,"",url);
      updateSwitch();
    });
    filter();
  }
  const printPack = document.querySelector("[data-print-pack]");
  if (printPack) {
    let folded = [];
    window.addEventListener("beforeprint", () => {
      folded = [...new Set([...folded, ...document.querySelectorAll(".classroom-pack details:not([open])")])];
      folded.forEach(item => { item.open = true; });
    });
    window.addEventListener("afterprint", () => {
      folded.forEach(item => { item.open = false; });
      folded = [];
    });
    printPack.addEventListener("click", () => window.print());
    printPack.hidden = false;
  }
  const asset = value => localised && typeof value === "string" && value.startsWith("assets/") ? "../" + value : value;
  function prepareMedia(...groups) {
    if (!localised) return;
    const visited = new WeakSet();
    function walk(record) {
      if (!record || typeof record !== "object" || visited.has(record)) return;
      visited.add(record);
      for (const [key,value] of Object.entries(record)) {
        if (typeof value === "string" && value.startsWith("assets/")) record[key] = asset(value);
        else if (value && typeof value === "object") walk(value);
      }
    }
    groups.forEach(walk);
  }
  const searchKey = value => String(value).normalize("NFD").replace(/\p{M}/gu,"").trim().toLowerCase();
  function enableCaptionIndex(index) {
    const controls = index.querySelector('[role="search"]');
    const input = controls.querySelector("input");
    const clear = controls.querySelector("button");
    const count = controls.querySelector("[data-count]");
    const empty = controls.querySelector("[data-empty]");
    const groups = index.querySelectorAll("[data-caption-group]");
    const parameter = index.id;

    function filter() {
      const terms = searchKey(input.value).split(/\s+/u).filter(Boolean);
      let matches = 0;
      for (const group of groups) {
        const previous = matches;
        for (const row of group.querySelectorAll("[data-caption-row]")) {
          let found = false;
          for (const item of row.querySelectorAll("[data-caption-name]")) {
            const name = searchKey(item.textContent);
            const match = terms.length > 0 && terms.every(term => name.includes(term));
            item.classList.toggle("caption-match", match);
            if (match) {
              matches++;
              found = true;
            }
          }
          // Keep the whole row visible so that the position in the caption is preserved.
          row.hidden = terms.length > 0 && !found;
        }
        group.hidden = terms.length > 0 && matches === previous;
      }
      count.querySelector("output").textContent = String(matches);
      count.hidden = matches === 0;
      empty.hidden = terms.length === 0 || matches > 0;
      clear.hidden = !input.value;
    }

    function change() {
      filter();
      if (location.protocol === "file:") return;
      const url = new URL(location.href);
      if (input.value.trim()) url.searchParams.set(parameter, input.value.trim());
      else url.searchParams.delete(parameter);
      url.hash = index.id;
      history.replaceState(history.state, "", url);
      updateSwitch();
    }
    input.value = new URLSearchParams(location.search).get(parameter) || "";
    if (input.value) index.open = true;
    input.addEventListener("input", change);
    clear.addEventListener("click", () => { input.value = ""; change(); input.focus(); });
    filter();
    controls.hidden = false;
  }
  function enableGuideSearch() {
    const form = document.querySelector("[data-guide-filter]");
    if (!form) return;
    const input = form.elements.studio;
    const topic = form.elements.tema;
    const material = form.elements.materiale;
    const filters = [input, topic, material];
    const clear = form.querySelector("[data-guide-clear]");
    const groups = [...document.querySelectorAll("[data-guide-group]")].map(group => ({
      group,
      cards: [...group.querySelectorAll("[data-guide-keywords]")].map(card =>
        [card, searchKey(card.dataset.guideKeywords + " " + card.textContent)])
    }));
    function update() {
      const words = searchKey(input.value).split(/\s+/u).filter(Boolean);
      let total = 0;
      for (const {group,cards} of groups) {
        let visible = 0;
        const matchesTopic = !topic.value || group.dataset.guideGroup === topic.value;
        for (const [card, keywords] of cards) {
          const matchesMaterial = !material.value || card.dataset.materials.split(" ").includes(material.value);
          card.hidden = !matchesTopic || !matchesMaterial || !words.every(word => keywords.includes(word));
          if (!card.hidden) visible++;
        }
        group.hidden = visible === 0;
        total += visible;
      }
      clear.hidden = !filters.some(filter => filter.value);
      form.querySelector("[data-guide-total]").textContent = String(total);
      form.querySelector("[data-guide-count]").hidden = total === 0;
      form.querySelector("[data-guide-empty]").hidden = total !== 0;
    }
    function change() {
      update();
      if (location.protocol === "file:") return;
      const url = new URL(location.href);
      for (const filter of filters) {
        const value = filter.value.trim();
        if (value) url.searchParams.set(filter.name, value);
        else url.searchParams.delete(filter.name);
      }
      url.hash = "ricerche";
      history.replaceState(null,"",url);
      updateSwitch();
    }
    function restore() {
      const params = new URLSearchParams(location.search);
      for (const filter of filters) {
        filter.value = params.get(filter.name) || "";
        if (filter.tagName === "SELECT" && filter.selectedIndex < 0) filter.selectedIndex = 0;
      }
      update();
    }
    input.addEventListener("input",change);
    topic.addEventListener("change", change);
    material.addEventListener("change", change);
    clear.addEventListener("click", () => {
      form.reset();
      change();
      input.focus();
    });
    form.addEventListener("submit",event => {event.preventDefault(); change();});
    restore();
    if (location.protocol !== "file:") window.addEventListener("popstate", restore);
    form.hidden = false;
  }
  const placeAliases = new Map((nameData.search || []).flatMap(forms=>forms.map(form=>[searchKey(form),forms])));
  const searchForms = query => placeAliases.get(searchKey(query)) || [query];
  function enableChronologySearch() {
    const form = document.querySelector("[data-chronology-filter]");
    if (!form || !form.hidden) return;
    const article = form.closest(".chronicle");
    const input = form.elements.timeline;
    const clear = form.querySelector("[data-chronology-clear]");
    const view = article.querySelector("[data-chronology-view]");
    const jumps = article.querySelector(".chronicle-jumps");
    const rows = [...article.querySelectorAll("[data-event-years]")].map(node => ({
      node, text:searchKey(node.textContent),
      periods:node.dataset.eventYears.split(" ").filter(Boolean).map(period => period.split("-").map(Number))
    }));
    function update() {
      const terms = searchKey(input.value).match(/[\p{L}\p{N}]+/gu) || [];
      const years = terms.filter(term => /^\d{4}$/u.test(term)).map(Number);
      const words = terms.filter(term => !/^\d{4}$/u.test(term)).map(word => searchForms(word).map(searchKey));
      let total = 0;
      for (const {node,text,periods} of rows) {
        const dated = years.every(year => periods.some(([start,end=start]) => start <= year && year <= end));
        node.hidden = !dated || !words.every(forms => forms.some(word => text.includes(word)));
        if (!node.hidden) total++;
      }
      form.querySelector("[data-chronology-total]").textContent = String(total);
      form.querySelector("[data-chronology-count]").hidden = total === 0;
      form.querySelector("[data-chronology-empty]").hidden = total !== 0;
      clear.hidden = input.value.length === 0;
      jumps.hidden = terms.length > 0;
    }
    function syncQuery(edited) {
      const url = new URL(location.href);
      const destination = new URL(view.href);
      const query = input.value.trim();
      for (const link of [url,destination]) {
        if (query) link.searchParams.set("timeline",query);
        else link.searchParams.delete("timeline");
        if (edited && link.hash.startsWith("#evento-")) link.hash = "";
        if (edited && link.hash.startsWith("#cronologia/")) link.hash = "cronologia";
      }
      view.href = destination.href;
      if (location.protocol !== "file:" && url.href !== location.href) history.replaceState(history.state,"",url);
      updateSwitch();
    }
    function change() { update(); syncQuery(true); }
    input.value = new URLSearchParams(location.search).get("timeline") || "";
    update();
    const target = location.hash.replace(/^#cronologia\//u,"#evento-").slice(1);
    if (document.getElementById(target)?.closest("li[hidden]")) { input.value = ""; update(); }
    syncQuery(false);
    input.addEventListener("input",change);
    form.addEventListener("submit",event => {event.preventDefault(); change();});
    clear.addEventListener("click",() => {input.value = ""; change(); input.focus();});
    form.hidden = false;
  }
  function setTranslations(dictionary) {
    words = dictionary || {};
    window.ATLAS_TRANSLATIONS = words;
    textSeen = new WeakMap();
    attrSeen = new WeakMap();
    apply(document.body);
  }
  window.atlasEdition = {lang,t,apply,asset,prepareMedia,updateSwitch,searchForms,originalItalian,setTranslations,enableChronologySearch};
  syncLocation();
  enableNameSearch();
  document.querySelectorAll("[data-caption-index]").forEach(enableCaptionIndex);
  enableGuideSearch();
  enableChronologySearch();
  window.addEventListener("hashchange",syncLocation);
  window.addEventListener("pageshow",syncLocation);
  {
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "childList") record.addedNodes.forEach(apply);
        else translateNode(record.target);
      }
    });
    observer.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true,attributeFilter:[...translatedAttrs,"href"]});
  }
})();
