#!/usr/bin/env python3
"""
sync_i18n_cache.py — Caché determinista SHA-256 para traducciones (es, en, pt, fr).

Calcula un hash SHA-256 estable por historia verificada en data/verified_inbox.json
y sincroniza .cache/i18n/<lang>.json sin retraducir entradas cuyo hash no cambió.

Uso:
    python3 scripts/sync_i18n_cache.py
"""

from __future__ import annotations

import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INBOX_FILE = ROOT / "data" / "verified_inbox.json"
CACHE_DIR = ROOT / ".cache" / "i18n"
LANGS = ("es", "en", "pt", "fr")


def story_sha256(story: dict) -> str:
    payload = {
        "id": story.get("id", ""),
        "referenceTitle": story.get("referenceTitle", ""),
        "latestPublishedAt": story.get("latestPublishedAt", ""),
        "primaryCategory": story.get("primaryCategory", ""),
    }
    raw = json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def main() -> int:
    data = json.loads(INBOX_FILE.read_text(encoding="utf-8"))
    stories = data.get("verifiedStories", [])
    CACHE_DIR.mkdir(parents=True, exist_ok=True)

    summary = {}
    for lang in LANGS:
        cache_path = CACHE_DIR / f"{lang}.json"
        if cache_path.exists():
            cache = json.loads(cache_path.read_text(encoding="utf-8"))
        else:
            cache = {}

        hits = 0
        added = 0
        missing = 0

        for story in stories:
            h = story_sha256(story)
            if h in cache:
                hits += 1
                continue
            tr = (story.get("translations") or {}).get(lang) or {}
            if tr.get("title"):
                cache[h] = {
                    "id": story.get("id", ""),
                    "title": tr.get("title", ""),
                    "snippet": tr.get("snippet", ""),
                    "commentary": tr.get("commentary", ""),
                }
                added += 1
            else:
                missing += 1

        cache_path.write_text(
            json.dumps(dict(sorted(cache.items())), ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        summary[lang] = {"total": len(stories), "hits": hits, "added": added, "missing": missing}

    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
