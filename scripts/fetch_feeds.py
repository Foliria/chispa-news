#!/usr/bin/env python3
"""
fetch_feeds.py — Agregador RSS ético con verificación cruzada (mínimo 2 medios).

Reglas editoriales estrictas:
1. PROHIBIDO inventar información: conserva únicamente titular, enlace, fecha y
   fragmento textual tal como los publica cada medio.
2. PROHIBIDO promover notas de un solo medio: solo escribe en
   data/verified_inbox.json las historias confirmadas por al menos
   MIN_INDEPENDENT_OUTLETS medios con distinto `outletGroup` (evita que dos
   secciones del mismo periódico cuenten como confirmación doble).
3. Las notas de un solo medio quedan en cuarentena en
   data/unverified_candidates.json con `"publishable": false`.

Uso:
    python3 scripts/fetch_feeds.py
"""

from __future__ import annotations

import html
import json
import re
import ssl
import sys
import unicodedata
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES_FILE = ROOT / "data" / "sources.json"
VERIFIED_FILE = ROOT / "data" / "verified_inbox.json"
UNVERIFIED_FILE = ROOT / "data" / "unverified_candidates.json"

MAX_ITEMS_PER_FEED = 20
DEFAULT_MIN_OUTLETS = 2
USER_AGENT = "Mozilla/5.0 (compatible; ChispaNewsVerifier/1.0; +https://github.com/Foliria/chispa-news)"

# Palabras vacías en ES / EN / PT / FR para evitar falsos positivos al comparar titulares.
STOPWORDS = {
    # EN
    "the", "and", "for", "with", "from", "into", "over", "after", "about", "that", "this",
    "have", "has", "had", "was", "were", "will", "would", "could", "should", "what", "when",
    "where", "which", "while", "how", "why", "who", "its", "his", "her", "their", "our",
    "your", "more", "most", "new", "says", "said", "show", "shows", "year", "years", "best",
    "first", "last", "next", "make", "makes", "out", "off", "not", "but", "you", "all",
    "now", "day", "days", "week", "just", "than", "one", "two", "being", "been", "are",
    # ES
    "los", "las", "del", "por", "para", "con", "sin", "sobre", "entre", "desde", "hasta",
    "como", "pero", "mas", "más", "que", "qué", "una", "uno", "unos", "unas", "este", "esta",
    "estos", "estas", "ese", "esa", "sus", "fue", "fueron", "son", "esta", "está", "han",
    "habia", "había", "ser", "año", "años", "tras", "nuevo", "nueva", "mejor", "todo",
    # PT
    "com", "sem", "uma", "uns", "umas", "dos", "das", "pelo", "pela", "para", "sobre",
    "mais", "mas", "como", "que", "nao", "não", "sao", "são", "foi", "tem", "ano", "anos",
    "apos", "após", "novo", "nova", "entre", "seus", "suas", "isso", "esse", "essa",
    # FR
    "les", "des", "une", "pour", "par", "avec", "sans", "dans", "sur", "sous", "entre",
    "mais", "plus", "comme", "que", "qui", "quoi", "est", "sont", "ont", "aux", "ces",
    "ses", "son", "ete", "été", "ans", "nouveau", "nouvelle", "apres", "après",
}


def strip_html(raw: str) -> str:
    text = re.sub(r"<[^>]+>", " ", raw or "")
    text = html.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def normalize_ascii(text: str) -> str:
    nfkd = unicodedata.normalize("NFKD", text or "")
    return "".join(ch for ch in nfkd if not unicodedata.combining(ch)).lower()


def tokenize(title: str) -> tuple[set[str], set[str]]:
    """Devuelve (tokens_significativos, entidades_fuertes) sin inventar ni traducir."""
    raw_words = re.findall(r"[^\W_]+", title or "", flags=re.UNICODE)
    tokens: set[str] = set()
    entities: set[str] = set()

    for idx, word in enumerate(raw_words):
        norm = normalize_ascii(word)
        if len(norm) < 3 or norm in STOPWORDS:
            continue
        tokens.add(norm)
        # Considera nombres propios (mayúscula interna o fuera de posición inicial) y años/cifras
        if word.isdigit() and len(word) >= 4:
            entities.add(norm)
        elif idx > 0 and word[0].isupper():
            entities.add(norm)

    return tokens, entities


def fetch_xml(url: str, timeout: int = 12) -> bytes:
    ctx = ssl.create_default_context()
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
        return resp.read()


def parse_feed(xml_bytes: bytes, source: dict) -> list[dict]:
    items: list[dict] = []
    root = ET.fromstring(xml_bytes)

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
        clean_summary = strip_html(summary)[:320]
        if not clean_title or not clean_link:
            continue

        tokens, entities = tokenize(clean_title)
        items.append(
            {
                "title": clean_title,
                "sourceUrl": clean_link,
                "snippet": clean_summary,
                "publishedRaw": pub_date.strip(),
                "sourceName": source["name"],
                "outletGroup": source.get("outletGroup", source["name"].lower()),
                "category": source["category"],
                "sourceLang": source.get("lang", "en"),
                "fetchedAt": datetime.now(timezone.utc).isoformat(),
                "_tokens": tokens,
                "_entities": entities,
            }
        )
    return items


def are_same_story(a: dict, b: dict) -> bool:
    """Criterio conservador para confirmar si dos medios distintos hablan del mismo hecho."""
    if a["outletGroup"] == b["outletGroup"]:
        return False

    ta, tb = a["_tokens"], b["_tokens"]
    if not ta or not tb:
        return False

    shared = ta & tb
    if len(shared) < 3:
        return False

    jaccard = len(shared) / len(ta | tb)
    shared_entities = a["_entities"] & b["_entities"]

    # Requiere al menos 3 palabras significativas comunes + similitud sólida o 2 nombres propios comunes.
    return jaccard >= 0.32 or (len(shared) >= 4 and len(shared_entities) >= 2)


def cluster_items(items: list[dict]) -> list[list[dict]]:
    parent = list(range(len(items)))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(x: int, y: int) -> None:
        rx, ry = find(x), find(y)
        if rx != ry:
            parent[ry] = rx

    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if are_same_story(items[i], items[j]):
                union(i, j)

    groups: dict[int, list[dict]] = defaultdict(list)
    for idx, item in enumerate(items):
        groups[find(idx)].append(item)
    return list(groups.values())


def public_item(item: dict) -> dict:
    return {k: v for k, v in item.items() if not k.startswith("_")}


def main() -> int:
    if not SOURCES_FILE.exists():
        print(f"Missing {SOURCES_FILE}", file=sys.stderr)
        return 1

    config = json.loads(SOURCES_FILE.read_text(encoding="utf-8"))
    sources = config.get("feeds", [])
    min_outlets = int(config.get("policy", {}).get("minIndependentOutlets", DEFAULT_MIN_OUTLETS))

    all_items: list[dict] = []
    seen_urls: set[str] = set()
    ok_feeds = 0
    warn_feeds = 0

    for src in sources:
        url = src.get("url")
        name = src.get("name", url)
        try:
            xml_bytes = fetch_xml(url)
            parsed = parse_feed(xml_bytes, src)
            added = 0
            for item in parsed:
                if item["sourceUrl"] in seen_urls:
                    continue
                seen_urls.add(item["sourceUrl"])
                all_items.append(item)
                added += 1
            ok_feeds += 1
            print(f"[OK] {name}: {added} titulares")
        except (urllib.error.URLError, ET.ParseError, TimeoutError, OSError) as exc:
            warn_feeds += 1
            print(f"[WARN] {name}: {exc}", file=sys.stderr)

    clusters = cluster_items(all_items)
    verified: list[dict] = []
    unverified: list[dict] = []

    for cluster in clusters:
        unique_outlets = sorted({it["outletGroup"] for it in cluster})
        clean_sources = [public_item(it) for it in cluster]

        if len(unique_outlets) >= min_outlets:
            # Usa el titular textual del primer medio del clúster como etiqueta de referencia (sin inventar).
            categories = sorted({it["category"] for it in cluster})
            langs = sorted({it["sourceLang"] for it in cluster})
            verified.append(
                {
                    "status": "verified",
                    "publishable": True,
                    "independentOutletCount": len(unique_outlets),
                    "outletGroups": unique_outlets,
                    "categories": categories,
                    "languagesFound": langs,
                    "referenceTitle": clean_sources[0]["title"],
                    "sources": clean_sources,
                }
            )
        else:
            for item in clean_sources:
                item["publishable"] = False
                item["reason"] = f"Menos de {min_outlets} medios independientes confirmando este hecho"
                unverified.append(item)

    verified.sort(key=lambda c: (-c["independentOutletCount"], c["referenceTitle"]))
    now = datetime.now(timezone.utc).isoformat()

    verified_payload = {
        "updatedAt": now,
        "policy": {
            "minIndependentOutlets": min_outlets,
            "noInvention": True,
            "note": "SOLO contiene hechos confirmados por al menos 2 medios independientes (distinto outletGroup). Todo texto proviene literalmente de los RSS originales.",
        },
        "stats": {
            "feedsOk": ok_feeds,
            "feedsWarn": warn_feeds,
            "totalItemsScanned": len(all_items),
            "verifiedStoriesCount": len(verified),
            "quarantinedSingleSourceCount": len(unverified),
        },
        "verifiedStories": verified,
    }

    unverified_payload = {
        "updatedAt": now,
        "note": "CUARENTENA: notas con un solo medio confirmado. Prohibido publicarlas sin verificar una segunda fuente independiente.",
        "candidates": unverified,
    }

    VERIFIED_FILE.write_text(
        json.dumps(verified_payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    UNVERIFIED_FILE.write_text(
        json.dumps(unverified_payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    print(
        f"\nRESUMEN: {ok_feeds} feeds OK, {warn_feeds} con aviso | "
        f"{len(all_items)} titulares analizados | "
        f"{len(verified)} historias VERIFICADAS (>={min_outlets} medios distintos) | "
        f"{len(unverified)} en cuarentena (1 medio)."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
