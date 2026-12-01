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

  for (const button of document.querySelectorAll("[data-youtube-player]")) {
    button.hidden = false;
    button.addEventListener("click", () => {
      const frame = button.closest("[data-player-frame]");
      const id = button.dataset.videoId;
      if (!frame || !/^[A-Za-z0-9_-]{11}$/.test(id || "")) return;
      const iframe = document.createElement("iframe");
      const params = new URLSearchParams({ autoplay: "1", playsinline: "1", rel: "0" });
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?${params}`;
      iframe.title = button.dataset.title || "Filmato da YouTube";
      iframe.loading = "lazy";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frame.querySelector(".film-thumb")?.remove();
      button.remove();
      frame.append(iframe);
      iframe.focus();
    });
  }
})();
