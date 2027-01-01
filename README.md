# Chispa. — Agregador Multilingüe de Buenas Noticias

**Chispa** es un medio de agregación ligero, visual y ético enfocado en **farándula, curiosidades del mundo, notas tiernas y mascotas**, diseñado para circular fácilmente entre idiomas (**Español, Inglés, Portugués y Francés**).

🌐 **Página publicada (GitHub Pages):** `https://chispanews.online/`

---

## ✨ Qué incluye la edición actual

- **Lectura integral en un solo idioma a la vez (`ES` / `EN` / `PT` / `FR`)**: tanto la interfaz como **todos los titulares, extractos, comentarios editoriales, lector multi-fuente y tarjetas compartibles** se muestran en el idioma de lectura seleccionado, con enlaces directos (`?lang=en&story=...`) y memoria en `localStorage`.
- **Archivo editorial anual de más de 100 historias (`data/edition_archive.json`)**: cobertura del último año en **Realeza, Farándula, Curiosidades, Notas tiernas y Mascotas**, con comentarios fluidos de mínimo 100 palabras en español, inglés, portugués y francés, sin subtítulos ni uso de dos puntos.
- **Estudio de tarjetas compartibles integrado (`<canvas>`)**: genera al instante una imagen **PNG lista para publicar** en formato **Feed (1:1)** o **Historia (9:16)** en el idioma activo, con atribución a las fuentes.
- **Botones de circulación en un clic**: WhatsApp, Telegram, X/Twitter y copia rápida del texto + enlace.
- **Lector editorial y cobertura internacional**: despliega el comentario completo en el idioma activo junto a los enlaces directos a las publicaciones originales y favoritos guardados.
- **Búsqueda, filtros por categoría, paginación y ordenamiento** (*Más recientes*, *Destacadas*).
- **Propuestas comunitarias sin backend**: el formulario de *Sugerir nota* abre un borrador prellenado en GitHub Issues de este repositorio.
- **Pipeline RSS con verificación interna y traducción automática**: incluye `data/sources.json`, `scripts/fetch_feeds.py` (sin dependencias externas) y el flujo de GitHub Actions `.github/workflows/update-news.yml`.

> **Política editorial interna:** todas las historias del archivo y del feed RSS provienen de hechos confirmados por **al menos 2 medios independientes** (distinto `outletGroup`, sin inventar datos) y se traducen a `es`, `en`, `pt` y `fr` para ofrecer una lectura uniforme en un solo idioma a la vez.

---

## 🗂 Estructura del proyecto

```text
chispa-news/
├── index.html                        # Estructura semántica, SEO y modales
├── styles.css                        # Sistema de diseño editorial (Vanilla CSS)
├── app.js                            # Lectura multilingüe integral, paginación y estudio PNG
├── data/
│   ├── edition_archive.json          # Edición anual con 115 historias y comentarios en 4 idiomas
│   ├── verified_inbox.json           # Corte RSS reciente traducido a ES, EN, PT y FR
│   └── sources.json                  # 72 feeds RSS internacionales y latinoamericanos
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

El script consulta los **72 feeds RSS internacionales y latinoamericanos** en `data/sources.json` (ES, EN, PT y FR) y aplica tres pasos:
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
