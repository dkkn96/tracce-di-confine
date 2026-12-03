"use strict";

(() => {
  const triggers = document.querySelectorAll("a[data-local-photo]");
  const viewer = document.getElementById("plate-viewer");
  if (!triggers.length || !viewer || typeof viewer.showModal !== "function") return;

  const messages = {
    it: {
      close: "Chiudi", returnToReading: " e torna alla lettura", loading: "Caricamento dell’immagine integrale…",
      error: "Il caricamento dell’immagine è fallito.", direct: "Apri il file originale",
      help: "Dimensioni in pixel originali. Scorri in orizzontale o in verticale per esplorare la fotografia.",
      stage: "Fotografia alle dimensioni originali. Scorri in orizzontale o in verticale per esplorarla."
    },
    en: {
      close: "Close", returnToReading: " and return to reading", loading: "Loading the full image…",
      error: "The image failed to load.", direct: "Open the original file",
      help: "Original pixel dimensions. Scroll horizontally or vertically to explore the photograph.",
      stage: "Photograph at its original dimensions. Scroll horizontally or vertically to explore it."
    },
    sl: {
      close: "Zapri", returnToReading: " in se vrni k branju", loading: "Nalaganje celotne slike…",
      error: "Slike ni bilo mogoče naložiti.", direct: "Odprite izvirno datoteko",
      help: "Izvirne mere v slikovnih točkah. Za ogled fotografije se pomikajte vodoravno ali navpično.",
      stage: "Fotografija v izvirnih merah. Za ogled se pomikajte vodoravno ali navpično."
    }
  };
  const copy = messages[document.documentElement.lang] || messages.it;

  const title = viewer.querySelector("#plate-title");
  const close = viewer.querySelector(".viewer-close");
  const help = viewer.querySelector(".viewer-help");
  const zoom = viewer.querySelector(".viewer-zoom");
  const stage = viewer.querySelector(".viewer-stage");
  const image = stage?.querySelector("img");
  const status = viewer.querySelector(".viewer-status");
  const caption = viewer.querySelector(".viewer-caption");
  const places = viewer.querySelector(".viewer-places");
  const hotspots = viewer.querySelector(".map-hotspots");
  if (!title || !close || !help || !zoom || !stage || !image || !status || !caption) return;
  for (const link of triggers) {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-controls", viewer.id);
  }

  const initialStageLabel = stage.getAttribute("aria-label") || copy.stage;
  let trigger = null;
  let returnPoint = null;

  function setCloseLabel() {
    const text = [...close.childNodes].find(node => node.nodeType === Node.TEXT_NODE);
    if (text) text.nodeValue = copy.close;
    close.setAttribute("aria-label", copy.close + copy.returnToReading);
    close.querySelector(".sr-only")?.replaceChildren(document.createTextNode(copy.returnToReading));
  }

  function openPhoto(link, event) {
    const href = new URL(link.href, document.baseURI);
    if (href.origin !== location.origin || link.target || link.hasAttribute("download") || viewer.open) return;
    const clickedPoint = {x: window.scrollX, y: window.scrollY};

    try {
      viewer.showModal();
    } catch {
      return;
    }
    event.preventDefault();
    trigger = link;
    returnPoint = clickedPoint;
    document.documentElement.classList.add("dialog-open");
    viewer.classList.remove("map-viewer");
    if (places) places.hidden = true;
    if (hotspots) hotspots.hidden = true;

    const figure = link.closest("figure");
    const thumbnail = link.querySelector("img");
    title.textContent = thumbnail?.alt || link.dataset.title || "";
    caption.replaceChildren(...[...(figure?.querySelector("figcaption")?.childNodes || [])].map(node => node.cloneNode(true)));
    image.alt = thumbnail?.alt || title.textContent;
    image.removeAttribute("width");
    image.removeAttribute("height");
    image.onload = () => {
      const width = image.naturalWidth;
      const height = image.naturalHeight;
      if (!width || !height) {
        image.onerror();
        return;
      }
      stage.style.setProperty("--plate-ratio", `${width} / ${height}`);
      stage.style.setProperty("--detail-width", `${width}px`);
      stage.style.setProperty("--detail-height", `${Math.min(height, Math.round(window.innerHeight * 0.58))}px`);
      stage.classList.add("is-detail");
      stage.setAttribute("aria-label", `${copy.stage} ${width} × ${height} px.`);
      stage.hidden = false;
      status.hidden = true;
      help.hidden = false;
      help.textContent = `${copy.help} ${width} × ${height} px.`;
      zoom.hidden = true;
    };
    image.onerror = () => {
      stage.hidden = true;
      const original = document.createElement("a");
      original.href = href.href;
      original.textContent = copy.direct;
      status.replaceChildren(copy.error + " ", original);
      status.hidden = false;
      help.hidden = true;
      zoom.hidden = true;
    };
    stage.hidden = true;
    stage.classList.remove("is-detail");
    help.textContent = copy.help;
    help.hidden = true;
    zoom.hidden = true;
    status.textContent = copy.loading;
    status.hidden = false;
    setCloseLabel();
    image.src = href.href;
    close.focus({preventScroll:true});
  }

  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[data-local-photo]");
    if (!link || (event.button !== 0 && event.detail !== 0) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    openPhoto(link, event);
  });

  close.addEventListener("click", () => {
    if (viewer.open) viewer.close();
  });

  viewer.addEventListener("keydown", event => {
    if (event.key !== "Tab" || !trigger) return;
    const controls = [...viewer.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]')]
      .filter(control => control.getClientRects().length > 0);
    const first = controls[0];
    const last = controls.at(-1);
    if (!first || (event.shiftKey ? document.activeElement !== first : document.activeElement !== last)) return;
    event.preventDefault();
    (event.shiftKey ? last : first).focus({preventScroll:true});
  });

  viewer.addEventListener("close", () => {
    if (!trigger) return;
    const lastTrigger = trigger;
    const point = returnPoint;
    trigger = null;
    returnPoint = null;
    image.onload = null;
    image.onerror = null;
    image.removeAttribute("src");
    image.removeAttribute("width");
    image.removeAttribute("height");
    title.textContent = "";
    caption.replaceChildren();
    status.textContent = "";
    status.hidden = true;
    help.hidden = true;
    zoom.hidden = false;
    stage.hidden = false;
    stage.classList.remove("is-detail");
    stage.removeAttribute("style");
    stage.setAttribute("aria-label", initialStageLabel);
    viewer.classList.remove("map-viewer");
    if (places) places.hidden = true;
    if (hotspots) hotspots.hidden = true;
    document.documentElement.classList.toggle("dialog-open", Boolean(document.getElementById("reference")?.open));
    requestAnimationFrame(() => {
      if (point) window.scrollTo(point.x, point.y);
      if (lastTrigger.isConnected) lastTrigger.focus({preventScroll:true});
      if (point) window.scrollTo(point.x, point.y);
    });
  });

  setCloseLabel();
})();
