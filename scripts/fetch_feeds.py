#!/usr/bin/env python3
"""
fetch_feeds.py — Agregador RSS ético sin dependencias externas para Chispa News.

Lee las fuentes configuradas en data/sources.json, extrae únicamente metadatos
públicos (titular, enlace original, fecha y un fragmento breve con atribución)
y guarda candidatos nuevos en data/inbox.json para revisarlos, resumirlos y
traducirlos antes de publicarlos en data/stories.json.

Uso:
    python3 scripts/fetch_feeds.py
"""

from __future__ import annotations

import html
import json
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES_FILE = ROOT / "data" / "sources.json"
STORIES_FILE = ROOT / "data" / "stories.json"
INBOX_FILE = ROOT / "data" / "inbox.json"
MAX_ITEMS_PER_FEED = 6
USER_AGENT = "ChispaNewsBot/1.0 (+https://github.com/Foliria/chispa-news)"


def strip_html(raw: str) -> str:
    text = re.sub(r"<[^>]+>", " ", raw or "")
    text = html.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def fetch_xml(url: str, timeout: int = 12) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def parse_feed(xml_bytes: bytes, source: dict) -> list[dict]:
    items: list[dict] = []
    root = ET.fromstring(xml_bytes)

    # Support RSS 2.0 (<item>) and Atom (<entry>)
    entries = root.findall(".//item")
    is_atom = False
    if not entries:
        entries = root.findall(".//{http://www.w3.org/2005/Atom}entry")
        is_atom = True

    for entry in entries[:MAX_ITEMS_PER_FEED]:
        if is_atom:
            title = entry.findtext("{http://www.w3.org/2005/Atom}title", default="")
            link_el = entry.find("{http://www.w3.org/2005/Atom}link")
            link = link_el.attrib.get("href", "") if link_el is not None else ""
            summary = (
                entry.findtext("{http://www.w3.org/2005/Atom}summary", default="")
                or entry.findtext("{http://www.w3.org/2005/Atom}content", default="")
            )
            pub_date = entry.findtext("{http://www.w3.org/2005/Atom}updated", default="")
        else:
            title = entry.findtext("title", default="")
            link = entry.findtext("link", default="")
            summary = entry.findtext("description", default="")
            pub_date = entry.findtext("pubDate", default="")

        clean_title = strip_html(title)
        clean_link = link.strip()
        clean_summary = strip_html(summary)[:260]
        if not clean_title or not clean_link:
            continue

        items.append(
            {
                "title": clean_title,
                "sourceUrl": clean_link,
                "snippet": clean_summary,
                "publishedRaw": pub_date.strip(),
                "sourceName": source["name"],
                "category": source["category"],
                "sourceLang": source.get("lang", "en"),
                "fetchedAt": datetime.now(timezone.utc).isoformat(),
            }
        )
    return items


def load_existing_urls() -> set[str]:
    urls: set[str] = set()
    for path in (STORIES_FILE, INBOX_FILE):
        if not path.exists():
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            continue
        for entry in data.get("stories", []) + data.get("candidates", []):
            url = entry.get("sourceUrl")
            if url:
                urls.add(url.strip())
    return urls


def main() -> int:
    if not SOURCES_FILE.exists():
        print(f"Missing {SOURCES_FILE}", file=sys.stderr)
        return 1

    sources = json.loads(SOURCES_FILE.read_text(encoding="utf-8")).get("feeds", [])
    existing_urls = load_existing_urls()
    new_candidates: list[dict] = []

    for src in sources:
        url = src.get("url")
        name = src.get("name", url)
        try:
            xml_bytes = fetch_xml(url)
            parsed = parse_feed(xml_bytes, src)
            added = 0
            for item in parsed:
                if item["sourceUrl"] in existing_urls:
                    continue
                existing_urls.add(item["sourceUrl"])
                new_candidates.append(item)
                added += 1
            print(f"[OK] {name}: {added} nuevas")
        except (urllib.error.URLError, ET.ParseError, TimeoutError) as exc:
            print(f"[WARN] {name}: {exc}", file=sys.stderr)

    existing_candidates: list[dict] = []
    if INBOX_FILE.exists():
        try:
            existing_candidates = json.loads(INBOX_FILE.read_text(encoding="utf-8")).get(
                "candidates", []
            )
        except Exception:
            existing_candidates = []

    merged = (new_candidates + existing_candidates)[:60]
    payload = {
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "note": "Candidatos recolectados vía RSS público para revisión editorial, resumen propio y traducción antes de publicarlos en data/stories.json.",
        "candidates": merged,
    }
    INBOX_FILE.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Total en data/inbox.json: {len(merged)} ({len(new_candidates)} recién agregadas)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
