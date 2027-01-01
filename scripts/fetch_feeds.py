#!/usr/bin/env python3
"""
fetch_feeds.py — Agregador RSS ético con verificación cruzada (mínimo 2 medios)
y traducción automática a los 4 idiomas de lectura (ES, EN, PT, FR).

Reglas editoriales internas:
1. PROHIBIDO inventar información: conserva únicamente titular, enlace, fecha,
   imagen (solo si el propio RSS la provee) y fragmento textual original.
2. PROHIBIDO promover notas de un solo medio: solo escribe en
   data/verified_inbox.json las historias confirmadas por al menos
   MIN_INDEPENDENT_OUTLETS medios con distinto `outletGroup`.
3. Las notas de un solo medio quedan en cuarentena en
   data/unverified_candidates.json con `"publishable": false`.
4. Política multilingüe: cada historia verificada y sus fuentes se entregan
   traducidas a `es`, `en`, `pt` y `fr` para que toda la página pueda leerse
   en un solo idioma a la vez.

Uso:
    python3 scripts/fetch_feeds.py
"""

from __future__ import annotations

import hashlib
import html
import json
import os
import re
import ssl
import sys
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES_FILE = ROOT / "data" / "sources.json"
VERIFIED_FILE = ROOT / "data" / "verified_inbox.json"
UNVERIFIED_FILE = ROOT / "data" / "unverified_candidates.json"

TARGET_LANGS = ("es", "en", "pt", "fr")
MAX_ITEMS_PER_FEED = 25
DEFAULT_MIN_OUTLETS = 2
USER_AGENT = "Mozilla/5.0 (compatible; ChispaNewsAggregator/2.0; +https://github.com/Foliria/chispa-news)"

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
    "aug", "sep", "oct", "nov", "dec", "hot", "ahead", "inside", "look",
    "praises", "sets", "debut", "debuts", "premiere", "box", "office", "million",
    # ES
    "los", "las", "del", "por", "para", "con", "sin", "sobre", "entre", "desde", "hasta",
    "como", "pero", "mas", "que", "una", "uno", "unos", "unas", "este", "esta", "estos",
    "estas", "ese", "esa", "sus", "fue", "fueron", "son", "han", "habia", "ser", "ano",
    "anos", "tras", "nuevo", "nueva", "mejor", "todo", "todos", "todas", "muere", "murio",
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


def clean_snippet(raw: str, max_len: int = 280) -> str:
    """Limpia fragmentos RSS evitando cortes a mitad de palabra y coletillas de portal."""
    text = strip_html(raw)
    # Quitar coletillas típicas de RSS como "Leia mais (12/28/2026 - 14h32)" o "[...]"
    text = re.sub(r"\s*Leia mais\s*\([^)]*\)\s*$", "", text, flags=re.IGNORECASE)
    text = re.sub(r"\s*\[\s*(?:\.{3}|…)?\s*\]?\s*$", "", text)
    text = text.strip()
    if len(text) <= max_len:
        return text
    clipped = text[:max_len].rsplit(" ", 1)[0].rstrip(" ,;:-—([\"'“‘")
    return f"{clipped}…" if clipped else text[:max_len]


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
    root = ET.fromstring(xml_bytes.lstrip())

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

        title_clean = strip_html(title)
        source_url = clean_url(link)
        snippet_clean = clean_snippet(summary)
        if not title_clean or not source_url:
            continue

        tokens, entities = tokenize(title_clean)
        items.append(
            {
                "title": title_clean,
                "sourceUrl": source_url,
                "snippet": snippet_clean,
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


# ── Multilingual Translation (ES / EN / PT / FR) ──────────────────────────────


def text_signature(title: str, snippet: str) -> str:
    raw = f"{title}\n{snippet}".encode("utf-8")
    return hashlib.sha1(raw).hexdigest()[:16]


def load_existing_translation_cache() -> dict[str, dict]:
    """Reutiliza traducciones previas de verified_inbox.json y edition_archive.json por sourceUrl."""
    cache: dict[str, dict] = {}
    archive_file = ROOT / "data" / "edition_archive.json"
    for candidate in (archive_file, VERIFIED_FILE):
        if not candidate.exists():
            continue
        try:
            prev = json.loads(candidate.read_text(encoding="utf-8"))
            for story in prev.get("verifiedStories", []):
                for src in story.get("sources", []):
                    url = src.get("sourceUrl")
                    trans = src.get("translations")
                    if url and isinstance(trans, dict):
                        cache[url] = {
                            "sig": text_signature(src.get("title", ""), src.get("snippet", "")),
                            "translations": trans,
                        }
        except Exception:
            pass
    return cache


def translate_via_deepl(text: str, source_lang: str, target_lang: str, api_key: str) -> str:
    deepl_map = {"es": "ES", "en": "EN-US", "pt": "PT-BR", "fr": "FR"}
    endpoint = (
        "https://api-free.deepl.com/v2/translate"
        if api_key.endswith(":fx")
        else "https://api.deepl.com/v2/translate"
    )
    payload = urllib.parse.urlencode(
        {
            "text": text,
            "source_lang": source_lang.upper(),
            "target_lang": deepl_map.get(target_lang, target_lang.upper()),
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        endpoint,
        data=payload,
        headers={
            "Authorization": f"DeepL-Auth-Key {api_key}",
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    translations = data.get("translations") or []
    return translations[0].get("text", "").strip() if translations else ""


def translate_via_gtx(text: str, source_lang: str, target_lang: str) -> str:
    params = urllib.parse.urlencode(
        {
            "client": "gtx",
            "sl": source_lang,
            "tl": target_lang,
            "dt": "t",
            "q": text,
        }
    )
    url = f"https://translate.googleapis.com/translate_a/single?{params}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    if isinstance(data, list) and data and isinstance(data[0], list):
        parts = [seg[0] for seg in data[0] if isinstance(seg, list) and seg and seg[0]]
        return "".join(parts).strip()
    return ""


def translate_via_mymemory(text: str, source_lang: str, target_lang: str) -> str:
    params = urllib.parse.urlencode({"q": text, "langpair": f"{source_lang}|{target_lang}"})
    url = f"https://api.mymemory.translated.net/get?{params}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    translated = (data.get("responseData") or {}).get("translatedText", "").strip()
    if translated and "MYMEMORY WARNING" not in translated.upper():
        return html.unescape(translated)
    return ""


def translate_text(
    text: str,
    source_lang: str,
    target_lang: str,
    memo: dict[tuple[str, str, str], str],
) -> str:
    text = (text or "").strip()
    if not text or source_lang == target_lang:
        return text

    key = (source_lang, target_lang, text)
    if key in memo:
        return memo[key]

    api_key = os.environ.get("DEEPL_API_KEY", "").strip()
    providers = []
    if api_key:
        providers.append(lambda: translate_via_deepl(text, source_lang, target_lang, api_key))
    providers.append(lambda: translate_via_gtx(text, source_lang, target_lang))
    providers.append(lambda: translate_via_mymemory(text, source_lang, target_lang))

    for provider in providers:
        try:
            result = provider()
            if result:
                memo[key] = result
                return result
        except Exception:
            continue

    memo[key] = text
    return text


def populate_story_translations(
    story: dict,
    url_cache: dict[str, dict],
    memo: dict[tuple[str, str, str], str],
) -> None:
    """Garantiza traducciones en ES, EN, PT y FR para cada fuente y para la historia principal."""
    sources = story.get("sources", [])
    for src in sources:
        src_lang = src.get("sourceLang", "en")
        title = src.get("title", "")
        snippet = src.get("snippet", "")
        sig = text_signature(title, snippet)

        cached = url_cache.get(src.get("sourceUrl", ""))
        cached_map = cached["translations"] if (cached and cached.get("sig") == sig) else {}

        trans_map: dict[str, dict[str, str]] = {}
        for lang in TARGET_LANGS:
            if lang == src_lang:
                trans_map[lang] = {"title": title, "snippet": snippet}
            elif lang in cached_map and cached_map[lang].get("title"):
                trans_map[lang] = {
                    "title": cached_map[lang]["title"],
                    "snippet": cached_map[lang].get("snippet", ""),
                }
            else:
                trans_map[lang] = {
                    "title": translate_text(title, src_lang, lang, memo),
                    "snippet": translate_text(snippet, src_lang, lang, memo) if snippet else "",
                }
        src["translations"] = trans_map

    # Para la historia principal, prioriza un medio nativo en ese idioma si existe;
    # si no, usa la traducción de la fuente principal.
    story_translations: dict[str, dict[str, str]] = {}
    lead_source = sources[0] if sources else {}
    for lang in TARGET_LANGS:
        native = next((s for s in sources if s.get("sourceLang") == lang), None)
        if native:
            story_translations[lang] = {
                "title": native.get("title", ""),
                "snippet": native.get("snippet", ""),
            }
        else:
            lead_t = (lead_source.get("translations") or {}).get(lang, {})
            story_translations[lang] = {
                "title": lead_t.get("title") or story.get("referenceTitle", ""),
                "snippet": lead_t.get("snippet") or lead_source.get("snippet", ""),
            }
    story["translations"] = story_translations


def main() -> int:
    if not SOURCES_FILE.exists():
        print(f"Missing {SOURCES_FILE}", file=sys.stderr)
        return 1

    config = json.loads(SOURCES_FILE.read_text(encoding="utf-8"))
    sources = config.get("feeds", [])
    min_outlets = int(config.get("policy", {}).get("minIndependentOutlets", DEFAULT_MIN_OUTLETS))
    url_cache = load_existing_translation_cache()
    memo: dict[tuple[str, str, str], str] = {}

    all_items: list[dict] = []
    seen_urls: set[str] = set()
    ok_feeds = 0
    warn_feeds = 0

    def _fetch_one(src: dict) -> tuple[str, list[dict] | None, Exception | None]:
        url = src.get("url")
        name = src.get("name", url)
        try:
            xml_bytes = fetch_xml(url)
            return name, parse_feed(xml_bytes, src), None
        except (urllib.error.URLError, ET.ParseError, TimeoutError, OSError) as exc:
            return name, None, exc

    with ThreadPoolExecutor(max_workers=16) as pool:
        results = list(pool.map(_fetch_one, sources))

    for name, parsed, exc in results:
        if exc is not None or parsed is None:
            warn_feeds += 1
            print(f"[WARN] {name}: {exc}", file=sys.stderr)
            continue
        added = 0
        for item in parsed:
            if item["sourceUrl"] in seen_urls:
                continue
            seen_urls.add(item["sourceUrl"])
            all_items.append(item)
            added += 1
        ok_feeds += 1
        print(f"[OK] {name}: {added} titulares")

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
            cat_counts: dict[str, int] = defaultdict(int)
            for s in clean_sources:
                cat_counts[s["category"]] += 1
            primary_cat = max(cat_counts.items(), key=lambda kv: kv[1])[0]

            story_obj = {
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
            verified.append(story_obj)
        else:
            for item in clean_sources:
                item["publishable"] = False
                item["reason"] = f"Menos de {min_outlets} medios independientes confirmando este hecho"
                unverified.append(item)

    if verified:
        with ThreadPoolExecutor(max_workers=8) as trans_pool:
            list(trans_pool.map(lambda st: populate_story_translations(st, url_cache, memo), verified))

    verified.sort(key=lambda c: (c["independentOutletCount"], c.get("latestPublishedAt") or ""), reverse=True)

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

    # Preserve existing annual archive stories & editorial commentaries so verified_inbox never shrinks
    archive_file = ROOT / "data" / "edition_archive.json"
    preserved_by_id: dict[str, dict] = {}
    for candidate_file in (VERIFIED_FILE, archive_file):
        if candidate_file.exists():
            try:
                existing_data = json.loads(candidate_file.read_text(encoding="utf-8"))
                for s in existing_data.get("verifiedStories", []):
                    sid = s.get("id")
                    if sid:
                        prev = preserved_by_id.get(sid)
                        has_comm = bool(((s.get("translations") or {}).get("es") or {}).get("commentary"))
                        prev_comm = bool(((prev.get("translations") or {}).get("es") or {}).get("commentary")) if prev else False
                        if not prev or (has_comm and not prev_comm):
                            preserved_by_id[sid] = s
            except Exception:
                pass

    for v in verified:
        sid = v["id"]
        if sid in preserved_by_id and (((preserved_by_id[sid].get("translations") or {}).get("es") or {}).get("commentary")):
            continue
        preserved_by_id[sid] = v

    merged_verified = list(preserved_by_id.values())
    merged_verified.sort(key=lambda c: (c.get("latestPublishedAt") or "", c.get("independentOutletCount") or 0), reverse=True)

    now = datetime.now(timezone.utc).isoformat()
    verified_payload = {
        "updatedAt": now,
        "policy": {
            "minIndependentOutlets": min_outlets,
            "noInvention": True,
            "readingLanguages": list(TARGET_LANGS),
        },
        "stats": {
            "feedsOk": ok_feeds,
            "feedsWarn": warn_feeds,
            "totalItemsScanned": len(all_items),
            "verifiedStoriesCount": len(merged_verified),
            "quarantinedSingleSourceCount": len(unverified),
        },
        "verifiedStories": merged_verified,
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
        f"{len(verified)} historias verificadas y traducidas a {', '.join(TARGET_LANGS)} | "
        f"{len(unverified)} en cuarentena (1 medio)."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
