#!/usr/bin/env python3
"""
fetch_feeds.py — Agregador RSS ético con verificación cruzada (mínimo 2 medios).

Reglas editoriales estrictas:
1. PROHIBIDO inventar información: conserva únicamente titular, enlace, fecha,
   imagen (solo si el propio RSS la provee) y fragmento textual literal.
2. PROHIBIDO promover notas de un solo medio: solo escribe en
   data/verified_inbox.json las historias confirmadas por al menos
   MIN_INDEPENDENT_OUTLETS medios con distinto `outletGroup`.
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
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES_FILE = ROOT / "data" / "sources.json"
VERIFIED_FILE = ROOT / "data" / "verified_inbox.json"
UNVERIFIED_FILE = ROOT / "data" / "unverified_candidates.json"

MAX_ITEMS_PER_FEED = 25
DEFAULT_MIN_OUTLETS = 2
USER_AGENT = "Mozilla/5.0 (compatible; ChispaNewsVerifier/1.0; +https://github.com/Foliria/chispa-news)"

# XML namespaces commonly used for real RSS media thumbnails
NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "media": "http://search.yahoo.com/mrss/",
    "content": "http://purl.org/rss/1.0/modules/content/",
}

# Palabras vacías y términos demasiado genéricos de prensa/listas para evitar falsos positivos.
STOPWORDS = {
    # EN
    "the", "and", "for", "with", "from", "into", "over", "after", "about", "that", "this",
    "have", "has", "had", "was", "were", "will", "would", "could", "should", "what", "when",
    "where", "which", "while", "how", "why", "who", "its", "his", "her", "their", "our",
    "your", "more", "most", "new", "says", "said", "show", "shows", "year", "years", "best",
    "first", "last", "next", "make", "makes", "out", "off", "not", "but", "you", "all",
    "now", "day", "days", "week", "just", "than", "one", "two", "being", "been", "are",
    "top", "list", "lists", "news", "world", "story", "stories", "live", "video", "watch",
    "review", "guide", "chart", "charts", "billboard", "holiday", "holidays", "christmas",
    "song", "songs", "music", "album", "albums", "movie", "movies", "film", "films",
    "series", "season", "episode", "actor", "actress", "star", "stars", "dies", "died",
    "dead", "death", "deaths", "notable", "record", "records", "global", "streaming",
    "report", "reports", "announces", "announce", "official", "release", "releases",
    "2024", "2025", "2026", "2027", "jan", "feb", "mar", "apr", "may", "jun", "jul",
    "aug", "sep", "oct", "nov", "dec", "hot", "week", "ahead", "inside", "look",
    "praises", "sets", "debut", "debuts", "premiere", "box", "office", "million",
    # ES
    "los", "las", "del", "por", "para", "con", "sin", "sobre", "entre", "desde", "hasta",
    "como", "pero", "mas", "que", "una", "uno", "unos", "unas", "este", "esta", "estos",
    "estas", "ese", "esa", "sus", "fue", "fueron", "son", "han", "habia", "ser", "ano",
    "anos", "tras", "nuevo", "nueva", "mejor", "todo", "todos", "todas", "muere", "murió",
    "estreno", "serie", "pelicula", "cine", "musica", "navidad", "historia", "mundo",
    # PT
    "com", "sem", "uma", "uns", "umas", "dos", "das", "pelo", "pela", "mais", "nao",
    "sao", "foi", "tem", "apos", "novo", "nova", "entre", "seus", "suas", "isso", "esse",
    "essa", "morre", "aos", "filme", "serie", "musica", "natal", "mundo",
    # FR
    "les", "des", "une", "pour", "par", "avec", "sans", "dans", "sur", "sous", "entre",
    "mais", "plus", "comme", "qui", "quoi", "est", "sont", "ont", "aux", "ces", "ses",
    "son", "ete", "ans", "nouveau", "nouvelle", "apres", "film", "films", "serie", "noel",
    "semaine", "monde", "culture",
}


def strip_html(raw: str) -> str:
    text = re.sub(r"<[^>]+>", " ", raw or "")
    text = html.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def clean_url(url: str) -> str:
    """Limpia redirecciones de RSS (ej. Folha redir.folha.com.br/...*https://...)."""
    u = (url or "").strip()
    if "*https://" in u:
        return "https://" + u.split("*https://", 1)[1]
    if "*http://" in u:
        return "http://" + u.split("*http://", 1)[1]
    return u


def normalize_ascii(text: str) -> str:
    nfkd = unicodedata.normalize("NFKD", text or "")
    return "".join(ch for ch in nfkd if not unicodedata.combining(ch)).lower()


def tokenize(title: str) -> tuple[set[str], set[str]]:
    """Devuelve (tokens_significativos, entidades_fuertes)."""
    raw_words = re.findall(r"[^\W_]+", title or "", flags=re.UNICODE)
    tokens: set[str] = set()
    entities: set[str] = set()

    for idx, word in enumerate(raw_words):
        norm = normalize_ascii(word)
        if len(norm) < 3 or norm in STOPWORDS:
            continue
        tokens.add(norm)
        if idx > 0 and word[0].isupper() and len(norm) >= 4:
            entities.add(norm)
        elif word[0].isupper() and len(norm) >= 5 and idx == 0:
            # Solo incluye primera palabra si parece nombre propio largo
            entities.add(norm)

    return tokens, entities


def parse_iso_date(raw: str) -> str:
    raw = (raw or "").strip()
    if not raw:
        return ""
    try:
        dt = parsedate_to_datetime(raw)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc).isoformat()
    except Exception:
        pass
    try:
        dt = datetime.fromisoformat(raw.replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc).isoformat()
    except Exception:
        return ""


def extract_image_url(entry: ET.Element) -> str:
    """Extrae una imagen real únicamente si el propio feed RSS la incluye."""
    for tag in ("{http://search.yahoo.com/mrss/}content", "{http://search.yahoo.com/mrss/}thumbnail"):
        el = entry.find(tag)
        if el is not None:
            url = (el.attrib.get("url") or "").strip()
            media_type = (el.attrib.get("type") or "").lower()
            medium = (el.attrib.get("medium") or "").lower()
            if url.startswith("https://") and ("video" not in media_type) and (medium != "video"):
                return url

    enc = entry.find("enclosure")
    if enc is not None:
        url = (enc.attrib.get("url") or "").strip()
        enc_type = (enc.attrib.get("type") or "").lower()
        if url.startswith("https://") and enc_type.startswith("image/"):
            return url

    desc = entry.findtext("description", default="") or entry.findtext(
        "{http://purl.org/rss/1.0/modules/content/}encoded", default=""
    )
    match = re.search(r'<img[^>]+src=["\'](https://[^"\']+)["\']', desc, flags=re.IGNORECASE)
    if match:
        candidate = match.group(1)
        if not any(bad in candidate.lower() for bad in ("pixel", "tracking", "spacer", "1x1", "badge")):
            return candidate

    return ""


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
        source_url = clean_url(link)
        clean_summary = strip_html(summary)[:320]
        if not clean_title or not source_url:
            continue

        tokens, entities = tokenize(clean_title)
        items.append(
            {
                "title": clean_title,
                "sourceUrl": source_url,
                "snippet": clean_summary,
                "imageUrl": extract_image_url(entry),
                "publishedRaw": pub_date.strip(),
                "publishedIso": parse_iso_date(pub_date),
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
    """Criterio estricto para evitar falsos positivos entre notas distintas."""
    if a["outletGroup"] == b["outletGroup"]:
        return False

    ta, tb = a["_tokens"], b["_tokens"]
    if len(ta) < 3 or len(tb) < 3:
        return False

    shared = ta & tb
    if len(shared) < 3:
        return False

    jaccard = len(shared) / len(ta | tb)
    shared_entities = a["_entities"] & b["_entities"]

    # Exige coincidencia fuerte de vocabulario específico o al menos 2 nombres propios + 4 términos comunes.
    if jaccard >= 0.40 and len(shared) >= 3:
        return True
    if len(shared_entities) >= 2 and len(shared) >= 4:
        return True
    return False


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


def slugify(text: str) -> str:
    ascii_text = normalize_ascii(text)
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_text).strip("-")
    return slug[:64] or "historia-verificada"


def public_item(item: dict) -> dict:
    return {k: v for k, v in item.items() if not k.startswith("_")}


def pick_best_image(sources: list[dict]) -> str:
    for src in sources:
        if src.get("imageUrl"):
            return src["imageUrl"]
    return ""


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
        clean_sources.sort(key=lambda s: s.get("publishedIso") or "", reverse=True)

        if len(unique_outlets) >= min_outlets:
            categories = sorted({it["category"] for it in cluster})
            langs = sorted({it["sourceLang"] for it in cluster})
            dates = [s.get("publishedIso") for s in clean_sources if s.get("publishedIso")]
            latest_date = max(dates) if dates else ""
            ref_title = clean_sources[0]["title"]
            # Elegir la categoría mayoritaria si hay varias
            cat_counts: dict[str, int] = defaultdict(int)
            for s in clean_sources:
                cat_counts[s["category"]] += 1
            primary_cat = max(cat_counts.items(), key=lambda kv: kv[1])[0]

            verified.append(
                {
                    "id": slugify(ref_title),
                    "status": "verified",
                    "publishable": True,
                    "primaryCategory": primary_cat,
                    "categories": categories,
                    "independentOutletCount": len(unique_outlets),
                    "outletGroups": unique_outlets,
                    "languagesFound": langs,
                    "latestPublishedAt": latest_date,
                    "imageUrl": pick_best_image(clean_sources),
                    "referenceTitle": ref_title,
                    "sources": clean_sources,
                }
            )
        else:
            for item in clean_sources:
                item["publishable"] = False
                item["reason"] = f"Menos de {min_outlets} medios independientes confirmando este hecho"
                unverified.append(item)

    verified.sort(
        key=lambda c: (-c["independentOutletCount"], c.get("latestPublishedAt") or ""),
        reverse=False,
    )
    # Sort secondary by newest date descending while keeping highest outlet count first
    verified.sort(key=lambda c: (c["independentOutletCount"], c.get("latestPublishedAt") or ""), reverse=True)

    # Guarantee unique IDs
    used_ids: set[str] = set()
    for v in verified:
        base_id = v["id"]
        cand = base_id
        n = 2
        while cand in used_ids:
            cand = f"{base_id}-{n}"
            n += 1
        used_ids.add(cand)
        v["id"] = cand

    now = datetime.now(timezone.utc).isoformat()
    verified_payload = {
        "updatedAt": now,
        "policy": {
            "minIndependentOutlets": min_outlets,
            "noInvention": True,
            "note": "SOLO contiene hechos confirmados por al menos 2 medios independientes (distinto outletGroup). Todo titular, fragmento e imagen proviene literalmente de los RSS originales.",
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
