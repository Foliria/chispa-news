# Chispa. — Agregador Multilingüe de Buenas Noticias

**Chispa** es un medio de agregación ligero, visual y ético enfocado en **farándula, curiosidades del mundo, notas tiernas y mascotas**, diseñado para circular fácilmente entre idiomas (**Español, Inglés, Portugués y Francés**).

🌐 **Página publicada (GitHub Pages):** `https://foliria.github.io/chispa-news/`

---

## ✨ Qué incluye la edición actual

- **Lectura integral en un solo idioma a la vez (`ES` / `EN` / `PT` / `FR`)**: tanto la interfaz como **todos los titulares, extractos, lector multi-fuente y tarjetas compartibles** se muestran en el idioma de lectura seleccionado, con enlaces directos (`?lang=en&story=...`) y memoria en `localStorage`.
- **Estudio de tarjetas compartibles integrado (`<canvas>`)**: genera al instante una imagen **PNG lista para publicar** en formato **Feed (1:1)** o **Historia (9:16)** en el idioma activo, con atribución a las fuentes.
- **Botones de circulación en un clic**: WhatsApp, Telegram, X/Twitter y copia rápida del texto + enlace.
- **Lector multi-fuente**: muestra cada historia y la cobertura internacional traducidas al idioma activo, con enlaces directos a los artículos originales y favoritos guardados.
- **Búsqueda, filtros por categoría y ordenamiento** (*Destacadas*, *Más recientes*).
- **Propuestas comunitarias sin backend**: el formulario de *Sugerir nota* abre un borrador prellenado en GitHub Issues de este repositorio.
- **Pipeline RSS con verificación interna y traducción automática**: incluye `data/sources.json`, `scripts/fetch_feeds.py` (sin dependencias externas) y el flujo de GitHub Actions `.github/workflows/update-news.yml`.

> **Política editorial interna:** `scripts/fetch_feeds.py` consulta medios en los 4 idiomas, filtra silenciosamente solo hechos confirmados por **al menos 2 medios independientes** (distinto `outletGroup`, sin inventar datos) y traduce cada historia a `es`, `en`, `pt` y `fr` en **`data/verified_inbox.json`** para que la portada ofrezca una experiencia de lectura uniforme en un solo idioma a la vez.

---

## 🗂 Estructura del proyecto

```text
chispa-news/
├── index.html                        # Estructura semántica, SEO y modales
├── styles.css                        # Sistema de diseño editorial (Vanilla CSS)
├── app.js                            # Lectura multilingüe integral, filtros y estudio PNG
├── data/
│   ├── verified_inbox.json           # Historias publicadas traducidas a ES, EN, PT y FR
│   └── sources.json                  # 38 feeds RSS internacionales
├── scripts/
│   └── fetch_feeds.py                # Recolector RSS, verificador ≥2 medios y traductor
└── .github/workflows/
    └── update-news.yml               # Flujo de GitHub Actions para actualizar el feed
```

---

## 🚀 Cómo actualizar las noticias

Ejecuta localmente:

```bash
python3 scripts/fetch_feeds.py
```

El script consulta los **38 feeds RSS internacionales** en `data/sources.json` (ES, EN, PT y FR) y aplica tres pasos:
1. **Fidelidad editorial:** conserva únicamente titular, enlace, fecha, imagen del RSS y fragmento limpio publicado por cada medio.
2. **Doble confirmación interna:** cruza titulares entre medios con distinto `outletGroup`, escribe solo las historias con **≥2 medios independientes** en **`data/verified_inbox.json`** y deja en cuarentena **`data/unverified_candidates.json`** (ignorado por Git).
3. **Traducción a los 4 idiomas de lectura:** reutiliza traducciones en caché por URL, prioriza titulares nativos cuando existen en un idioma y traduce el resto a `es`, `en`, `pt` y `fr` (admite `DEEPL_API_KEY` opcional o traducción pública automática).

También puedes ejecutar **Actions → Update Verified RSS Inbox** manualmente en GitHub o descomentar el bloque `schedule` en `.github/workflows/update-news.yml` para actualizar automáticamente cada 12 horas.

---

## 📜 Enfoque editorial ético

Este proyecto está pensado para **agregar valor sin copiar artículos completos**:
1. Titular y resumen breve redactados originalmente.
2. Enlace directo y visible al medio o creador original (`sourceUrl`).
3. Traducción natural orientada a compartir en cada idioma.

---

Creado por [@Foliria](https://github.com/Foliria).
