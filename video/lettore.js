(() => {
  const filter = document.querySelector("[data-category-filter]");
  if (filter) {
    const select = filter.querySelector("select");
    const status = filter.querySelector("[role=status]");
    const cards = [...document.querySelectorAll("[data-film-card]")];
    const themes = [...document.querySelectorAll("[data-film-theme]")];
    const applyFilter = () => {
      const selected = select.value;
      let visible = 0;
      for (const card of cards) {
        const show = !selected || card.dataset.category === selected;
        card.hidden = !show;
        if (show) visible++;
      }
      for (const theme of themes) {
        theme.hidden = !theme.querySelector("[data-film-card]:not([hidden])");
      }
      status.textContent = selected
        ? `${visible} ${visible === 1 ? "filmato" : "filmati"} di tipo ${selected}.`
        : `${visible} ${visible === 1 ? "filmato" : "filmati"} di tutti i tipi.`;
    };
    select.addEventListener("change", applyFilter);
    filter.hidden = false;
    document.querySelector(".topic-index").hidden = true;
    applyFilter();
  }

  const lang = document.documentElement.lang;
  const labels = {
    it:{found:"Passaggi trovati",empty:"Nessun passaggio corrisponde alla ricerca.",from:"Riproduci da"},
    en:{found:"Matching passages",empty:"No passages match your search.",from:"Play from"},
    sl:{found:"Število najdenih odlomkov",empty:"Noben odlomek ne ustreza iskanju.",from:"Predvajaj od"}
  }[lang];
  const search = document.querySelector("[data-moment-search]");
  if (search) {
    const index = search.closest("details");
    const openLinkedIndex = () => {
      if (index && location.hash === "#" + index.id) index.open = true;
    };
    openLinkedIndex();
    window.addEventListener("hashchange",openLinkedIndex);
    const input = search.querySelector("input");
    const status = search.querySelector("[role=status]");
    const fold = value => value.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().trim();
    const groups = [...document.querySelectorAll("[data-moment-group]")].map(node=>({
      node, heading:node.querySelector("h3").textContent,
      rows:[...node.querySelectorAll("[data-film-moment]")]
    }));
    function filterMoments() {
      const queries = (window.atlasEdition?.searchForms(input.value) || [input.value])
        .map(form=>fold(form).split(/\s+/u).filter(Boolean));
      let found = 0;
      for (const group of groups) {
        let visible = 0;
        for (const row of group.rows) {
          const text = fold(group.heading + " " + row.textContent);
          row.hidden = !queries.some(words=>words.every(word=>text.includes(word)));
          if (!row.hidden) visible++;
        }
        group.node.hidden = visible === 0;
        found += visible;
      }
      status.textContent = found ? labels.found + " · " + found : labels.empty;
    }
    search.hidden = false;
    input.addEventListener("input",filterMoments);
    filterMoments();
  }

  for (const button of document.querySelectorAll("[data-youtube-player]")) {
    const frame = button.closest("[data-player-frame]");
    const id = button.dataset.videoId;
    if (!frame || !/^[A-Za-z0-9_-]{11}$/.test(id || "")) continue;
    const jumps = [...document.querySelectorAll("[data-play-from]")];
    const original = document.querySelector("[data-watch-original]");
    let selected = jumps.find(link => link.dataset.playFrom === new URLSearchParams(location.search).get("t"));
    let iframe;
    function select(link) {
      selected = link;
      for (const jump of jumps) {
        if (jump === link) jump.setAttribute("aria-current","time");
        else jump.removeAttribute("aria-current");
      }
      if (original) original.href = link.href;
      button.textContent = labels.from + " " + link.querySelector("time").textContent;
    }
    function play(moveFocus) {
      const params = new URLSearchParams({autoplay:"1",playsinline:"1",rel:"0"});
      if (selected) params.set("start",selected.dataset.playFrom);
      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.title = button.dataset.title;
        iframe.allow = "autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
      }
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?" + params;
      if (!iframe.isConnected) frame.replaceChildren(iframe);
      if (moveFocus) {
        frame.tabIndex = -1;
        frame.focus({preventScroll:true});
      }
    }
    for (const link of jumps) link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      select(link);
      const url = new URL(location.href);
      url.searchParams.set("t",link.dataset.playFrom);
      url.hash = "passaggio-" + link.dataset.playFrom;
      if (location.protocol !== "file:") history.replaceState(null,"",url);
      window.atlasEdition?.updateSwitch();
      play(event.detail === 0);
      const bounds = frame.getBoundingClientRect();
      if (bounds.top < 0 || bounds.bottom > innerHeight) {
        frame.scrollIntoView({block:"center",behavior:"instant"});
      }
    });
    if (selected) select(selected);
    button.hidden = false;
    button.addEventListener("click",event=>play(event.detail === 0));
  }
})();
