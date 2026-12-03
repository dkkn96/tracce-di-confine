"use strict";

(() => {
  const language = document.documentElement.lang;
  const labels = {
    it:{copied:"Citazione copiata.",manual:"Seleziona e copia la citazione",subject:"Segnalazione su una fotografia",point:"Punto sulla fotografia (da sinistra, dall’alto)",selection:"Zona",message:"Segnalazione",copiedTime:"Minuto",accessed:"consultato il"},
    en:{copied:"Citation copied.",manual:"Select and copy the citation",subject:"Information about a photograph",point:"Point on the photograph (from the left, from the top)",selection:"Area",message:"Information",copiedTime:"Time",accessed:"accessed"},
    sl:{copied:"Navedba je kopirana.",manual:"Označite in kopirajte navedbo",subject:"Podatek o fotografiji",point:"Točka na fotografiji (z leve, od zgoraj)",selection:"Območje",message:"Sporočilo",copiedTime:"Čas",accessed:"dostopano"}
  }[language] || {};
  function citeText(button) {
    if (button.hasAttribute("data-reading-cite")) {
      const reading = button.closest("[data-reading-citation]");
      const title = reading.querySelector("[data-citation-title]").textContent.trim();
      const address = reading.querySelector("[data-citation-permalink]").href;
      const now = new Date();
      const date = [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
      const quoted = language === "sl" ? "»" + title + "«" : "“" + title + "”";
      return [quoted, "Tracce di confine", labels.accessed + " " + date, address].join(", ");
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
        [study, chapter, "Tracce di confine"].join(" · "), address.href].join("\n");
    }
    if (button.hasAttribute("data-document-cite")) {
      const detail = button.closest("article");
      const heading = detail.querySelector("h1").textContent;
      const side = detail.querySelector(".document-page-switch [aria-current]")?.textContent;
      const passage = detail.querySelector(".source-lines blockquote")?.textContent;
      const reference = [...detail.querySelectorAll(".document-provenance dd")].slice(0,2).map(node=>node.textContent);
      return [reference[0],heading,side,reference[1],passage && "«" + passage + "»","Tracce di confine",button.dataset.address].filter(Boolean).join(" · ");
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
        labels.copiedTime + " " + timestamp, "Tracce di confine", url.href].join(" · ");
    }
    url.searchParams.set("t", String(seconds));
    url.hash = "passaggio-" + seconds;
    const title = document.querySelector("main h1").textContent;
    const segment = row.querySelector("[data-play-from] span:not(.sr-only)")?.textContent;
    return [title,button.dataset.credit,segment,labels.copiedTime + " " + row.querySelector("time").textContent,"Tracce di confine",url.href].filter(Boolean).join(" · ");
  }
  async function copyCitation(button) {
    const cite = citeText(button);
    let status = button.nextElementSibling;
    if (!status || !status.matches(".citation-feedback")) {
      status = document.createElement("span");
      status.className = "citation-feedback";
      status.setAttribute("role","status");
      button.after(status);
    }
    try {
      await navigator.clipboard.writeText(cite);
      status.textContent = labels.copied;
    } catch {
      const field = document.createElement("textarea");
      field.readOnly = true;
      field.rows = 3;
      field.setAttribute("aria-label", labels.manual);
      field.value = cite;
      status.replaceChildren(document.createTextNode(labels.manual),field);
      field.focus();
      field.select();
    }
  }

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
    if (cite) { copyCitation(cite); return; }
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
