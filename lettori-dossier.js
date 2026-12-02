"use strict";

const readerCloseLabel = {
  it: "Chiudi il lettore",
  en: "Close player",
  sl: "Zapri predvajalnik"
}[document.documentElement.lang] || "Chiudi il lettore";

for (const button of document.querySelectorAll("[data-remote-reader]")) {
  if (location.protocol === "file:") continue;
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  const initialLabel = button.textContent;
  button.hidden = false;
  button.addEventListener("click", () => {
    const open = panel.hidden;
    panel.replaceChildren();
    if (open) {
      const frame = document.createElement("iframe");
      frame.src = button.dataset.url;
      frame.title = button.dataset.title;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allow = "fullscreen; autoplay; picture-in-picture; encrypted-media";
      frame.allowFullscreen = true;
      frame.className = button.dataset.remoteReader === "book" ? "verg-book-frame" : "verg-film-frame";
      panel.append(frame);
    }
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? readerCloseLabel : initialLabel;
  });
}
