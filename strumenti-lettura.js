"use strict";

(() => {
  const language = document.documentElement.lang;
  const siteName = document.querySelector('meta[property="og:site_name"]')?.content || "Storie del confine orientale";
  const labels = {
    it:{copied:"Citazione copiata.",manual:"Seleziona e copia la citazione",subject:"Segnalazione su una fotografia",point:"Punto sulla fotografia (da sinistra, dall’alto)",selection:"Zona",message:"Segnalazione",copiedTime:"Minuto",accessed:"consultato il"},
    en:{copied:"Citation copied.",manual:"Select and copy the citation",subject:"Information about a photograph",point:"Point on the photograph (from the left, from the top)",selection:"Area",message:"Information",copiedTime:"Time",accessed:"accessed"},
    sl:{copied:"Navedba je kopirana.",manual:"Označite in kopirajte navedbo",subject:"Podatek o fotografiji",point:"Točka na fotografiji (z leve, od zgoraj)",selection:"Območje",message:"Sporočilo",copiedTime:"Čas",accessed:"dostopano"}
  }[language] || {};
  const noteLabels = {
    it: { source: "Fonte", close: "Chiudi", entry: "Fonti del capitolo", document: "Leggi il documento qui" },
    en: { source: "Source", close: "Close", entry: "Chapter sources", document: "Read the document here" },
    sl: { source: "Vir", close: "Zapri", entry: "Viri poglavja", document: "Preberite dokument na tej strani" }
  }[language] || {};

  function enableNotes(group, index) {
    const paragraph = group.closest("p");
    const panel = document.createElement("aside");
    panel.className = "source-preview";
    panel.id = "source-preview-" + index;
    panel.tabIndex = -1;
    panel.hidden = true;
    panel.setAttribute("translate", "no");
    paragraph.after(panel);
    let current;
    let readingPosition;

    function close() {
      panel.hidden = true;
      panel.replaceChildren();
      current.setAttribute("aria-expanded", "false");
      current.focus({ preventScroll: true });
      window.scrollBy({ top: current.getBoundingClientRect().top - readingPosition, behavior: "instant" });
      current = null;
    }

    panel.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    });

    for (const link of group.querySelectorAll("a.paragraph-citation")) {
      const entry = document.getElementById(link.hash.slice(1));
      const source = entry?.querySelector("a[href]");
      if (!source) continue;
      link.setAttribute("aria-expanded", "false");
      link.setAttribute("aria-controls", panel.id);
      link.addEventListener("click", event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (current === link) {
          close();
          return;
        }
        current?.setAttribute("aria-expanded", "false");
        if (!current) readingPosition = link.getBoundingClientRect().top;
        current = link;
        current.setAttribute("aria-expanded", "true");
        const bar = document.createElement("div");
        bar.className = "source-preview-bar";
        const label = noteLabels.source + " " + link.lastElementChild.textContent;
        panel.setAttribute("aria-label", label);
        const dismiss = document.createElement("button");
        dismiss.type = "button";
        dismiss.textContent = noteLabels.close;
        dismiss.addEventListener("click", close);
        bar.append(label, dismiss);

        // The bibliography is already localised. Keep its original titles, dates and links.
        const copy = entry.cloneNode(true);
        for (const element of copy.querySelectorAll("[id]")) element.removeAttribute("id");
        const actions = document.createElement("div");
        actions.className = "source-preview-links";
        const documentId = link.dataset.localDocument;
        if (documentId && document.getElementById(documentId)) {
          const read = document.createElement("a");
          read.href = "#" + documentId;
          read.textContent = noteLabels.document;
          actions.append(read);
        }
        const reference = document.createElement("a");
        reference.href = link.hash;
        reference.textContent = noteLabels.entry;
        actions.append(reference);
        panel.replaceChildren(bar, ...copy.childNodes, actions);
        panel.hidden = false;
        panel.focus({ preventScroll: true });
        panel.scrollIntoView({ block: "nearest" });
      });
    }
  }

  document.querySelectorAll(".paragraph-citations").forEach(enableNotes);

  function enableChapterIndex() {
    const index = document.querySelector(".study-layout > .study-index");
    const chapters = document.querySelector(".study-layout > .study-chapters");
    if (!index || !chapters) return;
    const list = index.querySelector("ol");
    if (!list) return;
    const links = [...list.querySelectorAll('a[href^="#"]')];
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    if (links.length < 2 || sections.some(section => !section)) return;

    const bar = document.createElement("div");
    bar.className = "chapter-jump";
    const menu = document.createElement("details");
    const summary = document.createElement("summary");
    const number = document.createElement("span");
    const title = document.createElement("span");
    const choices = list.cloneNode(true);
    const items = choices.querySelectorAll("a");
    const label = index.getAttribute("aria-label") || index.querySelector("h2").textContent;
    summary.append(number, title);
    menu.append(summary, choices);
    bar.append(menu);
    chapters.prepend(bar);

    let active = -1;
    let scheduled = false;
    function update() {
      scheduled = false;
      const bounds = chapters.getBoundingClientRect();
      bar.hidden = bounds.top > 76 || bounds.bottom < 52;
      if (bar.hidden) menu.open = false;
      let next = 0;
      for (let i = 1; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= 76) next = i;
      }
      if (next === active) return;
      if (active >= 0) {
        links[active].removeAttribute("aria-current");
        items[active].removeAttribute("aria-current");
      }
      active = next;
      links[active].setAttribute("aria-current", "location");
      items[active].setAttribute("aria-current", "location");
      number.textContent = (active + 1) + " / " + links.length;
      title.textContent = links[active].textContent;
      summary.setAttribute("aria-label", [label, number.textContent, title.textContent].join(". "));
    }
    function schedule() {
      if (!scheduled) requestAnimationFrame(update);
      scheduled = true;
    }
    menu.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        summary.focus();
      }
    });
    document.addEventListener("click", event => {
      if (menu.open && !summary.contains(event.target)) menu.open = false;
    });
    document.addEventListener("focusin", event => {
      if (!menu.contains(event.target)) menu.open = false;
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    update();
  }
  enableChapterIndex();

  function citeText(button) {
    if (button.hasAttribute("data-reading-cite")) {
      const reading = button.closest("[data-reading-citation]");
      const title = reading.querySelector("[data-citation-title]").textContent.trim();
      const address = reading.querySelector("[data-citation-permalink]").href;
      const now = new Date();
      const date = [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
      const quoted = language === "sl" ? "»" + title + "«" : "“" + title + "”";
      return [quoted, siteName, labels.accessed + " " + date, address].join(", ");
    }
    if (button.hasAttribute("data-study-cite")) {
      const figure = button.closest("figure");
      const chapter = figure.closest("section").querySelector("h2").textContent;
      const address = new URL(document.querySelector('link[rel="canonical"]').href);
      address.hash = figure.id;
      const title = button.dataset.originalTitle || figure.closest("details").querySelector("summary").textContent;
      const source = [title, button.dataset.sourceDate].filter(Boolean).join(" · ");
      const study = document.querySelector("main h1").textContent;
      return [source, figure.querySelector("[data-original-source]").href,
        [study, chapter, siteName].join(" · "), address.href].join("\n");
    }
    if (button.hasAttribute("data-document-cite")) {
      const detail = button.closest("article");
      const heading = detail.querySelector("h1").textContent;
      const side = detail.querySelector(".document-page-switch [aria-current]")?.textContent;
      const passage = detail.querySelector(".source-lines blockquote")?.textContent;
      const reference = [...detail.querySelectorAll(".document-provenance dd")].slice(0,2).map(node=>node.textContent);
      return [reference[0],heading,side,reference[1],passage && "«" + passage + "»",siteName,button.dataset.address].filter(Boolean).join(" · ");
    }
    const row = button.closest("li");
    const page = document.querySelector("link[rel=canonical]")?.href || document.querySelector('meta[property="og:url"]').content;
    const url = new URL(page);
    const seconds = Number(button.dataset.citeSeconds);
    const inlineMoment = row.querySelector("a[data-film-moment]");
    if (inlineMoment) {
      url.hash = row.id;
      const reader = row.closest(".chapter-interview, .film-player");
      const title = reader.querySelector("figcaption strong, h3").textContent.trim();
      const credit = reader.querySelector("figcaption span, p").textContent.trim();
      const timestamp = row.querySelector("time").textContent;
      return [title, credit, inlineMoment.querySelector("span").textContent,
        labels.copiedTime + " " + timestamp, siteName, url.href].join(" · ");
    }
    url.searchParams.set("t", String(seconds));
    url.hash = "passaggio-" + seconds;
    const title = document.querySelector("main h1").textContent;
    const segment = row.querySelector("[data-play-from] span:not(.sr-only)")?.textContent;
    return [title,button.dataset.credit,segment,labels.copiedTime + " " + row.querySelector("time").textContent,siteName,url.href].filter(Boolean).join(" · ");
  }
  async function copyText(button, text, copied, manual) {
    let status = button.nextElementSibling;
    if (!status || !status.matches(".citation-feedback")) {
      status = document.createElement("span");
      status.className = "citation-feedback";
      status.setAttribute("role","status");
      button.after(status);
    }
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = copied;
    } catch {
      const field = document.createElement("textarea");
      field.readOnly = true;
      field.rows = 3;
      field.setAttribute("aria-label", manual);
      field.value = text;
      status.replaceChildren(document.createTextNode(manual),field);
      field.focus();
      field.select();
    }
  }

  const linkLabels = {
    it: ["Link al dettaglio copiato.", "Seleziona e copia il link al dettaglio"],
    en: ["Link to this detail copied.", "Select and copy the link to this detail"],
    sl: ["Povezava do izreza je kopirana.", "Označite in kopirajte povezavo do izreza"]
  }[language];

  // Save the visible rectangle in fractions of the original sheet, independent
  // of screen size. The document-specific key keeps other anchors on the page usable.
  function readArea(value) {
    if (!value || !/^\d{1,5}(,\d{1,5}){3}$/.test(value)) return null;
    const [left, top, width, height] = value.split(",").map(n => Number(n) / 10000);
    if (!width || !height || left + width > 1.0001 || top + height > 1.0001) return null;
    return {x:left + width / 2, y:top + height / 2, width, height};
  }

  function enableSheet(controls) {
    const figure = controls.closest("figure");
    const sheet = figure.querySelector(".facsimile-sheet");
    const image = sheet.querySelector("img");
    const toggle = controls.querySelector(".facsimile-zoom");
    const tools = controls.querySelector(".sheet-tools");
    const smaller = tools.querySelector("[data-smaller]");
    const larger = tools.querySelector("[data-larger]");
    const share = tools.querySelector("[data-share-area]");
    const feedback = tools.querySelector(".citation-feedback");
    const key = "area-" + figure.id.replace(/^documento-/, "");
    const width = Number(image.getAttribute("width"));
    const height = Number(image.getAttribute("height"));
    const fullWidth = Math.max(width, 1250);
    controls.hidden = false;

    function setExpanded(expanded) {
      toggle.setAttribute("aria-expanded", String(expanded));
      toggle.firstElementChild.hidden = expanded;
      toggle.lastElementChild.hidden = !expanded;
      controls.querySelector("small").hidden = expanded;
      tools.hidden = !expanded;
      sheet.classList.toggle("zoomed", expanded);
      feedback.textContent = "";
    }

    function showWidth(requested, x, y) {
      const minimum = sheet.clientWidth;
      const maximum = Math.max(minimum, fullWidth * 2);
      const size = Math.max(minimum, Math.min(maximum, Math.round(requested)));
      sheet.style.setProperty("--sheet-width", size + "px");
      smaller.disabled = size <= minimum;
      larger.disabled = size >= maximum;
      sheet.scrollLeft = x * image.offsetWidth - sheet.clientWidth / 2;
      sheet.scrollTop = y * image.offsetHeight - sheet.clientHeight / 2;
      feedback.textContent = "";
    }

    function enlarge(x, y, area) {
      setExpanded(true);
      sheet.tabIndex = 0;
      image.removeAttribute("srcset");
      sheet.style.setProperty("--sheet-width", fullWidth + "px");
      const size = area ? Math.min(sheet.clientWidth / area.width,
        sheet.clientHeight * width / (height * area.height)) : fullWidth;
      showWidth(size, x, y);
    }

    function collapse() {
      setExpanded(false);
      sheet.removeAttribute("tabindex");
      sheet.style.removeProperty("--sheet-width");
      sheet.scrollTo(0, 0);
      const url = new URL(location.href);
      if (url.searchParams.has(key) && url.protocol !== "file:") {
        url.searchParams.delete(key);
        history.replaceState(history.state, "", url);
        window.atlasEdition?.updateSwitch();
      }
      toggle.focus({preventScroll:true});
      controls.scrollIntoView({block:"nearest"});
    }

    toggle.addEventListener("click", () => {
      if (!tools.hidden) return collapse();
      const firstDetail = figure.closest("details").querySelector(".sheet-details a");
      const area = firstDetail && readArea(new URL(firstDetail.href).searchParams.get(key));
      if (area) enlarge(area.x, area.y);
      else enlarge(0, 0);
    });
    image.addEventListener("click", event => {
      if (!tools.hidden) return;
      const bounds = image.getBoundingClientRect();
      enlarge((event.clientX - bounds.left) / bounds.width, (event.clientY - bounds.top) / bounds.height);
      controls.scrollIntoView({block:"start"});
      sheet.focus({preventScroll:true});
    });
    figure.addEventListener("keydown", event => {
      if (event.key === "Escape" && !tools.hidden) collapse();
    });
    function scale(factor) {
      showWidth(image.offsetWidth * factor,
        (sheet.scrollLeft + sheet.clientWidth / 2) / image.offsetWidth,
        (sheet.scrollTop + sheet.clientHeight / 2) / image.offsetHeight);
    }
    smaller.addEventListener("click", () => scale(1 / 1.5));
    larger.addEventListener("click", () => scale(1.5));
    share.addEventListener("click", () => {
      const area = [sheet.scrollLeft / image.offsetWidth, sheet.scrollTop / image.offsetHeight,
        Math.min(1, sheet.clientWidth / image.offsetWidth), Math.min(1, sheet.clientHeight / image.offsetHeight)];
      const url = new URL(document.querySelector('link[rel="canonical"]').href);
      const coordinates = area.map(n => Math.round(n * 10000)).join(",");
      url.searchParams.set(key, coordinates);
      url.hash = figure.id;
      if (location.protocol !== "file:") {
        const current = new URL(location.href);
        current.searchParams.set(key, coordinates);
        current.hash = figure.id;
        history.replaceState(history.state, "", current);
        window.atlasEdition?.updateSwitch();
      }
      copyText(share, url.href, ...linkLabels);
    });
    if (location.hash !== "#" + figure.id) return;
    const area = readArea(new URLSearchParams(location.search).get(key));
    if (area) {
      figure.closest("details").open = true;
      enlarge(area.x, area.y, area);
      figure.scrollIntoView({block:"start"});
    }
  }
  document.querySelectorAll(".sheet-controls").forEach(enableSheet);

  function mark(form, x, y) {
    const marker = form.querySelector(".photo-point i");
    const used = Number.isFinite(x) && Number.isFinite(y);
    marker.hidden = !used;
    if (!used) { delete form.dataset.position; return; }
    marker.style.left = x + "%";
    marker.style.top = y + "%";
    form.dataset.position = x + "%, " + y + "%";
  }

  for (const button of document.querySelectorAll("[data-study-cite],[data-reading-cite],[data-cite-seconds][hidden]")) button.hidden = false;
  document.addEventListener("click", event => {
    const cite = event.target.closest("[data-document-cite],[data-cite-seconds],[data-study-cite],[data-reading-cite]");
    if (cite) { copyText(cite, citeText(cite), labels.copied, labels.manual); return; }
    const button = event.target.closest("[data-pick-point]");
    if (!button) return;
    const bounds = button.getBoundingClientRect();
    const x = event.detail ? Math.min(100,Math.max(0,Math.round((event.clientX - bounds.left) / bounds.width * 100))) : 50;
    const y = event.detail ? Math.min(100,Math.max(0,Math.round((event.clientY - bounds.top) / bounds.height * 100))) : 50;
    const form = button.form;
    form.elements.area.value = String(Math.min(2,Math.floor(y*3/100))*3 + Math.min(2,Math.floor(x*3/100)));
    mark(form,x,y);
  });

  document.addEventListener("change", event => {
    if (!event.target.matches("form[data-recognition] select")) return;
    const value = event.target.value;
    const i = Number(value);
    mark(event.target.form, value === "" ? NaN : Math.round(((i%3)+0.5)*100/3), Math.round((Math.floor(i/3)+0.5)*100/3));
  });

  document.addEventListener("submit", event => {
    const form = event.target;
    if (!form.matches("form[data-recognition]")) return;
    event.preventDefault();
    const title = form.closest("article").querySelector("h1").textContent;
    const area = form.elements.area.selectedOptions[0].textContent;
    const body = [title,form.dataset.address,labels.selection + " · " + area,
      form.dataset.position && labels.point + " · " + form.dataset.position,
      "",labels.message,form.elements.note.value.trim()].filter(value=>value!==undefined).join("\n");
    const email = form.querySelector(".recognition-contact a").href;
    location.href = email + "?subject=" + encodeURIComponent(labels.subject + " · " + title) + "&body=" + encodeURIComponent(body);
  });
})();
