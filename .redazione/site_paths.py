"""Discover the HTML pages belonging to one public atlas edition."""

import os
from pathlib import Path


def edition_pages(root: Path) -> list[Path]:
    pages = []
    for directory, children, files in os.walk(root):
        here = Path(directory)
        children[:] = [name for name in children if not name.startswith(".") and name not in {"tmp", "node_modules"}]
        if here == root:
            children[:] = [name for name in children if name not in {"en", "sl"}]
        if "index.html" in files:
            pages.append(here / "index.html")
    return sorted(pages)
