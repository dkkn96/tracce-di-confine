"use strict";

(() => {
  const loader = document.currentScript;
  if (!loader) return;
  const mode = loader.dataset.appMode;
  const appSources = JSON.parse(loader.dataset.appSrcs || "[]");
  const coreSources = JSON.parse(loader.dataset.appCore || "[]");
  const homeDataSource = loader.dataset.appHomeData || "";
  const refreshSource = loader.dataset.appRefresh || "";
  const fullLexicon = loader.dataset.appLexicon || "";
  const loaded = new Set();
  const pending = new Map();
  let corePromise = null;
  let fullPromise = null;
  let fullReady = false;

  function keyFor(source) {
    return new URL(source, document.baseURI).href;
  }

  function loadOne(source) {
    const key = keyFor(source);
    if (loaded.has(key)) return Promise.resolve();
    if (pending.has(key)) return pending.get(key);
    const script = document.createElement("script");
    script.async = false;
    script.src = source;
    const promise = new Promise((resolve, reject) => {
      script.addEventListener("load", () => {
        loaded.add(key);
        pending.delete(key);
        resolve();
      }, {once:true});
      script.addEventListener("error", () => {
        pending.delete(key);
        reject(new Error("Could not load " + key));
      }, {once:true});
    });
    pending.set(key, promise);
    document.head.append(script);
    return promise;
  }

  function loadMany(sources) {
    return Promise.all(sources.map(loadOne));
  }

  function setFullLexicon() {
    if (fullLexicon) window.atlasEdition?.setTranslations(window.ATLAS_TRANSLATIONS);
  }

  async function ensureFull() {
    if (fullReady) return;
    if (fullPromise) return fullPromise;
    fullPromise = (async () => {
      if (mode === "home" && corePromise) await corePromise;
      if (fullLexicon) {
        await loadOne(fullLexicon);
        setFullLexicon();
      }
      let missing = appSources;
      if (mode === "home" && corePromise) {
        const alreadyLoaded = new Set(coreSources.map(keyFor));
        missing = appSources.filter(source => !alreadyLoaded.has(keyFor(source)));
      }
      await loadMany(missing);
      if (mode === "home" && corePromise && refreshSource) await loadOne(refreshSource);
      fullReady = true;
    })();
    try {
      await fullPromise;
    } catch (error) {
      fullPromise = null;
      throw error;
    }
  }

  function reportFailure(error) {
    console.error("The atlas could not finish loading this route.", error);
  }

  function dispatchHashChange(oldURL, newURL) {
    window.dispatchEvent(new HashChangeEvent("hashchange", {oldURL, newURL}));
  }

  function onHomeHashChange(event) {
    if (mode !== "home" || fullReady || new URL(event.newURL).hash === "#contenuto") return;
    event.stopImmediatePropagation();
    ensureFull().then(() => dispatchHashChange(event.oldURL, event.newURL)).catch(reportFailure);
  }

  function onHomeLink(event) {
    if (mode !== "home" || fullReady || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.classList.contains("skip") || link.getAttribute("href") === "#contenuto") return;
    const target = new URL(link.getAttribute("href"), document.baseURI);
    if (target.pathname !== location.pathname || target.search !== location.search) return;
    event.preventDefault();
    const oldURL = location.href;
    ensureFull().then(() => {
      if (target.pathname !== location.pathname) {
        location.href = target.href;
      } else if (target.hash === location.hash) {
        dispatchHashChange(oldURL, location.href);
      } else {
        location.hash = target.hash.slice(1);
      }
    }).catch(reportFailure);
  }

  function replayControl(control) {
    if (control.isConnected) {
      control.click();
      return;
    }
    for (const attribute of ["data-reference", "data-open-plate", "data-player",
      "data-film-chapter", "data-person-folio", "data-share-story", "data-select-plate"]) {
      if (!control.hasAttribute(attribute)) continue;
      const value = CSS.escape(control.getAttribute(attribute));
      const replacement = document.querySelector(`[${attribute}="${value}"]`);
      if (replacement) replacement.click();
      return;
    }
  }

  function onPageControl(event) {
    if (mode !== "page" || fullReady) return;
    const control = event.target.closest("[data-reference], [data-open-plate], [data-player], " +
      "[data-film-chapter], [data-person-folio], [data-share-story], [data-select-plate]");
    if (!control) return;
    event.preventDefault();
    ensureFull().then(() => replayControl(control)).catch(reportFailure);
  }

  if (mode === "home") {
    window.addEventListener("hashchange", onHomeHashChange, true);
    document.addEventListener("click", onHomeLink, true);
  } else if (mode === "page") {
    document.addEventListener("click", onPageControl, true);
  } else {
    return;
  }

  const hasRouteHash = Boolean(location.hash && location.hash !== "#contenuto");
  if (hasRouteHash) {
    ensureFull().catch(reportFailure);
  } else if (mode === "home") {
    corePromise = loadOne(homeDataSource).then(() => loadMany(coreSources));
    corePromise.catch(reportFailure);
  }
})();
