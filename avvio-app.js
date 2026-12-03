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
  const sharedMoment = mode === "page" && document.getElementById(location.hash.slice(1))?.matches(".film-moments li");
  const hasInitialRouteHash = Boolean(location.hash && location.hash !== "#contenuto" && !sharedMoment);
  const loaded = new Set();
  const pending = new Map();
  const preloaded = new Set();
  let corePromise = null;
  let fullPromise = null;
  let fullReady = false;
  let needsFreshDocument = false;

  const messages = {
    it: {
      error: "Alcune funzioni interattive non sono state caricate. Puoi riprovare.",
      retry: "Riprova",
      retrying: "Caricamento…",
      biography: "Apri la biografia completa"
    },
    en: {
      error: "Some interactive features could not be loaded. You can try again.",
      retry: "Try again",
      retrying: "Loading…",
      biography: "Open the full biography"
    },
    sl: {
      error: "Nekaterih interaktivnih funkcij ni bilo mogoče naložiti. Poskusite znova.",
      retry: "Poskusi znova",
      retrying: "Nalaganje…",
      biography: "Odpri celotno biografijo"
    }
  };

  function keyFor(source) {
    return new URL(source, document.baseURI).href;
  }

  function canPreload() {
    if (location.protocol === "file:") return false;
    const relList = document.createElement("link").relList;
    return Boolean(relList && typeof relList.supports === "function" && relList.supports("preload"));
  }

  function preloadMany(sources) {
    if (!canPreload()) return;
    for (const source of sources) {
      let url;
      try {
        url = new URL(source, document.baseURI);
      } catch {
        continue;
      }
      if (url.origin !== location.origin || loaded.has(url.href) || preloaded.has(url.href)) continue;
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "script";
      link.href = url.href;
      preloaded.add(url.href);
      document.head.append(link);
    }
  }

  function sameScriptURL(filename, key) {
    try {
      return new URL(filename, document.baseURI).href === key;
    } catch {
      return false;
    }
  }

  function loadOne(source) {
    const key = keyFor(source);
    if (loaded.has(key)) return Promise.resolve();
    if (pending.has(key)) return pending.get(key);

    const script = document.createElement("script");
    script.async = false;
    script.src = key;
    let executionError = null;

    const promise = new Promise((resolve, reject) => {
      const cleanup = () => {
        window.removeEventListener("error", onExecutionError, true);
        pending.delete(key);
      };
      const onExecutionError = event => {
        if (event.target !== window || !sameScriptURL(event.filename, key)) return;
        executionError = event.error || new Error(event.message || "Script execution failed: " + key);
      };
      const fail = error => {
        cleanup();
        reject(error);
      };

      window.addEventListener("error", onExecutionError, true);
      script.addEventListener("load", () => {
        window.setTimeout(() => {
          if (executionError) {
            // A classic script may have already created global lexical bindings.
            // Retrying it in the same document can fail before its first statement.
            needsFreshDocument = true;
            fail(executionError);
            return;
          }
          loaded.add(key);
          cleanup();
          resolve();
        }, 0);
      }, {once: true});
      script.addEventListener("error", () => {
        fail(new Error("Could not load " + key));
      }, {once: true});
    });

    pending.set(key, promise);
    document.head.append(script);
    return promise;
  }

  async function loadMany(sources) {
    const unique = [];
    const seen = new Set();
    for (const source of sources) {
      const key = keyFor(source);
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(source);
    }
    preloadMany(unique);
    for (const source of unique) await loadOne(source);
  }

  function sourceIs(source, filename) {
    try {
      return new URL(source, document.baseURI).pathname.endsWith("/" + filename);
    } catch {
      return false;
    }
  }

  function homeBootstrapSources() {
    const storiesIndex = coreSources.findIndex(source => sourceIs(source, "storie.js"));
    const baseSources = storiesIndex < 0 ? coreSources : coreSources.slice(0, storiesIndex);
    return [homeDataSource, ...baseSources].filter(Boolean);
  }

  function fullSourcesForDirectHome() {
    const sources = [...appSources];
    const homeMerge = coreSources.find(source => sourceIs(source, "avvio-home-merge.js"));
    if (homeMerge && !sources.some(source => keyFor(source) === keyFor(homeMerge))) {
      const laboratoryIndex = sources.findIndex(source => sourceIs(source, "laboratorio.js"));
      sources.splice(laboratoryIndex < 0 ? sources.length : laboratoryIndex, 0, homeMerge);
    }
    return sources;
  }

  function ensureCore() {
    if (mode !== "home") return Promise.resolve();
    if (corePromise) return corePromise;

    const sources = [homeDataSource, ...coreSources].filter(Boolean);
    corePromise = loadMany(sources).catch(error => {
      corePromise = null;
      throw error;
    });
    return corePromise;
  }

  function setFullLexicon() {
    if (fullLexicon) window.atlasEdition?.setTranslations(window.ATLAS_TRANSLATIONS);
  }

  function ensureFull() {
    if (fullReady) return Promise.resolve();
    if (fullPromise) return fullPromise;

    fullPromise = (async () => {
      const directHomeRoute = mode === "home" && hasInitialRouteHash;
      const bootstrap = directHomeRoute ? homeBootstrapSources() : [];
      if (mode === "home" && !directHomeRoute) await ensureCore();
      const fullSources = directHomeRoute ? fullSourcesForDirectHome() : appSources;
      const missing = fullSources.filter(source => !loaded.has(keyFor(source)));
      const sources = [
        ...bootstrap,
        fullLexicon,
        ...missing,
        mode === "home" ? refreshSource : ""
      ].filter(Boolean);
      preloadMany(sources);

      if (directHomeRoute) await loadMany(bootstrap);
      if (fullLexicon) {
        await loadOne(fullLexicon);
        setFullLexicon();
      }
      await loadMany(missing);
      if (mode === "home" && refreshSource) await loadOne(refreshSource);
      fullReady = true;
    })().catch(error => {
      fullPromise = null;
      throw error;
    });
    return fullPromise;
  }

  function languageMessages() {
    const language = (document.documentElement.lang || "it").toLowerCase().split("-")[0];
    return messages[language] || messages.it;
  }

  function routeIdFrom(urlText) {
    try {
      const url = new URL(urlText, location.href);
      const match = /^#vite\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(url.hash);
      if (!match) return null;
      const id = match[1];
      if (id === "golfo" || id === "istria-quarnaro") return null;
      const profiles = window.ATLAS_HOME_DATA?.people;
      return profiles && Object.hasOwn(profiles, id) ? id : null;
    } catch {
      return null;
    }
  }

  function biographyURL(id) {
    const language = (document.documentElement.lang || "it").toLowerCase().split("-")[0];
    const prefix = language === "en" || language === "sl" ? language + "/" : "";
    const root = new URL(".", loader.src || document.baseURI);
    return new URL(prefix + "persone/" + id + "/index.html", root).href;
  }

  function reportFailure(error, requestedURL, retry) {
    const requested = new URL(requestedURL || location.href, location.href).href;
    console.error("The atlas could not finish loading this route.", error);

    const previous = document.querySelector(".app-load-error");
    if (previous) previous.remove();

    const copy = languageMessages();
    const panel = document.createElement("section");
    panel.className = "app-load-error";
    panel.tabIndex = -1;
    panel.setAttribute("aria-labelledby", "app-load-error-message");

    const message = document.createElement("p");
    message.id = "app-load-error-message";
    message.setAttribute("role", "alert");
    message.textContent = copy.error;
    panel.append(message);

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "button primary";
    retryButton.textContent = copy.retry;
    retryButton.addEventListener("click", async () => {
      retryButton.disabled = true;
      panel.setAttribute("aria-busy", "true");
      retryButton.textContent = copy.retrying;
      try {
        if (needsFreshDocument) {
          const destination = new URL(requested);
          if (destination.href !== location.href) location.hash = destination.hash;
          location.reload();
          return;
        }
        await retry();
        panel.remove();
      } catch (nextError) {
        reportFailure(nextError, requested, retry);
        document.querySelector(".app-load-error")?.focus();
      }
    });
    panel.append(retryButton);

    const id = routeIdFrom(requested);
    if (id) {
      const biography = document.createElement("a");
      biography.className = "button outline";
      biography.href = biographyURL(id);
      biography.textContent = copy.biography;
      panel.append(biography);
    }

    const main = document.querySelector("main");
    const parent = main?.parentNode || document.body;
    parent.insertBefore(panel, main || parent.firstChild);
    panel.focus();
  }

  function dispatchHashChange(oldURL, newURL) {
    window.dispatchEvent(new HashChangeEvent("hashchange", {oldURL, newURL}));
  }

  function resumeRequestedURL(requestedURL) {
    const target = new URL(requestedURL, location.href);
    if (target.href === location.href) return;
    if (target.origin === location.origin && target.pathname === location.pathname && target.search === location.search) {
      const oldURL = location.href;
      if (target.hash === location.hash) dispatchHashChange(oldURL, target.href);
      else location.hash = target.hash.slice(1);
    } else {
      location.href = target.href;
    }
  }

  function onHomeHashChange(event) {
    if (mode !== "home" || fullReady) return;
    let target;
    try {
      target = new URL(event.newURL, location.href);
    } catch {
      return;
    }
    if (target.hash === "#contenuto") return;

    event.stopImmediatePropagation();
    const attempt = () => ensureFull().then(() => {
      if (location.href !== target.href) {
        if (location.pathname === target.pathname && location.search === target.search) {
          location.hash = target.hash.slice(1);
        } else {
          location.href = target.href;
        }
      } else {
        dispatchHashChange(event.oldURL, event.newURL);
      }
    });
    attempt().catch(error => reportFailure(error, target.href, attempt));
  }

  function activateHomeTarget(target, oldURL) {
    if (target.origin !== location.origin || target.pathname !== location.pathname || target.search !== location.search) {
      location.href = target.href;
    } else if (target.hash === location.hash) {
      dispatchHashChange(oldURL, location.href);
    } else {
      location.hash = target.hash.slice(1);
    }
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
    const attempt = () => ensureFull().then(() => activateHomeTarget(target, oldURL));
    attempt().catch(error => reportFailure(error, target.href, attempt));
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
    const attempt = () => ensureFull().then(() => replayControl(control));
    attempt().catch(error => reportFailure(error, location.href, attempt));
  }

  if (mode === "home") {
    window.addEventListener("hashchange", onHomeHashChange, true);
    document.addEventListener("click", onHomeLink, true);
  } else if (mode === "page") {
    document.addEventListener("click", onPageControl, true);
  } else {
    return;
  }

  if (hasInitialRouteHash) {
    const requestedURL = location.href;
    const attempt = () => ensureFull().then(() => resumeRequestedURL(requestedURL));
    attempt().catch(error => reportFailure(error, requestedURL, attempt));
  } else if (mode === "home") {
    const attempt = () => ensureCore();
    attempt().catch(error => reportFailure(error, location.href, attempt));
  }
})();
