#!/usr/bin/env python3
"""Generate a deterministic, offline-search index from the actual documentation HTML.

No external dependencies. Only local public page content is read. Headings, existing
fragment IDs and associated text are collected; the browser never sends search queries.
"""
from __future__ import annotations

import json
import re
import unicodedata
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets/js/search-index.js"
HEADING_TAGS = {"h1", "h2", "h3", "h4"}
VOID = {"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}
OMIT_TAGS = {"script", "style", "noscript", "nav", "footer", "header"}
OMIT_CLASSES = {"sidebar", "heading-anchor", "code-toolbar"}
JA_CLASSES = {"i18n-ja", "i18n-ja-inline"}
EN_CLASSES = {"i18n-en", "i18n-en-inline"}


def compact(value: str) -> str:
    return " ".join(value.split())


def slug(value: str) -> str:
    # Matches the JS headingId algorithm, including Japanese characters.
    value = unicodedata.normalize("NFKC", compact(value)).lower()
    chars = [c if c == "_" or c == "-" or unicodedata.category(c)[0] in "LN" else " " for c in value]
    return re.sub(r" +", "-", "".join(chars)).strip("-")[:110] or "section"


class Document(HTMLParser):
    def __init__(self, path: Path) -> None:
        super().__init__(convert_charrefs=True)
        self.path = path
        self.stack: list[tuple[str, dict[str, str]]] = []
        self.all_ids: set[str] = set()
        self.records: list[dict[str, str]] = []
        self.page_title = ""
        self.in_heading: dict[str, str] | None = None
        self.active: dict[str, str] | None = None
        self.first_section_heading: set[str] = set()

    def inside(self, tag: str) -> bool:
        return any(t == tag for t, _ in self.stack)

    def omitted(self) -> bool:
        return any(t in OMIT_TAGS or OMIT_CLASSES.intersection(a.get("class", "").split())
                   for t, a in self.stack)

    def variants(self) -> list[str]:
        """Collect language-specific content, plus untranslated text in both variants.

        If nested markup specifies conflicting languages it is hidden in both modes.
        The mixed raw text is retained separately for matching and stable anchor generation.
        """
        ja = any(JA_CLASSES.intersection(a.get("class", "").split()) for _, a in self.stack)
        en = any(EN_CLASSES.intersection(a.get("class", "").split()) for _, a in self.stack)
        return [] if ja and en else ["ja"] if ja else ["en"] if en else ["ja", "en"]

    @staticmethod
    def record(anchor: str = "") -> dict[str, str]:
        return {"heading": "", "heading_ja": "", "heading_en": "", "text": "",
                "text_ja": "", "text_en": "", "anchor": anchor}

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key: value or "" for key, value in attrs}
        if "id" in values:
            self.all_ids.add(values["id"])
        if tag not in VOID:
            self.stack.append((tag, values))
        if not self.inside("main") or self.omitted():
            return
        if tag in HEADING_TAGS:
            inherited = ""
            for ancestor, data in reversed(self.stack[:-1]):
                if ancestor in {"section", "article"} and data.get("id"):
                    inherited = data["id"]
                    break
            if inherited in self.first_section_heading:
                inherited = ""
            elif inherited:
                self.first_section_heading.add(inherited)
            record = self.record(values.get("id") or inherited)
            self.records.append(record)
            self.in_heading = record
            self.active = record

    def handle_endtag(self, tag: str) -> None:
        if tag in HEADING_TAGS:
            self.in_heading = None
        # Be tolerant of ordinary HTML omitted closing tags.
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data: str) -> None:
        if self.inside("title"):
            self.page_title += data
        if not self.inside("main") or self.omitted():
            return
        if self.in_heading is not None:
            self.in_heading["heading"] += data
            for language in self.variants():
                self.in_heading[f"heading_{language}"] += data
        else:
            if self.active is None:
                self.active = self.record()
                self.records.append(self.active)
            self.active["text"] += data + " "
            for language in self.variants():
                self.active[f"text_{language}"] += data + " "

    def finish(self) -> list[dict[str, str]]:
        url = self.path.relative_to(ROOT).as_posix()
        title = compact(self.page_title) or url
        ids = self.all_ids.copy()
        records: list[dict[str, str]] = [{"url": url, "title": title, "heading": "", "heading_ja": "", "heading_en": "",
            "text": compact(" ".join(r["heading"] for r in self.records))[:3500],
            "text_ja": compact(" ".join(r["heading_ja"] or r["heading_en"] for r in self.records))[:3500],
            "text_en": compact(" ".join(r["heading_en"] or r["heading_ja"] for r in self.records))[:3500]}]
        for record in self.records:
            heading = compact(record["heading"])
            text = compact(record["text"])
            if not heading:
                if text:
                    records[0]["text"] = (records[0]["text"] + " " + text)[:3500]
                    for language in ("ja", "en"):
                        key = f"text_{language}"
                        records[0][key] = (records[0][key] + " " + compact(record[key]))[:3500]
                continue
            anchor = record["anchor"]
            # The progressive JS enhancement assigns the same ID when no HTML ID exists.
            if not anchor:
                base = slug(heading)
                anchor = base
                counter = 2
                while anchor in ids:
                    anchor = f"{base}-{counter}"
                    counter += 1
                ids.add(anchor)
            suffix = "#" + quote(anchor, safe="-_.~")
            records.append({"url": url + suffix, "title": title, "heading": heading,
                            "heading_ja": compact(record["heading_ja"]), "heading_en": compact(record["heading_en"]),
                            "text": text, "text_ja": compact(record["text_ja"]),
                            "text_en": compact(record["text_en"])})
        return records


def avoid_duplicate_translations(records: list[dict[str, str]]) -> list[dict[str, str]]:
    """Store Japanese/default text once, plus English only when actually different."""
    output = []
    for item in records:
        heading_ja = item.get("heading_ja") or item.get("heading_en") or item.get("heading", "")
        heading_en = item.get("heading_en") or heading_ja
        text_ja = item.get("text_ja") or item.get("text_en") or item.get("text", "")
        text_en = item.get("text_en") or text_ja
        if not heading_ja:
            # Page-level results need a title, not all repeated headings on that page.
            text_ja = text_ja[:350]
            text_en = text_en[:350]
        # Keep long tables searchable without duplicating whole sections. Break long text
        # into overlapped chunks; the browser later deduplicates hits by page/heading.
        stride, width = 2380, 2500
        chunk_count = 1 + max(0, (max(len(text_ja), len(text_en)) - width + stride - 1) // stride)
        for index in range(chunk_count):
            start = index * stride
            ja_chunk, en_chunk = text_ja[start:start + width], text_en[start:start + width]
            if not ja_chunk:
                ja_chunk = en_chunk
            if not en_chunk:
                en_chunk = ja_chunk
            compact_item = {"url":item["url"], "title":item["title"], "heading":heading_ja, "text":ja_chunk}
            if heading_en != heading_ja:
                compact_item["heading_en"] = heading_en
            if en_chunk != ja_chunk:
                compact_item["text_en"] = en_chunk
            output.append(compact_item)
    return output


def main() -> None:
    records: list[dict[str, str]] = []
    for path in [ROOT / "index.html", *sorted((ROOT / "pages").glob("*.html"))]:
        parser = Document(path)
        parser.feed(path.read_text(encoding="utf-8"))
        records.extend(parser.finish())
    records = avoid_duplicate_translations(records)
    # A JavaScript literal, not HTML interpolation. JSON escaping protects quote boundaries.
    # Also escape angle brackets explicitly (safe even if embedded in an HTML script later).
    data = json.dumps(records, ensure_ascii=False, separators=(",", ":"))
    data = data.replace("<", "\\u003c").replace(">", "\\u003e").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    OUT.write_text("// Generated by tools/build-search-index.py. Do not edit.\nwindow.HAJIMU_SEARCH_INDEX = " + data + ";\n", encoding="utf-8")
    print(f"{len(records)} search entries in {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
