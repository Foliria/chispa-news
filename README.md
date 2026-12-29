# Chispa. — Agregador Multilingüe de Buenas Noticias

**Chispa** es un medio de agregación ligero, visual y ético enfocado en **farándula, curiosidades del mundo, notas tiernas y mascotas**, diseñado para circular fácilmente entre idiomas (**Español, Inglés, Portugués y Francés**).

🌐 **Página publicada (GitHub Pages):** `https://foliria.github.io/chispa-news/`

---

## ✨ Qué incluye esta primera versión

- **Cambio instantáneo de 4 idiomas (`ES` / `EN` / `PT` / `FR`)** con soporte de enlaces directos (`?lang=en&story=shiba-cafe-kyoto`) y memoria en `localStorage`.
- **Estudio de tarjetas compartibles integrado (`<canvas>`)**: genera al instante una imagen **PNG lista para publicar** en formato **Feed (1:1)** o **Historia (9:16)** en el idioma seleccionado, con crédito a la fuente.
- **Botones de circulación en un clic**: WhatsApp, Telegram, X/Twitter y copia rápida del texto viral + enlace.
- **Lector editorial limpio**: resumen propio en varios párrafos, frase destacada para compartir, reacciones locales (❤️, 🥹, 🤯, 🐾), favoritos/guardados y botón visible hacia la fuente original.
- **Búsqueda, filtros por categoría y ordenamiento** (*Tendencias*, *Más recientes*, *Más tiernas*).
- **Propuestas comunitarias sin backend**: el formulario de *Sugerir nota* abre un borrador prellenado en GitHub Issues de este repositorio.
- **Base lista para automatización RSS**: incluye `data/sources.json`, `scripts/fetch_feeds.py` (sin dependencias externas) y el flujo de GitHub Actions `.github/workflows/update-news.yml`.

> **Regla editorial estricta:** La portada principal (`index.html`) lee directamente **`data/verified_inbox.json`** y muestra **únicamente noticias reales confirmadas por al menos 2 medios independientes** (sin textos inventados ni notas de un solo medio).

---

## 🗂 Estructura del proyecto

```text
chispa-news/
├── index.html                        # Estructura semántica, SEO y modales
├── styles.css                        # Sistema de diseño editorial (Vanilla CSS)
├── app.js                            # Lógica multilingüe, filtros y estudio PNG
├── assets/images/                    # Fotografía editorial optimizada
├── data/
│   ├── stories.json                  # Historias publicadas (es, en, pt, fr)
│   └── sources.json                  # Fuentes RSS públicas iniciales
├── scripts/
│   └── fetch_feeds.py                # Recolector RSS ético -> data/inbox.json
└── .github/workflows/
    └── update-news.yml               # Flujo opcional de GitHub Actions
```

---

## 🚀 Cómo publicar o actualizar noticias

### 1. Editar o agregar una historia manualmente
Abre `data/stories.json` y añade una entrada siguiendo el mismo formato con las traducciones en `es`, `en`, `pt` y `fr`, siempre incluyendo `sourceName` y `sourceUrl` para respetar los derechos de autor.

### 2. Recolectar y verificar noticias reales (mínimo 2 medios independientes)
Puedes ejecutar localmente:

```bash
python3 scripts/fetch_feeds.py
```

El script consulta los **38 feeds RSS de prensa verificados en vivo** en `data/sources.json` (ES, EN, PT y FR) y aplica **dos reglas estrictas**:
1. **Prohibido inventar:** conserva únicamente titular, enlace, fecha y fragmento textual publicados por cada medio.
2. **Doble confirmación obligatoria:** cruza titulares entre medios con distinto `outletGroup` (para que dos secciones del mismo periódico no cuenten como doble confirmación).
   - Solo escribe en **`data/verified_inbox.json`** los hechos confirmados por **al menos 2 medios independientes**.
   - Envía a cuarentena en **`data/unverified_candidates.json`** (ignorado por Git) las notas con un solo medio para que **no** puedan publicarse sin segunda fuente.

También puedes activar la pestaña **Actions → Update Verified RSS Inbox** en GitHub y descomentar el `cron` en `.github/workflows/update-news.yml` para actualizar automáticamente `data/verified_inbox.json` cada 12 horas.

### 3. Siguiente paso recomendado (automatización con IA)
Si deseas traducir y resumir automáticamente los candidatos de `data/inbox.json` a ES/EN/PT/FR, puedes añadir un secreto en **Settings → Secrets and variables → Actions** (por ejemplo, una API key de traducción/LLM) y extender `scripts/fetch_feeds.py` para generar los resúmenes con atribución antes de hacer commit.

---

## 📜 Enfoque editorial ético

Este proyecto está pensado para **agregar valor sin copiar artículos completos**:
1. Titular y resumen breve redactados originalmente.
2. Enlace directo y visible al medio o creador original (`sourceUrl`).
3. Traducción natural orientada a compartir en cada idioma.

---

Creado por [@Foliria](https://github.com/Foliria).
