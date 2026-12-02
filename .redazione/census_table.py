"""Render a comparison of the population bases used in the 1910 census."""
from html import escape


def number(value):
    return f"{value:,}".replace(",", " ")


def percentage(count, total):
    ratio = f"{100 * count / total:.1f}"
    return f'<span data-table-percent="{ratio}" translate="no">{ratio.replace(".", ",")}%</span>'


def render(table, chapter):
    residents = table["present"]
    foreigners = table["foreign"]
    citizens = residents - foreigners
    counts = [row["count"] for row in table["languages"]]
    if any(type(n) is not int or n < 0 for n in [residents, foreigners, *counts]):
        raise ValueError(f"Invalid census count in {chapter}")
    if not citizens or sum(counts) != citizens:
        raise ValueError(f"Census categories do not reconcile in {chapter}")

    identifier = "base-" + escape(chapter, quote=True)
    controls = []
    for key, title, size in (("present", "Tutti i presenti", residents),
                             ("citizens", "Cittadini classificati per lingua", citizens)):
        checked = " checked" if key == "present" else ""
        controls.append(
            f'<input class="census-{key}" type="radio" name="{identifier}" id="{identifier}-{key}"{checked}>'
            f'<label for="{identifier}-{key}"><span>{title}</span> <b>{number(size)}</b></label>'
        )
    rows = []
    for entry in table["languages"]:
        count = entry["count"]
        rows.append(f'<tr><th scope="row">{escape(entry["label"]["it"])}</th><td>{number(count)}</td>'
                    f'<td class="share-present">{percentage(count, residents)}</td>'
                    f'<td class="share-citizens">{percentage(count, citizens)}</td></tr>')
    rows.append(f'<tr class="foreign-count"><th scope="row">Cittadini stranieri</th><td>{number(foreigners)}</td>'
                f'<td class="share-present">{percentage(foreigners, residents)}</td>'
                '<td class="share-citizens"><span aria-label="Fuori da questa base di calcolo">—</span></td></tr>')
    return ('<fieldset class="census-table"><legend>Su quale popolazione calcolare la quota?</legend>'
            + "".join(controls) + '<div class="census-figures"><table><caption>'
            + escape(table["caption"]["it"]) + '</caption><thead><tr>'
            '<th scope="col">Voce del censimento</th><th scope="col">Persone</th>'
            '<th scope="col" class="share-present">Sul totale dei presenti</th>'
            '<th scope="col" class="share-citizens">Sui cittadini classificati per lingua</th>'
            '</tr></thead><tbody>' + "".join(rows) + '</tbody></table></div></fieldset>')
