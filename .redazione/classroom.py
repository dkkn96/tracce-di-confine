"""Render the source-based lesson and seminar inside their respective study chapters."""
from html import escape


def txt(value):
    return escape(value["it"] if isinstance(value, dict) else str(value or ""))


def items(values):
    return "<ul>" + "".join("<li>" + txt(value) + "</li>" for value in values) + "</ul>"


def source_link(url, title):
    return f'<a href="{escape(url, quote=True)}">{txt(title)}</a>'


def worksheet(sheet, key):
    fields = "".join(f'<li>{txt(label)}</li>' for label in sheet["columns"])
    tasks = "".join(f'<li>{txt(task)}</li>' for task in sheet["tasks"])
    return (f'<div class="lesson-work"><h3>{txt(sheet["title"])}</h3><p>{txt(sheet["instructions"])}</p>'
            f'<ol class="worksheet-fields">{fields}</ol><ol>{tasks}</ol><p>{txt(sheet["exitTicket"])}</p>'
            f'<details><summary>Note per chi insegna</summary><p>{txt(key["timeline"])}</p>'
            f'{items(key["answers"])}<p>{txt(key["nextRecords"])}</p></details></div>')


def lesson(pack):
    cards = {card["id"]: card for card in pack["sourceCards"]}
    sources = []
    for key, card in cards.items():
        route = f'fonte-{escape(key, quote=True)}'
        source = source_link(card["url"], card.get("reference") or card["title"])
        sources.append(f'<article class="lesson-source" id="{route}"><h4>{txt(card["label"])} · {txt(card["title"])}</h4>'
                       f'<p><span>{txt(card["kind"])}</span> · <span>{txt(card["date"])}</span></p><p>{txt(card["evidence"])}</p><p>{txt(card["limit"])}</p>'
                       f'<p>{txt(card["prompt"])}</p>{source}</article>')
    stages = []
    for row in pack["runningOrder"]:
        refs = " · ".join(source_link("#fonte-" + key, cards[key]["label"]) for key in row.get("sourceIds", []))
        source_note = f'<small><span>Fonti</span> {refs}</small>' if refs else ""
        stages.append(f'<li><span class="lesson-minutes">{txt(row["minutes"])}</span><div><h4>{txt(row["phase"])}</h4>'
                      f'<p>{txt(row["action"])}</p>{source_note}</div></li>')
    tasks = "".join(f'<li><strong>{txt(row["title"])}</strong><p>{txt(row["prompt"])}</p></li>' for row in pack["studentTasks"])
    answers = items([card["answer"] for card in pack["teacherKey"]])
    return (f'<div class="lesson-work"><p class="lesson-question">{txt(pack["essentialQuestion"])}</p>'
            f'<p>{txt(pack["level"])}</p><h3>Preparare la lezione</h3>{items(pack["learningGoals"])}<p>{txt(pack["materials"])}</p>'
            f'<h3>La lezione in 50 minuti</h3><ol class="lesson-order">{"".join(stages)}</ol>'
            f'<h3>Carte fonte</h3>{"".join(sources)}<h3>Lavoro sulle fonti</h3><ol>{tasks}</ol>'
            f'<h3>Al termine della lezione</h3>{items(pack["exitTicket"])}'
            f'<details><summary>Note per chi insegna</summary>{answers}</details></div>')


def seminar(pack):
    study = pack["universityExtension"]
    comparisons = []
    for row in study["comparisonSources"]:
        source = source_link(row["url"], row["source"])
        comparisons.append(f'<li>{source}<p>{txt(row["question"])}</p></li>')
    related = "".join(f'<li>{source_link(row["url"], row["title"])}<p>{txt(row["detail"])}</p></li>' for row in study["relatedSources"])
    return (f'<div class="lesson-work"><h3>{txt(study["title"])}</h3><p>{txt(study["task"])}</p>'
            f'<ul>{"".join(comparisons)}</ul><h3>Questioni da verificare</h3>{items(study["openQuestions"])}'
            f'<ul>{related}</ul><p>{txt(pack["rightsAndAccess"])}</p></div>')
