// The published Italian home is also the source for the three static editions.
export function expandAppScripts(html) {
  return html.replace(/<script\b[^>]*\bdata-app-srcs="([^"]*)"[^>]*><\/script>/giu, (tag, encoded) => {
    const sources = JSON.parse(encoded.replace(/&quot;/gu, '"').replace(/&amp;/gu, '&'));
    return sources.map(src => {
      if (!/^[\w./-]+\.js(?:\?v=[\da-f]+)?$/u.test(src)) throw new Error("Invalid atlas script in published home");
      return `<script defer src="${src}"></script>`;
    }).join("\n");
  });
}
