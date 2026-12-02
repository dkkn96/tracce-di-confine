"use strict";

const readerCloseLabel = {
  it: "Chiudi il lettore",
  en: "Close player",
  sl: "Zapri predvajalnik"
}[document.documentElement.lang] || "Chiudi il lettore";

function prepareRemoteReaders(root) {
  if (location.protocol === "file:") return;
  for (const button of root.querySelectorAll("[data-remote-reader][hidden]")) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) continue;
    let initialLabel = button.textContent;
    const moments = Array.from(button.parentElement.querySelectorAll("a[data-film-moment]"));
    button.hidden = false;
    function show(open, moment) {
      if (open && panel.hidden) initialLabel = button.textContent;
      panel.replaceChildren();
      if (open) {
        const frame = document.createElement("iframe");
        const source = new URL(button.dataset.url);
        if (moment) {
          source.searchParams.set("start", moment.dataset.filmMoment);
          source.searchParams.set("autoplay", "1");
        }
        frame.src = source.href;
        frame.title = button.dataset.title;
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.allow = "fullscreen; autoplay; picture-in-picture; encrypted-media";
        frame.allowFullscreen = true;
        const frameClasses = {book:"verg-book-frame", audio:"archive-audio-frame", film:"verg-film-frame"};
        frame.className = frameClasses[button.dataset.remoteReader] || "verg-film-frame";
        panel.append(frame);
      }
      panel.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? readerCloseLabel : initialLabel;
      for (const link of moments) {
        if (link === moment) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    }
    button.addEventListener("click", () => show(panel.hidden));
    for (const link of moments) {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        show(true, link);
      });
    }
  }
}

prepareRemoteReaders(document);
