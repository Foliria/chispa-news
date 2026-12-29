/* ============================================================================
   CHISPA NEWS — Verified Multi-Source RSS Aggregator & Shareable Card Studio
   Editorial rule: NO invention · ONLY stories confirmed by >=2 distinct outlets
   ============================================================================ */

(() => {
  "use strict";

  const REPO_URL = "https://github.com/Foliria/chispa-news";
  const STORAGE_KEYS = {
    lang: "chispa_lang",
    saved: "chispa_verified_saved_ids",
  };

  const I18N = {
    es: {
      pageTitle: "Chispa — Noticias verificadas por ≥2 medios independientes",
      metaDesc:
        "Agregador multilingüe (ES, EN, PT, FR) de farándula, curiosidades, buenas noticias y animales. Solo publica hechos confirmados por al menos 2 medios independientes.",
      eyebrow: "Prensa real verificada · ES · EN · PT · FR",
      heroTitle:
        "Noticias reales confirmadas por al menos dos medios independientes.",
      heroSubtitle:
        "Farándula, cultura, curiosidades y ciencia tomadas literalmente de feeds RSS verificados. Prohibido inventar: las notas de un solo medio permanecen en cuarentena.",
      sourcesBtn: "Fuentes ({n})",
      suggestBtn: "Sugerir nota",
      statFeedsLabel: "feeds RSS activos",
      statScannedLabel: "titulares escaneados",
      statVerifiedLabel: "confirmadas (≥2 medios)",
      statQuarantinedLabel: "en cuarentena (1 medio)",
      updatedPrefix: "Última verificación:",
      catAll: "Todo",
      catEntertainment: "Farándula",
      catCuriosities: "Curiosidades",
      catHeartwarming: "Notas tiernas",
      catPets: "Mascotas",
      catSaved: "Guardados",
      onlyLangBtn: "Solo con fuente en ES",
      searchPlaceholder: "Buscar noticias o medios...",
      sortSources: "Más confirmadas",
      sortRecent: "Más recientes",
      outletsBadge: "✓ {n} medios independientes",
      originalTag: "{lang} · Original",
      shareBtn: "Compartir",
      saveAria: "Guardar historia",
      savedBtn: "Guardado",
      saveBtn: "Guardar",
      readMoreBtn: "Ver fuentes ({n})",
      readerSourcesHeading: "Fuentes independientes que confirman este hecho",
      openOutletBtn: "Leer en {outlet}",
      createCardBtn: "Crear tarjeta para compartir",
      studioTitle: "Estudio de tarjetas verificadas",
      studioSubtitle:
        "La tarjeta cita literalmente el titular y todos los medios independientes que confirman la noticia.",
      studioFormatLabel: "Formato visual",
      formatSquare: "Feed 1:1",
      formatStory: "Historia 9:16",
      studioCopyLabel: "Texto sugerido",
      copyLinkBtn: "Copiar texto",
      downloadPngBtn: "Descargar tarjeta PNG",
      sourcesModalTitle: "Fuentes RSS verificadas en vivo",
      sourcesModalSubtitle:
        "Cada medio tiene un grupo editorial independiente (outletGroup) para impedir que dos secciones del mismo diario cuenten como doble confirmación.",
      calloutTitle: "Transparencia total en cada titular",
      calloutBody:
        "No inventamos textos ni publicamos rumores de un solo portal. Consulta las fuentes RSS activas o propón un nuevo medio confiable para sumarlo al verificador.",
      calloutSourcesCta: "Ver fuentes RSS",
      calloutCta: "Proponer medio o nota",
      footerNote:
        "Chispa muestra únicamente titulares y fragmentos literales confirmados por al menos 2 medios independientes (distinto grupo editorial), con enlace directo a cada fuente original.",
      footerJson: "Feed verificado JSON",
      footerSources: "Fuentes JSON",
      emptyTitle: "Sin noticias confirmadas en este filtro",
      emptyBody:
        "Ninguna historia de esta categoría o idioma alcanzó 2 medios independientes en el corte actual. Preferimos no mostrar nada antes que publicar notas sin verificar o inventadas.",
      emptySavedTitle: "Aún no tienes noticias guardadas",
      emptySavedBody: "Toca el marcador en cualquier tarjeta verificada para guardarla aquí.",
      resetBtn: "Ver todas las verificadas",
      submitModalTitle: "Proponer una fuente o historia verificada",
      submitModalSubtitle:
        "Incluye enlaces de al menos dos medios independientes que confirmen el hecho (o la URL RSS oficial de un medio confiable).",
      formTitleLabel: "Titular o nombre del medio",
      formTitlePh: "Ej. Dos medios confirman...",
      formUrlLabel: "Fuente 1 (URL original o RSS)",
      formUrl2Label: "Fuente 2 independiente (opcional si es un RSS)",
      formCatLabel: "Categoría",
      formSubmitBtn: "Abrir propuesta en GitHub",
      toastCopied: "¡Texto verificado copiado!",
      toastDownloaded: "Tarjeta PNG descargada ✨",
      toastSaved: "Noticia guardada",
      toastUnsaved: "Eliminada de guardados",
      toastLang: "Interfaz cambiada a Español",
      toastLoadError: "No se pudo cargar data/verified_inbox.json",
      cardConfirmedLabel: "CONFIRMADO POR {n} MEDIOS",
      cardSourcesLabel: "Fuentes:",
    },
    en: {
      pageTitle: "Chispa — News verified by ≥2 independent outlets",
      metaDesc:
        "Multilingual aggregator (ES, EN, PT, FR) for entertainment, curiosities, heartwarming news, and animals. Only publishes facts confirmed by at least 2 independent outlets.",
      eyebrow: "Verified real press · ES · EN · PT · FR",
      heroTitle:
        "Real stories confirmed by at least two independent news outlets.",
      heroSubtitle:
        "Entertainment, culture, curiosities, and science pulled verbatim from live-verified RSS feeds. Zero invention: single-source reports stay quarantined.",
      sourcesBtn: "Sources ({n})",
      suggestBtn: "Suggest",
      statFeedsLabel: "active RSS feeds",
      statScannedLabel: "headlines scanned",
      statVerifiedLabel: "verified (≥2 outlets)",
      statQuarantinedLabel: "quarantined (1 outlet)",
      updatedPrefix: "Last checked:",
      catAll: "All",
      catEntertainment: "Pop & Celeb",
      catCuriosities: "Curiosities",
      catHeartwarming: "Heartwarming",
      catPets: "Pets",
      catSaved: "Saved",
      onlyLangBtn: "Only with EN source",
      searchPlaceholder: "Search stories or outlets...",
      sortSources: "Most confirmed",
      sortRecent: "Latest",
      outletsBadge: "✓ {n} independent outlets",
      originalTag: "{lang} · Verbatim",
      shareBtn: "Share",
      saveAria: "Bookmark story",
      savedBtn: "Saved",
      saveBtn: "Save",
      readMoreBtn: "View sources ({n})",
      readerSourcesHeading: "Independent outlets confirming this story",
      openOutletBtn: "Read on {outlet}",
      createCardBtn: "Create verified card",
      studioTitle: "Verified share card studio",
      studioSubtitle:
        "Cards quote the verbatim headline and cite every independent outlet confirming the story.",
      studioFormatLabel: "Visual format",
      formatSquare: "Feed 1:1",
      formatStory: "Story 9:16",
      studioCopyLabel: "Suggested caption",
      copyLinkBtn: "Copy caption",
      downloadPngBtn: "Download PNG card",
      sourcesModalTitle: "Live-verified RSS sources",
      sourcesModalSubtitle:
        "Each outlet belongs to an independent outletGroup so two sections of the same paper never count as double confirmation.",
      calloutTitle: "Full transparency on every headline",
      calloutBody:
        "No invented copy and no single-outlet rumors. Inspect all active RSS sources or propose a trusted outlet to add to the verifier.",
      calloutSourcesCta: "View RSS sources",
      calloutCta: "Suggest outlet or story",
      footerNote:
        "Chispa displays only verbatim headlines and snippets confirmed by at least 2 independent outlets, with direct links to every original source.",
      footerJson: "Verified JSON Feed",
      footerSources: "Sources JSON",
      emptyTitle: "No verified stories match this filter",
      emptyBody:
        "No story in this category or language reached 2 independent outlets in the latest run. We stay empty rather than publishing unverified or invented copy.",
      emptySavedTitle: "No saved stories yet",
      emptySavedBody: "Tap the bookmark icon on any verified card to keep it here.",
      resetBtn: "Show all verified",
      submitModalTitle: "Suggest a verified source or story",
      submitModalSubtitle:
        "Include links from at least two independent outlets confirming the story (or an official RSS feed URL).",
      formTitleLabel: "Headline or outlet name",
      formTitlePh: "E.g. Two outlets confirm...",
      formUrlLabel: "Source 1 (article or RSS URL)",
      formUrl2Label: "Independent source 2 (optional for RSS)",
      formCatLabel: "Category",
      formSubmitBtn: "Open draft on GitHub",
      toastCopied: "Verified caption copied!",
      toastDownloaded: "PNG card downloaded ✨",
      toastSaved: "Story saved",
      toastUnsaved: "Removed from saved",
      toastLang: "Switched interface to English",
      toastLoadError: "Could not load data/verified_inbox.json",
      cardConfirmedLabel: "CONFIRMED BY {n} OUTLETS",
      cardSourcesLabel: "Sources:",
    },
    pt: {
      pageTitle: "Chispa — Notícias verificadas por ≥2 veículos independentes",
      metaDesc:
        "Agregador multilíngue (ES, EN, PT, FR) de fama, curiosidades, boas notícias e animais. Publica apenas fatos confirmados por pelo menos 2 veículos independentes.",
      eyebrow: "Imprensa real verificada · ES · EN · PT · FR",
      heroTitle:
        "Notícias reais confirmadas por pelo menos dois veículos independentes.",
      heroSubtitle:
        "Fama, cultura, curiosidades e ciência extraídas literalmente de feeds RSS verificados. Proibido inventar: pautas de fonte única ficam em quarentena.",
      sourcesBtn: "Fontes ({n})",
      suggestBtn: "Sugerir",
      statFeedsLabel: "feeds RSS ativos",
      statScannedLabel: "manchetes lidas",
      statVerifiedLabel: "confirmadas (≥2 veículos)",
      statQuarantinedLabel: "em quarentena (1 fonte)",
      updatedPrefix: "Última verificação:",
      catAll: "Tudo",
      catEntertainment: "Fama",
      catCuriosities: "Curiosidades",
      catHeartwarming: "Fofuras",
      catPets: "Pets",
      catSaved: "Salvos",
      onlyLangBtn: "Só com fonte em PT",
      searchPlaceholder: "Buscar notícias ou veículos...",
      sortSources: "Mais confirmadas",
      sortRecent: "Mais recentes",
      outletsBadge: "✓ {n} veículos independentes",
      originalTag: "{lang} · Original",
      shareBtn: "Compartilhar",
      saveAria: "Salvar história",
      savedBtn: "Salvo",
      saveBtn: "Salvar",
      readMoreBtn: "Ver fontes ({n})",
      readerSourcesHeading: "Fontes independentes que confirmam este fato",
      openOutletBtn: "Ler em {outlet}",
      createCardBtn: "Criar cartão verificado",
      studioTitle: "Estúdio de cartões verificados",
      studioSubtitle:
        "O cartão cita literalmente a manchete e todos os veículos independentes que confirmam a notícia.",
      studioFormatLabel: "Formato visual",
      formatSquare: "Feed 1:1",
      formatStory: "Story 9:16",
      studioCopyLabel: "Texto sugerido",
      copyLinkBtn: "Copiar texto",
      downloadPngBtn: "Baixar cartão PNG",
      sourcesModalTitle: "Fontes RSS verificadas ao vivo",
      sourcesModalSubtitle:
        "Cada veículo pertence a um grupo editorial (outletGroup) distinto para impedir dupla confirmação do mesmo jornal.",
      calloutTitle: "Transparência total em cada manchete",
      calloutBody:
        "Não inventamos textos nem publicamos rumores de uma única fonte. Veja os feeds ativos ou sugira um novo veículo confiável.",
      calloutSourcesCta: "Ver fontes RSS",
      calloutCta: "Sugerir fonte ou pauta",
      footerNote:
        "Chispa exibe apenas manchetes e trechos literais confirmados por no mínimo 2 veículos independentes, com link direto para cada original.",
      footerJson: "Feed verificado JSON",
      footerSources: "Fontes JSON",
      emptyTitle: "Nenhuma notícia verificada neste filtro",
      emptyBody:
        "Nenhuma história desta categoria ou idioma atingiu 2 veículos independentes na coleta atual. Preferimos ficar vazios a inventar ou publicar sem checagem.",
      emptySavedTitle: "Você ainda não salvou notícias",
      emptySavedBody: "Toque no marcador em qualquer cartão verificado para salvar aqui.",
      resetBtn: "Ver todas as verificadas",
      submitModalTitle: "Sugerir fonte ou história verificada",
      submitModalSubtitle:
        "Inclua links de ao menos dois veículos independentes confirmando o fato (ou o RSS oficial do veículo).",
      formTitleLabel: "Título ou nome do veículo",
      formTitlePh: "Ex. Dois veículos confirmam...",
      formUrlLabel: "Fonte 1 (URL original ou RSS)",
      formUrl2Label: "Fonte 2 independente (opcional para RSS)",
      formCatLabel: "Categoria",
      formSubmitBtn: "Abrir proposta no GitHub",
      toastCopied: "Texto verificado copiado!",
      toastDownloaded: "Cartão PNG baixado ✨",
      toastSaved: "Notícia salva",
      toastUnsaved: "Removida dos salvos",
      toastLang: "Interface alterada para Português",
      toastLoadError: "Não foi possível carregar data/verified_inbox.json",
      cardConfirmedLabel: "CONFIRMADO POR {n} FONTES",
      cardSourcesLabel: "Fontes:",
    },
    fr: {
      pageTitle: "Chispa — Actualités vérifiées par ≥2 médias indépendants",
      metaDesc:
        "Agrégateur multilingue (ES, EN, PT, FR) de people, curiosités, bonnes nouvelles et animaux. Uniquement des faits confirmés par au moins 2 médias indépendants.",
      eyebrow: "Presse réelle vérifiée · ES · EN · PT · FR",
      heroTitle:
        "Des actualités réelles confirmées par au moins deux médias indépendants.",
      heroSubtitle:
        "People, culture, curiosités et sciences repris littéralement de flux RSS vérifiés. Zéro invention : les notes à source unique restent en quarantaine.",
      sourcesBtn: "Sources ({n})",
      suggestBtn: "Suggérer",
      statFeedsLabel: "flux RSS actifs",
      statScannedLabel: "titres analysés",
      statVerifiedLabel: "confirmées (≥2 médias)",
      statQuarantinedLabel: "en quarantaine (1 média)",
      updatedPrefix: "Dernière vérification :",
      catAll: "Tout",
      catEntertainment: "People",
      catCuriosities: "Curiosités",
      catHeartwarming: "Douceurs",
      catPets: "Animaux",
      catSaved: "Favoris",
      onlyLangBtn: "Avec source en FR",
      searchPlaceholder: "Rechercher...",
      sortSources: "Plus confirmées",
      sortRecent: "Récentes",
      outletsBadge: "✓ {n} médias indépendants",
      originalTag: "{lang} · Original",
      shareBtn: "Partager",
      saveAria: "Enregistrer",
      savedBtn: "Enregistré",
      saveBtn: "Sauvegarder",
      readMoreBtn: "Voir sources ({n})",
      readerSourcesHeading: "Médias indépendants confirmant ce fait",
      openOutletBtn: "Lire sur {outlet}",
      createCardBtn: "Créer une carte vérifiée",
      studioTitle: "Studio de cartes vérifiées",
      studioSubtitle:
        "La carte cite littéralement le titre et tous les médias indépendants qui confirment l’information.",
      studioFormatLabel: "Format visuel",
      formatSquare: "Post 1:1",
      formatStory: "Story 9:16",
      studioCopyLabel: "Texte suggéré",
      copyLinkBtn: "Copier le texte",
      downloadPngBtn: "Télécharger la carte PNG",
      sourcesModalTitle: "Flux RSS vérifiés en direct",
      sourcesModalSubtitle:
        "Chaque média possède un groupe éditorial (outletGroup) distinct afin que deux rubriques d’un même journal ne comptent pas double.",
      calloutTitle: "Transparence totale sur chaque titre",
      calloutBody:
        "Nous n’inventons aucun texte et ne publions aucune rumeur à source unique. Consultez les flux actifs ou proposez un média fiable.",
      calloutSourcesCta: "Voir les flux RSS",
      calloutCta: "Proposer une source",
      footerNote:
        "Chispa affiche uniquement des titres et extraits littéraux confirmés par au moins 2 médias indépendants, avec liens directs vers chaque source.",
      footerJson: "Flux vérifié JSON",
      footerSources: "Sources JSON",
      emptyTitle: "Aucune actualité vérifiée pour ce filtre",
      emptyBody:
        "Aucune histoire de cette catégorie ou langue n’a atteint 2 médias indépendants lors du dernier relevé.",
      emptySavedTitle: "Aucun favori pour l’instant",
      emptySavedBody: "Touchez le signet sur une carte vérifiée pour la retrouver ici.",
      resetBtn: "Tout afficher",
      submitModalTitle: "Proposer une source ou actualité vérifiée",
      submitModalSubtitle:
        "Ajoutez les liens d’au moins deux médias indépendants confirmant le fait (ou le flux RSS officiel d’un média).",
      formTitleLabel: "Titre ou nom du média",
      formTitlePh: "Ex. Deux médias confirment...",
      formUrlLabel: "Source 1 (URL ou RSS)",
      formUrl2Label: "Source 2 indépendante (facultatif pour un RSS)",
      formCatLabel: "Catégorie",
      formSubmitBtn: "Ouvrir sur GitHub",
      toastCopied: "Texte vérifié copié !",
      toastDownloaded: "Carte PNG téléchargée ✨",
      toastSaved: "Ajouté aux favoris",
      toastUnsaved: "Retiré des favoris",
      toastLang: "Interface passée en Français",
      toastLoadError: "Impossible de charger data/verified_inbox.json",
      cardConfirmedLabel: "CONFIRMÉ PAR {n} MÉDIAS",
      cardSourcesLabel: "Sources :",
    },
  };

  const CAT_COLOR_MAP = {
    entertainment: { fg: "#c24932", bg: "#faedea" },
    curiosities: { fg: "#1a696c", bg: "#eaf3f3" },
    heartwarming: { fg: "#a96311", bg: "#faf2e6" },
    pets: { fg: "#396649", bg: "#ebf3ee" },
  };

  const state = {
    stories: [],
    stats: {},
    updatedAt: "",
    feeds: [],
    lang: "es",
    category: "all",
    onlyActiveLang: false,
    sourcesLangFilter: "all",
    search: "",
    sort: "sources",
    saved: new Set(),
    activeStoryId: null,
    shareFormat: "square",
    toastTimer: null,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ── Init ───────────────────────────────────────────────────────────────────

  async function init() {
    loadPreferences();
    bindEvents();
    $("#footer-year").textContent = String(new Date().getFullYear());

    try {
      const [inboxRes, sourcesRes] = await Promise.all([
        fetch("./data/verified_inbox.json", { cache: "no-cache" }),
        fetch("./data/sources.json", { cache: "no-cache" }),
      ]);
      if (!inboxRes.ok) throw new Error(`HTTP ${inboxRes.status}`);
      const inbox = await inboxRes.json();
      state.stories = Array.isArray(inbox.verifiedStories) ? inbox.verifiedStories : [];
      state.stats = inbox.stats || {};
      state.updatedAt = inbox.updatedAt || "";

      if (sourcesRes.ok) {
        const srcData = await sourcesRes.json();
        state.feeds = Array.isArray(srcData.feeds) ? srcData.feeds : [];
      }
    } catch (err) {
      console.error(err);
      showToast(t("toastLoadError"));
    }

    applyLanguage(state.lang, false);
    renderStats();
    renderFeed();
    renderSourcesDirectory();

    const params = new URLSearchParams(window.location.search);
    const storyParam = params.get("story");
    if (storyParam && findStory(storyParam)) {
      openReader(storyParam, false);
    }
  }

  function loadPreferences() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    const savedLang = safeGet(STORAGE_KEYS.lang);

    if (urlLang && I18N[urlLang]) state.lang = urlLang;
    else if (savedLang && I18N[savedLang]) state.lang = savedLang;

    try {
      const ids = JSON.parse(safeGet(STORAGE_KEYS.saved) || "[]");
      if (Array.isArray(ids)) state.saved = new Set(ids);
    } catch {
      state.saved = new Set();
    }
  }

  function safeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {
      // Ignore storage restrictions
    }
  }

  function t(key, vars = {}) {
    let str = (I18N[state.lang] && I18N[state.lang][key]) || I18N.es[key] || key;
    Object.entries(vars).forEach(([k, v]) => {
      str = str.replaceAll(`{${k}}`, String(v));
    });
    return str;
  }

  function getCategoryLabel(cat) {
    if (cat === "entertainment") return t("catEntertainment");
    if (cat === "curiosities") return t("catCuriosities");
    if (cat === "heartwarming") return t("catHeartwarming");
    if (cat === "pets") return t("catPets");
    return t("catAll");
  }

  function pickDisplaySource(story) {
    const sources = Array.isArray(story.sources) ? story.sources : [];
    // Prefer a confirming outlet in the active UI language — NEVER fabricate a translation
    const exact = sources.find((s) => s.sourceLang === state.lang);
    return exact || sources[0] || {};
  }

  function getUniqueOutletNames(story) {
    const seen = new Set();
    const out = [];
    for (const s of story.sources || []) {
      const key = s.outletGroup || s.sourceName;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(s);
    }
    return out;
  }

  function formatRelativeDate(isoStr) {
    if (!isoStr) return "";
    const date = new Date(isoStr);
    if (Number.isNaN(date.getTime())) return isoStr;
    try {
      return new Intl.DateTimeFormat(state.lang, {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(date);
    } catch {
      return isoStr.slice(0, 10);
    }
  }

  function formatTimestamp(isoStr) {
    if (!isoStr) return "";
    const date = new Date(isoStr);
    if (Number.isNaN(date.getTime())) return "";
    try {
      return new Intl.DateTimeFormat(state.lang, {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
    } catch {
      return isoStr;
    }
  }

  // ── Events ─────────────────────────────────────────────────────────────────

  function bindEvents() {
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang && nextLang !== state.lang) {
          applyLanguage(nextLang, true);
          renderStats();
          syncUrl(state.activeStoryId && $("#story-modal").classList.contains("is-open") ? state.activeStoryId : null);
          renderFeed(true);
          if ($("#story-modal").classList.contains("is-open") && state.activeStoryId) {
            populateReader(state.activeStoryId);
          }
          if ($("#share-modal").classList.contains("is-open") && state.activeStoryId) {
            populateShareStudio(state.activeStoryId);
          }
        }
      });
    });

    $$(".tab-btn[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat || "all";
        updateActiveTab();
        renderFeed(true);
      });
    });

    $("#lang-only-btn").addEventListener("click", () => {
      state.onlyActiveLang = !state.onlyActiveLang;
      $("#lang-only-btn").classList.toggle("is-active", state.onlyActiveLang);
      $("#lang-only-btn").setAttribute("aria-pressed", String(state.onlyActiveLang));
      renderFeed(true);
    });

    $("#brand-home").addEventListener("click", (e) => {
      e.preventDefault();
      state.category = "all";
      state.onlyActiveLang = false;
      state.search = "";
      $("#search-input").value = "";
      $("#lang-only-btn").classList.remove("is-active");
      $("#lang-only-btn").setAttribute("aria-pressed", "false");
      updateActiveTab();
      renderFeed(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    $("#search-input").addEventListener("input", (e) => {
      state.search = e.target.value.trim().toLowerCase();
      renderFeed();
    });

    $("#sort-select").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderFeed(true);
    });

    $("#open-submit-btn").addEventListener("click", () => openModal("submit-modal"));
    $("#callout-submit-btn").addEventListener("click", () => openModal("submit-modal"));
    $("#open-sources-btn").addEventListener("click", () => openModal("sources-modal"));
    $("#callout-sources-btn").addEventListener("click", () => openModal("sources-modal"));

    $$("#sources-lang-filters [data-src-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sourcesLangFilter = btn.dataset.srcLang || "all";
        $$("#sources-lang-filters [data-src-lang]").forEach((b) =>
          b.classList.toggle("is-active", b === btn)
        );
        renderSourcesDirectory();
      });
    });

    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $$(".modal-backdrop.is-open").forEach((m) => closeModal(m.id));
      }
    });

    $("#reader-share-btn").addEventListener("click", () => {
      if (state.activeStoryId) openShareStudio(state.activeStoryId);
    });

    $("#reader-save-btn").addEventListener("click", () => {
      if (state.activeStoryId) {
        toggleSave(state.activeStoryId);
        populateReader(state.activeStoryId);
      }
    });

    $$(".format-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.shareFormat = btn.dataset.format || "square";
        $$(".format-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        const story = findStory(state.activeStoryId);
        if (story) drawShareCard(story);
      });
    });

    $("#copy-share-btn").addEventListener("click", async () => {
      const text = $("#share-text-input").value;
      try {
        await navigator.clipboard.writeText(text);
        showToast(t("toastCopied"));
      } catch {
        const ta = $("#share-text-input");
        ta.select();
        document.execCommand("copy");
        showToast(t("toastCopied"));
      }
    });

    $("#download-card-btn").addEventListener("click", () => {
      const canvas = $("#share-canvas");
      const story = findStory(state.activeStoryId);
      if (!canvas || !story) return;
      try {
        const link = document.createElement("a");
        link.download = `chispa-verificado-${story.id}-${state.shareFormat}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
        showToast(t("toastDownloaded"));
      } catch (err) {
        console.error(err);
        drawShareCard(story, true);
      }
    });

    $("#submit-story-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#sub-title").value.trim();
      const url1 = $("#sub-url").value.trim();
      const url2 = $("#sub-url-2").value.trim();
      const cat = $("#sub-cat").value;
      const issueTitle = `[${cat.toUpperCase()}] ${title}`;
      const issueBody = [
        `**Categoría:** ${cat}`,
        `**Fuente 1:** ${url1}`,
        url2 ? `**Fuente 2 independiente:** ${url2}` : "**Tipo:** Propuesta de RSS",
      ].join("\n");
      const target = `${REPO_URL}/issues/new?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(issueBody)}`;
      window.open(target, "_blank", "noopener,noreferrer");
      closeModal("submit-modal");
      e.target.reset();
    });
  }

  // ── Language & Stats ───────────────────────────────────────────────────────

  function applyLanguage(lang, notify) {
    state.lang = lang;
    safeSet(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang;
    document.title = t("pageTitle");

    const descMeta = $('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", t("metaDesc"));

    $$(".lang-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.lang === lang);
    });

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = t(key, { n: state.feeds.length || 38 });
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    $("#lang-only-btn").textContent = t("onlyLangBtn");

    if (notify) showToast(t("toastLang"));
  }

  function renderStats() {
    $("#stat-feeds").textContent = String(state.stats.feedsOk ?? state.feeds.length ?? 0);
    $("#stat-scanned").textContent = String(state.stats.totalItemsScanned ?? 0);
    $("#stat-verified").textContent = String(state.stats.verifiedStoriesCount ?? state.stories.length);
    $("#stat-quarantined").textContent = String(state.stats.quarantinedSingleSourceCount ?? 0);
    const ts = formatTimestamp(state.updatedAt);
    $("#updated-meta").textContent = ts ? `${t("updatedPrefix")} ${ts}` : "";
  }

  function syncUrl(storyId = null) {
    const params = new URLSearchParams(window.location.search);
    params.set("lang", state.lang);
    if (storyId) params.set("story", storyId);
    else params.delete("story");
    window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
  }

  function getStoryShareUrl(storyId) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", state.lang);
    url.searchParams.set("story", storyId);
    url.hash = "";
    return url.toString();
  }

  function updateActiveTab() {
    $$(".tab-btn[data-cat]").forEach((b) => {
      const active = b.dataset.cat === state.category;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  function updateCounts() {
    const catCount = (cat) =>
      state.stories.filter((s) => s.primaryCategory === cat || (s.categories || []).includes(cat)).length;

    $("#count-all").textContent = String(state.stories.length);
    $("#count-entertainment").textContent = String(catCount("entertainment"));
    $("#count-curiosities").textContent = String(catCount("curiosities"));
    $("#count-heartwarming").textContent = String(catCount("heartwarming"));
    $("#count-pets").textContent = String(catCount("pets"));
    $("#count-saved").textContent = String(state.saved.size);
  }

  // ── Filtering & Rendering ──────────────────────────────────────────────────

  function getFilteredStories() {
    const list = state.stories.filter((story) => {
      if (state.category === "saved" && !state.saved.has(story.id)) return false;
      if (
        state.category !== "all" &&
        state.category !== "saved" &&
        story.primaryCategory !== state.category &&
        !(story.categories || []).includes(state.category)
      ) {
        return false;
      }

      if (state.onlyActiveLang && !(story.languagesFound || []).includes(state.lang)) {
        return false;
      }

      if (state.search) {
        const hay = [
          story.referenceTitle,
          ...(story.sources || []).map((s) => `${s.title} ${s.snippet} ${s.sourceName}`),
          getCategoryLabel(story.primaryCategory),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(state.search)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (state.sort === "recent") {
      sorted.sort((a, b) => (b.latestPublishedAt || "").localeCompare(a.latestPublishedAt || ""));
    } else {
      sorted.sort((a, b) => {
        if (b.independentOutletCount !== a.independentOutletCount) {
          return b.independentOutletCount - a.independentOutletCount;
        }
        return (b.latestPublishedAt || "").localeCompare(a.latestPublishedAt || "");
      });
    }
    return sorted;
  }

  function renderFeed(animate = false) {
    updateCounts();
    const container = $("#feed-container");
    const items = getFilteredStories();

    if (animate) {
      container.classList.remove("feed-fade");
      void container.offsetWidth;
      container.classList.add("feed-fade");
    }

    if (items.length === 0) {
      const isSaved = state.category === "saved";
      container.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(isSaved ? t("emptySavedTitle") : t("emptyTitle"))}</h3>
          <p>${escapeHtml(isSaved ? t("emptySavedBody") : t("emptyBody"))}</p>
          <button type="button" class="btn-secondary" id="empty-reset-btn">${escapeHtml(t("resetBtn"))}</button>
        </div>
      `;
      $("#empty-reset-btn").addEventListener("click", () => {
        state.category = "all";
        state.onlyActiveLang = false;
        state.search = "";
        $("#search-input").value = "";
        $("#lang-only-btn").classList.remove("is-active");
        $("#lang-only-btn").setAttribute("aria-pressed", "false");
        updateActiveTab();
        renderFeed(true);
      });
      return;
    }

    const useLeadLayout =
      state.category === "all" && !state.search && !state.onlyActiveLang && items.length >= 3 && state.sort === "sources";

    if (useLeadLayout) {
      const hero = items[0];
      const spotlight = items[1];
      const rest = items.slice(2);
      container.innerHTML = `
        <div class="lead-grid">
          ${renderCardHtml(hero, "is-hero")}
          ${renderCardHtml(spotlight, "is-spotlight")}
        </div>
        <div class="stories-grid">
          ${rest.map((s) => renderCardHtml(s, "")).join("")}
        </div>
      `;
    } else {
      const singleClass = items.length === 1 ? " is-single" : "";
      container.innerHTML = `
        <div class="stories-grid${singleClass}">
          ${items.map((s) => renderCardHtml(s, "")).join("")}
        </div>
      `;
    }

    // Upgrade any broken external thumbnail gracefully to a clean typographic card
    container.querySelectorAll(".story-media img").forEach((img) => {
      img.addEventListener("error", () => {
        const media = img.closest(".story-media");
        const card = img.closest(".story-card");
        if (media) media.remove();
        if (card) card.classList.add("is-text-only");
      });
    });

    bindCardActions(container);
  }

  function renderCardHtml(story, modifierClass) {
    const primary = pickDisplaySource(story);
    const outlets = getUniqueOutletNames(story);
    const saved = state.saved.has(story.id);
    const hasImg = Boolean(story.imageUrl);
    const cardClasses = [
      "story-card",
      modifierClass,
      hasImg ? "" : "is-text-only",
    ]
      .filter(Boolean)
      .join(" ");
    const bookmarkFill = saved ? "currentColor" : "none";
    const dateLabel = formatRelativeDate(story.latestPublishedAt || primary.publishedIso);
    const origLang = (primary.sourceLang || "en").toUpperCase();
    const showOrigTag = primary.sourceLang !== state.lang;

    const mediaHtml = hasImg
      ? `
        <div class="story-media" data-action="read" data-id="${escapeAttr(story.id)}">
          <img
            src="${escapeAttr(story.imageUrl)}"
            alt="${escapeAttr(primary.title || story.referenceTitle)}"
            loading="${modifierClass === "is-hero" ? "eager" : "lazy"}"
            referrerpolicy="no-referrer"
          />
        </div>
      `
      : "";

    const sourceChips = outlets
      .slice(0, 4)
      .map(
        (s) => `
        <a
          class="source-chip"
          href="${escapeAttr(s.sourceUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          title="${escapeAttr(s.title)}"
        >
          <span>${escapeHtml(s.sourceName)}</span>
          <span class="source-chip-lang">${escapeHtml((s.sourceLang || "").toUpperCase())}</span>
        </a>
      `
      )
      .join("");

    return `
      <article class="${cardClasses}" data-story-id="${escapeAttr(story.id)}">
        ${mediaHtml}
        <div class="story-body">
          <div class="story-meta-top">
            <span class="cat-badge" data-cat="${escapeAttr(story.primaryCategory)}">
              ${escapeHtml(getCategoryLabel(story.primaryCategory))}
            </span>
            <span class="verified-badge">
              ${escapeHtml(t("outletsBadge", { n: story.independentOutletCount }))}
            </span>
          </div>

          <h2 class="story-title" data-action="read" data-id="${escapeAttr(story.id)}">
            ${escapeHtml(primary.title || story.referenceTitle)}
          </h2>
          ${
            primary.snippet
              ? `<p class="story-excerpt">${escapeHtml(primary.snippet)}</p>`
              : `<p class="story-excerpt"></p>`
          }

          <div class="source-chips-row">${sourceChips}</div>

          <div class="story-footer">
            <div class="story-date-row">
              <span>${escapeHtml(dateLabel)}</span>
              ${
                showOrigTag
                  ? `<span class="lang-chip">${escapeHtml(t("originalTag", { lang: origLang }))}</span>`
                  : ""
              }
            </div>

            <div class="card-actions">
              <button
                type="button"
                class="icon-btn ${saved ? "is-saved" : ""}"
                data-action="save"
                data-id="${escapeAttr(story.id)}"
                aria-label="${escapeAttr(t("saveAria"))}"
                aria-pressed="${saved}"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="${bookmarkFill}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              </button>
              <button
                type="button"
                class="btn-share-chip"
                data-action="share"
                data-id="${escapeAttr(story.id)}"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="18" cy="5" r="3"></circle>
                  <circle cx="6" cy="12" r="3"></circle>
                  <circle cx="18" cy="19" r="3"></circle>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                </svg>
                ${escapeHtml(t("shareBtn"))}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindCardActions(root) {
    root.querySelectorAll('[data-action="read"]').forEach((el) => {
      el.addEventListener("click", () => openReader(el.dataset.id));
    });
    root.querySelectorAll('[data-action="save"]').forEach((el) => {
      el.addEventListener("click", () => toggleSave(el.dataset.id));
    });
    root.querySelectorAll('[data-action="share"]').forEach((el) => {
      el.addEventListener("click", () => openShareStudio(el.dataset.id));
    });
  }

  function findStory(id) {
    return state.stories.find((s) => s.id === id) || null;
  }

  function toggleSave(id) {
    if (state.saved.has(id)) {
      state.saved.delete(id);
      showToast(t("toastUnsaved"));
    } else {
      state.saved.add(id);
      showToast(t("toastSaved"));
    }
    safeSet(STORAGE_KEYS.saved, JSON.stringify([...state.saved]));
    renderFeed();
  }

  // ── Reader Modal (All Confirming Sources) ──────────────────────────────────

  function openReader(storyId, updateUrl = true) {
    state.activeStoryId = storyId;
    populateReader(storyId);
    openModal("story-modal");
    if (updateUrl) syncUrl(storyId);
  }

  function populateReader(storyId) {
    const story = findStory(storyId);
    if (!story) return;
    const primary = pickDisplaySource(story);
    const saved = state.saved.has(story.id);
    const cover = $("#reader-cover");
    const img = $("#reader-image");

    if (story.imageUrl) {
      cover.classList.remove("is-hidden");
      img.onerror = () => cover.classList.add("is-hidden");
      img.src = story.imageUrl;
      img.alt = primary.title || story.referenceTitle;
    } else {
      cover.classList.add("is-hidden");
      img.src = "";
    }

    const catEl = $("#reader-cat");
    catEl.dataset.cat = story.primaryCategory;
    catEl.textContent = getCategoryLabel(story.primaryCategory);

    $("#reader-verified-badge").textContent = t("outletsBadge", {
      n: story.independentOutletCount,
    });

    $("#reader-title").textContent = primary.title || story.referenceTitle;
    $("#reader-meta").innerHTML = `
      <span>${escapeHtml(formatTimestamp(story.latestPublishedAt))}</span>
      <span>${escapeHtml((story.languagesFound || []).map((l) => l.toUpperCase()).join(" · "))}</span>
    `;

    // Show every confirming outlet verbatim so the reader can verify independently
    const sortedSources = [...(story.sources || [])].sort((a, b) => {
      if (a.sourceLang === state.lang && b.sourceLang !== state.lang) return -1;
      if (b.sourceLang === state.lang && a.sourceLang !== state.lang) return 1;
      return (b.publishedIso || "").localeCompare(a.publishedIso || "");
    });

    $("#reader-sources-list").innerHTML = sortedSources
      .map(
        (src) => `
        <div class="confirming-source-card">
          <div class="confirming-source-head">
            <span class="confirming-source-name">
              <span class="lang-chip">${escapeHtml((src.sourceLang || "").toUpperCase())}</span>
              ${escapeHtml(src.sourceName)}
            </span>
            <span class="confirming-source-date">${escapeHtml(formatRelativeDate(src.publishedIso))}</span>
          </div>
          <h3 class="confirming-source-title">${escapeHtml(src.title)}</h3>
          ${
            src.snippet
              ? `<p class="confirming-source-snippet">${escapeHtml(src.snippet)}</p>`
              : ""
          }
          <a
            class="confirming-source-link"
            href="${escapeAttr(src.sourceUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${escapeHtml(t("openOutletBtn", { outlet: src.sourceName }))} <span aria-hidden="true">↗</span>
          </a>
        </div>
      `
      )
      .join("");

    $("#reader-save-btn").textContent = saved ? `★ ${t("savedBtn")}` : `☆ ${t("saveBtn")}`;
  }

  // ── Share Studio (Photo if CORS-safe, otherwise Typographic Verified Card) ─

  function openShareStudio(storyId) {
    state.activeStoryId = storyId;
    populateShareStudio(storyId);
    openModal("share-modal");
  }

  function populateShareStudio(storyId) {
    const story = findStory(storyId);
    if (!story) return;
    const primary = pickDisplaySource(story);
    const outlets = getUniqueOutletNames(story).map((s) => s.sourceName);
    const shareUrl = getStoryShareUrl(story.id);
    const badge = t("outletsBadge", { n: story.independentOutletCount });
    const caption = `${badge}\n${primary.title || story.referenceTitle}\n\n${t("cardSourcesLabel")} ${outlets.join(", ")}\n${shareUrl}`;

    $("#share-text-input").value = caption;
    $("#share-whatsapp").href = `https://wa.me/?text=${encodeURIComponent(caption)}`;
    $("#share-telegram").href = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(primary.title || story.referenceTitle)}`;
    $("#share-x").href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${primary.title || story.referenceTitle} (${outlets.slice(0, 2).join(" + ")})`)}&url=${encodeURIComponent(shareUrl)}`;

    drawShareCard(story);
  }

  function drawShareCard(story, forceTypographic = false) {
    const canvas = $("#share-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const isStory = state.shareFormat === "story";
    const W = 1080;
    const H = isStory ? 1920 : 1080;
    canvas.width = W;
    canvas.height = H;

    if (!forceTypographic && story.imageUrl) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          paintCard(ctx, W, H, isStory, story, img);
          // Test CORS cleanliness so Download PNG never fails silently
          canvas.toDataURL("image/png");
        } catch {
          paintCard(ctx, W, H, isStory, story, null);
        }
      };
      img.onerror = () => paintCard(ctx, W, H, isStory, story, null);
      img.src = story.imageUrl;
      // Immediate crisp typographic preview while image resolves
      paintCard(ctx, W, H, isStory, story, null);
    } else {
      paintCard(ctx, W, H, isStory, story, null);
    }
  }

  function paintCard(ctx, W, H, isStory, story, img) {
    const primary = pickDisplaySource(story);
    const outlets = getUniqueOutletNames(story).map((s) => s.sourceName);
    const pad = isStory ? 72 : 60;

    // Warm editorial paper background
    ctx.fillStyle = "#faf7f2";
    ctx.fillRect(0, 0, W, H);

    // Subtle hairline editorial frame
    ctx.strokeStyle = "rgba(31,25,22,0.08)";
    ctx.lineWidth = 2;
    roundRect(ctx, 26, 26, W - 52, H - 52, 28);
    ctx.stroke();

    // Brand header
    ctx.fillStyle = "#1f1916";
    ctx.font = '700 44px "Fraunces", Georgia, serif';
    ctx.textBaseline = "middle";
    ctx.fillText("Chispa.", pad, isStory ? 110 : 86);

    // Verified green pill top right
    const badgeText = t("cardConfirmedLabel", { n: story.independentOutletCount });
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    const badgeW = ctx.measureText(badgeText).width + 42;
    ctx.fillStyle = "#ebf3ee";
    roundRect(ctx, W - pad - badgeW, (isStory ? 110 : 86) - 24, badgeW, 48, 24);
    ctx.fill();
    ctx.fillStyle = "#265437";
    ctx.textAlign = "right";
    ctx.fillText(badgeText, W - pad - 21, isStory ? 111 : 87);
    ctx.textAlign = "left";

    const catColor = CAT_COLOR_MAP[story.primaryCategory] || { fg: "#1f1916", bg: "#eee7dc" };
    const catText = getCategoryLabel(story.primaryCategory).toUpperCase();

    if (img) {
      const imgY = isStory ? 185 : 146;
      const imgH = isStory ? 890 : 480;
      ctx.save();
      roundRect(ctx, pad, imgY, W - pad * 2, imgH, 26);
      ctx.clip();
      drawCoverImage(ctx, img, pad, imgY, W - pad * 2, imgH);
      ctx.restore();

      const pillY = imgY + imgH + (isStory ? 60 : 38);
      ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
      const pw = ctx.measureText(catText).width + 38;
      ctx.fillStyle = catColor.bg;
      roundRect(ctx, pad, pillY, pw, 44, 22);
      ctx.fill();
      ctx.fillStyle = catColor.fg;
      ctx.fillText(catText, pad + 19, pillY + 23);

      ctx.fillStyle = "#1f1916";
      ctx.font = isStory
        ? '600 62px "Fraunces", Georgia, serif'
        : '600 44px "Fraunces", Georgia, serif';
      wrapText(
        ctx,
        primary.title || story.referenceTitle,
        pad,
        pillY + (isStory ? 112 : 90),
        W - pad * 2,
        isStory ? 76 : 54,
        isStory ? 5 : 3
      );
    } else {
      // Elevated typographic press-brief layout
      const pillY = isStory ? 340 : 210;
      ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
      const pw = ctx.measureText(catText).width + 44;
      ctx.fillStyle = catColor.bg;
      roundRect(ctx, pad, pillY, pw, 50, 25);
      ctx.fill();
      ctx.fillStyle = catColor.fg;
      ctx.fillText(catText, pad + 22, pillY + 26);

      ctx.fillStyle = "#1f1916";
      ctx.font = isStory
        ? '600 72px "Fraunces", Georgia, serif'
        : '600 54px "Fraunces", Georgia, serif';
      const afterTitleY = wrapText(
        ctx,
        primary.title || story.referenceTitle,
        pad,
        pillY + (isStory ? 128 : 112),
        W - pad * 2,
        isStory ? 88 : 66,
        isStory ? 6 : 4
      );

      if (primary.snippet) {
        ctx.fillStyle = "#5e5047";
        ctx.font = isStory
          ? '400 34px "Plus Jakarta Sans", sans-serif'
          : '400 26px "Plus Jakarta Sans", sans-serif';
        wrapText(
          ctx,
          primary.snippet,
          pad,
          afterTitleY + (isStory ? 84 : 62),
          W - pad * 2,
          isStory ? 48 : 38,
          isStory ? 5 : 3
        );
      }
    }

    // Footer with ALL confirming outlets cited
    const footerY = H - (isStory ? 112 : 76);
    ctx.strokeStyle = "rgba(31,25,22,0.12)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, footerY - 46);
    ctx.lineTo(W - pad, footerY - 46);
    ctx.stroke();

    ctx.fillStyle = "#5e5047";
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    wrapText(
      ctx,
      `${t("cardSourcesLabel")} ${outlets.join(" · ")}`,
      pad,
      footerY - 6,
      W - pad * 2 - 280,
      30,
      2
    );

    ctx.fillStyle = "#c24932";
    ctx.textAlign = "right";
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("foliria.github.io/chispa-news", W - pad, footerY - 6);
    ctx.textAlign = "left";
  }

  function drawCoverImage(ctx, img, x, y, w, h) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = w / h;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;
    let sx = 0;
    let sy = 0;
    if (imgRatio > boxRatio) {
      sw = sh * boxRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = sw / boxRatio;
      sy = (img.naturalHeight - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || "").split(/\s+/);
    let line = "";
    let count = 0;
    let curY = y;

    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        count++;
        if (count >= maxLines) {
          ctx.fillText(`${line.trim()}…`, x, curY);
          return curY;
        }
        ctx.fillText(line, x, curY);
        line = words[i];
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, x, curY);
    return curY;
  }

  // ── Verified Sources Directory ─────────────────────────────────────────────

  function renderSourcesDirectory() {
    const grid = $("#sources-grid");
    if (!grid) return;
    const filtered = state.feeds.filter(
      (f) => state.sourcesLangFilter === "all" || f.lang === state.sourcesLangFilter
    );

    grid.innerHTML = filtered
      .map(
        (f) => `
        <a class="source-dir-card" href="${escapeAttr(f.url)}" target="_blank" rel="noopener noreferrer">
          <div class="source-dir-top">
            <span class="source-dir-name">${escapeHtml(f.name)}</span>
            <span class="lang-chip">${escapeHtml((f.lang || "").toUpperCase())}</span>
          </div>
          <span class="source-dir-meta">
            ${escapeHtml(getCategoryLabel(f.category))} · outletGroup: ${escapeHtml(f.outletGroup)}
          </span>
        </a>
      `
      )
      .join("");
  }

  // ── Modal & Toast Helpers ──────────────────────────────────────────────────

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if ($$(".modal-backdrop.is-open").length === 0) {
      document.body.style.overflow = "";
    }
    if (id === "story-modal") syncUrl(null);
  }

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
