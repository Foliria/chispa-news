/* ============================================================================
   CHISPA NEWS — Multilingual News Aggregator & Shareable Card Studio
   Single reading-language experience (ES / EN / PT / FR) across the entire UI
   ============================================================================ */

(() => {
  "use strict";

  const REPO_URL = "https://github.com/Foliria/chispa-news";
  const DATA_VER = "20261230c";
  const STORAGE_KEYS = {
    lang: "chispa_lang",
    saved: "chispa_verified_saved_ids",
  };

  const I18N = {
    es: {
      pageTitle: "Chispa — Realeza, farándula, curiosidades, notas tiernas y mascotas",
      metaDesc:
        "Agregador multilingüe de realeza, farándula, cultura, curiosidades del mundo, notas tiernas y mascotas, disponible en español, inglés, portugués y francés.",
      brandHomeAria: "Chispa Inicio",
      langGroupAria: "Idioma de lectura",
      controlsAria: "Categorías y filtros",
      sortAria: "Ordenar historias",
      closeAria: "Cerrar",
      canvasAria: "Vista previa de tarjeta",
      eyebrow: "Edición Global · ES · EN · PT · FR",
      heroTitle:
        "Realeza, farándula y curiosidades del mundo listas para leer en tu idioma.",
      heroSubtitle:
        "Selección internacional de cultura pop, casas reales, hallazgos curiosos y buenas historias con comentarios editoriales en español, inglés, portugués y francés.",
      sourcesBtn: "Medios",
      suggestBtn: "Sugerir nota",
      updatedPrefix: "Edición actualizada",
      catAll: "Todo",
      catRoyalty: "Realeza",
      catEntertainment: "Farándula",
      catCuriosities: "Curiosidades",
      catHeartwarming: "Notas tiernas",
      catPets: "Mascotas",
      catSaved: "Guardados",
      searchPlaceholder: "Buscar historias...",
      sortFeatured: "Destacadas",
      sortRecent: "Más recientes",
      sourcesCount: "{n} medios",
      shareBtn: "Compartir",
      saveAria: "Guardar historia",
      savedBtn: "Guardado",
      saveBtn: "Guardar",
      loadMoreBtn: "Cargar más historias",
      showingMeta: "Mostrando {shown} de {total} historias",
      readerSourcesHeading: "Cobertura internacional",
      openOutletBtn: "Leer en {outlet}",
      createCardBtn: "Crear tarjeta para compartir",
      studioTitle: "Estudio de tarjetas",
      studioSubtitle:
        "Descarga una tarjeta PNG lista para publicar en el idioma actual o compártela directamente.",
      studioFormatLabel: "Formato visual",
      formatSquare: "Feed 1:1",
      formatStory: "Historia 9:16",
      studioCopyLabel: "Texto sugerido",
      copyLinkBtn: "Copiar texto",
      downloadPngBtn: "Descargar tarjeta PNG",
      sourcesModalTitle: "Medios internacionales",
      sourcesModalSubtitle:
        "Chispa consulta publicaciones en español, inglés, portugués y francés para ofrecer cada historia en el idioma de lectura que elijas.",
      calloutTitle: "¿Viste una historia curiosa o digna de compartir?",
      calloutBody:
        "Chispa consulta medios internacionales en cuatro idiomas y adapta toda la portada para leerla en español, inglés, portugués o francés.",
      calloutSourcesCta: "Ver medios",
      calloutCta: "Sugerir una historia",
      footerNote:
        "Chispa reúne historias de medios internacionales en español, inglés, portugués y francés, con enlace directo a cada fuente original.",
      footerPrivacy: "Privacidad",
      footerCookies: "Cookies",
      footerAds: "Publicidad",
      footerJson: "Feed JSON",
      footerSources: "Medios JSON",
      emptyTitle: "No hay historias en esta sección ahora mismo",
      emptyBody:
        "Prueba otra categoría o término de búsqueda para seguir explorando la edición actual.",
      emptySavedTitle: "Aún no tienes historias guardadas",
      emptySavedBody: "Toca el marcador en cualquier tarjeta para conservarla aquí.",
      resetBtn: "Ver todas",
      submitModalTitle: "Sugerir una historia o medio",
      submitModalSubtitle:
        "Comparte el enlace de una historia interesante o de un medio internacional en cualquier idioma para revisarlo e incluirlo en Chispa.",
      formTitleLabel: "Titular o nombre del medio",
      formTitlePh: "Ej. Hallazgo curioso o nombre del medio...",
      formUrlLabel: "Enlace principal",
      formUrl2Label: "Segundo enlace (opcional)",
      formCatLabel: "Categoría",
      formSubmitBtn: "Abrir propuesta en GitHub",
      toastCopied: "¡Texto y enlace copiados!",
      toastDownloaded: "Tarjeta PNG descargada ✨",
      toastSaved: "Historia guardada",
      toastUnsaved: "Eliminada de guardados",
      toastLang: "Idioma de lectura en Español",
      toastLoadError: "No se pudo cargar la edición actual",
      cardEditionLabel: "EDICIÓN ES",
      cardSourcesLabel: "Fuentes",
    },
    en: {
      pageTitle: "Chispa — Royalty, pop culture, curiosities, heartwarming stories & pets",
      metaDesc:
        "Multilingual aggregator for royalty, entertainment, culture, world curiosities, heartwarming notes, and pets—available in Spanish, English, Portuguese, and French.",
      brandHomeAria: "Chispa Home",
      langGroupAria: "Reading language",
      controlsAria: "Categories and filters",
      sortAria: "Sort stories",
      closeAria: "Close",
      canvasAria: "Share card preview",
      eyebrow: "Global Edition · ES · EN · PT · FR",
      heroTitle:
        "Royalty, pop culture, and world curiosities ready to read in your language.",
      heroSubtitle:
        "An international edition of entertainment, royal houses, curious discoveries, and feel-good reads with full commentary in Spanish, English, Portuguese, and French.",
      sourcesBtn: "Outlets",
      suggestBtn: "Suggest story",
      updatedPrefix: "Edition updated",
      catAll: "All",
      catRoyalty: "Royalty",
      catEntertainment: "Pop & Celeb",
      catCuriosities: "Curiosities",
      catHeartwarming: "Heartwarming",
      catPets: "Pets",
      catSaved: "Saved",
      searchPlaceholder: "Search stories...",
      sortFeatured: "Featured",
      sortRecent: "Latest",
      sourcesCount: "{n} outlets",
      shareBtn: "Share",
      saveAria: "Bookmark story",
      savedBtn: "Saved",
      saveBtn: "Save",
      loadMoreBtn: "Load more stories",
      showingMeta: "Showing {shown} of {total} stories",
      readerSourcesHeading: "International coverage",
      openOutletBtn: "Read on {outlet}",
      createCardBtn: "Create shareable card",
      studioTitle: "Share card studio",
      studioSubtitle:
        "Download a ready-to-post PNG card in the active reading language or share it directly.",
      studioFormatLabel: "Visual format",
      formatSquare: "Feed 1:1",
      formatStory: "Story 9:16",
      studioCopyLabel: "Suggested caption",
      copyLinkBtn: "Copy caption",
      downloadPngBtn: "Download PNG card",
      sourcesModalTitle: "International outlets",
      sourcesModalSubtitle:
        "Chispa draws from publications in Spanish, English, Portuguese, and French so every story can be read in the language you choose.",
      calloutTitle: "Spotted a curious or share-worthy story?",
      calloutBody:
        "Chispa follows international press across four languages and translates the full front page into Spanish, English, Portuguese, or French.",
      calloutSourcesCta: "View outlets",
      calloutCta: "Suggest a story",
      footerNote:
        "Chispa gathers stories from international publications in Spanish, English, Portuguese, and French, with direct links to every original source.",
      footerPrivacy: "Privacy",
      footerCookies: "Cookies",
      footerAds: "Advertising",
      footerJson: "JSON Feed",
      footerSources: "Outlets JSON",
      emptyTitle: "No stories in this section right now",
      emptyBody:
        "Try another category or keyword to keep exploring the current edition.",
      emptySavedTitle: "No saved stories yet",
      emptySavedBody: "Tap the bookmark icon on any card to keep it here.",
      resetBtn: "Show all",
      submitModalTitle: "Suggest a story or outlet",
      submitModalSubtitle:
        "Share a link to an interesting story or international outlet in any language for review and inclusion in Chispa.",
      formTitleLabel: "Headline or outlet name",
      formTitlePh: "E.g. Curious discovery or outlet name...",
      formUrlLabel: "Primary link",
      formUrl2Label: "Second link (optional)",
      formCatLabel: "Category",
      formSubmitBtn: "Open draft on GitHub",
      toastCopied: "Caption & link copied!",
      toastDownloaded: "PNG card downloaded ✨",
      toastSaved: "Story saved",
      toastUnsaved: "Removed from saved",
      toastLang: "Reading language set to English",
      toastLoadError: "Could not load the current edition",
      cardEditionLabel: "EN EDITION",
      cardSourcesLabel: "Sources",
    },
    pt: {
      pageTitle: "Chispa — Realeza, fama, curiosidades, fofuras e pets",
      metaDesc:
        "Agregador multilíngue de realeza, fama, cultura, curiosidades do mundo, fofuras e pets, disponível em espanhol, inglês, português e francês.",
      brandHomeAria: "Chispa Início",
      langGroupAria: "Idioma de leitura",
      controlsAria: "Categorias e filtros",
      sortAria: "Ordenar histórias",
      closeAria: "Fechar",
      canvasAria: "Pré-visualização do cartão",
      eyebrow: "Edição Global · ES · EN · PT · FR",
      heroTitle:
        "Realeza, fama e curiosidades do mundo prontas para ler no seu idioma.",
      heroSubtitle:
        "Curadoria internacional de cultura pop, casas reais, descobertas curiosas e boas histórias com comentários editoriais em espanhol, inglês, português e francês.",
      sourcesBtn: "Veículos",
      suggestBtn: "Sugerir pauta",
      updatedPrefix: "Edição atualizada",
      catAll: "Tudo",
      catRoyalty: "Realeza",
      catEntertainment: "Fama",
      catCuriosities: "Curiosidades",
      catHeartwarming: "Fofuras",
      catPets: "Pets",
      catSaved: "Salvos",
      searchPlaceholder: "Buscar histórias...",
      sortFeatured: "Destaques",
      sortRecent: "Mais recentes",
      sourcesCount: "{n} veículos",
      shareBtn: "Compartilhar",
      saveAria: "Salvar história",
      savedBtn: "Salvo",
      saveBtn: "Salvar",
      loadMoreBtn: "Carregar mais histórias",
      showingMeta: "Mostrando {shown} de {total} histórias",
      readerSourcesHeading: "Cobertura internacional",
      openOutletBtn: "Ler em {outlet}",
      createCardBtn: "Criar cartão para compartilhar",
      studioTitle: "Estúdio de cartões",
      studioSubtitle:
        "Baixe um cartão PNG pronto para publicar no idioma de leitura atual ou compartilhe diretamente.",
      studioFormatLabel: "Formato visual",
      formatSquare: "Feed 1:1",
      formatStory: "Story 9:16",
      studioCopyLabel: "Texto sugerido",
      copyLinkBtn: "Copiar texto",
      downloadPngBtn: "Baixar cartão PNG",
      sourcesModalTitle: "Veículos internacionais",
      sourcesModalSubtitle:
        "O Chispa acompanha publicações em espanhol, inglês, português e francês para oferecer cada história no idioma de leitura escolhido.",
      calloutTitle: "Viu uma história curiosa ou que vale compartilhar?",
      calloutBody:
        "O Chispa acompanha a imprensa internacional em quatro idiomas e traduz toda a página para espanhol, inglês, português ou francês.",
      calloutSourcesCta: "Ver veículos",
      calloutCta: "Sugerir uma história",
      footerNote:
        "Chispa reúne histórias de veículos internacionais em espanhol, inglês, português e francês, com link direto para cada fonte original.",
      footerPrivacy: "Privacidade",
      footerCookies: "Cookies",
      footerAds: "Publicidade",
      footerJson: "Feed JSON",
      footerSources: "Veículos JSON",
      emptyTitle: "Nenhuma história nesta seção no momento",
      emptyBody:
        "Experimente outra categoria ou palavra-chave para continuar explorando a edição atual.",
      emptySavedTitle: "Você ainda não salvou histórias",
      emptySavedBody: "Toque no marcador em qualquer cartão para guardar aqui.",
      resetBtn: "Ver todas",
      submitModalTitle: "Sugerir uma história ou veículo",
      submitModalSubtitle:
        "Envie o link de uma história interessante ou de um veículo internacional em qualquer idioma para revisão e inclusão no Chispa.",
      formTitleLabel: "Título ou nome do veículo",
      formTitlePh: "Ex. Descoberta curiosa ou nome do veículo...",
      formUrlLabel: "Link principal",
      formUrl2Label: "Segundo link (opcional)",
      formCatLabel: "Categoria",
      formSubmitBtn: "Abrir proposta no GitHub",
      toastCopied: "Texto e link copiados!",
      toastDownloaded: "Cartão PNG baixado ✨",
      toastSaved: "História salva",
      toastUnsaved: "Removida dos salvos",
      toastLang: "Idioma de leitura em Português",
      toastLoadError: "Não foi possível carregar a edição atual",
      cardEditionLabel: "EDIÇÃO PT",
      cardSourcesLabel: "Fontes",
    },
    fr: {
      pageTitle: "Chispa — Royauté, people, curiosités, douceurs et animaux",
      metaDesc:
        "Agrégateur multilingue de royauté, people, culture, curiosités du monde, bonnes nouvelles et animaux, disponible en espagnol, anglais, portugais et français.",
      brandHomeAria: "Chispa Accueil",
      langGroupAria: "Langue de lecture",
      controlsAria: "Catégories et filtres",
      sortAria: "Trier les histoires",
      closeAria: "Fermer",
      canvasAria: "Aperçu de la carte",
      eyebrow: "Édition Globale · ES · EN · PT · FR",
      heroTitle:
        "Royauté, people et curiosités du monde à lire dans votre langue.",
      heroSubtitle:
        "Sélection internationale de culture pop, familles royales, découvertes insolites et beaux récits accompagnés de commentaires éditoriaux en espagnol, anglais, portugais et français.",
      sourcesBtn: "Médias",
      suggestBtn: "Suggérer",
      updatedPrefix: "Édition mise à jour",
      catAll: "Tout",
      catRoyalty: "Royauté",
      catEntertainment: "People",
      catCuriosities: "Curiosités",
      catHeartwarming: "Douceurs",
      catPets: "Animaux",
      catSaved: "Favoris",
      searchPlaceholder: "Rechercher...",
      sortFeatured: "À la une",
      sortRecent: "Récentes",
      sourcesCount: "{n} médias",
      shareBtn: "Partager",
      saveAria: "Enregistrer l’histoire",
      savedBtn: "Enregistré",
      saveBtn: "Sauvegarder",
      loadMoreBtn: "Afficher plus d’histoires",
      showingMeta: "Affichage de {shown} sur {total} histoires",
      readerSourcesHeading: "Couverture internationale",
      openOutletBtn: "Lire sur {outlet}",
      createCardBtn: "Créer une carte à partager",
      studioTitle: "Studio de cartes",
      studioSubtitle:
        "Téléchargez une carte PNG prête à publier dans la langue de lecture active ou partagez-la directement.",
      studioFormatLabel: "Format visuel",
      formatSquare: "Post 1:1",
      formatStory: "Story 9:16",
      studioCopyLabel: "Texte suggéré",
      copyLinkBtn: "Copier le texte",
      downloadPngBtn: "Télécharger la carte PNG",
      sourcesModalTitle: "Médias internationaux",
      sourcesModalSubtitle:
        "Chispa suit des publications en espagnol, anglais, portugais et français afin de proposer chaque histoire dans la langue de lecture de votre choix.",
      calloutTitle: "Vous avez repéré une histoire insolite à partager ?",
      calloutBody:
        "Chispa suit la presse internationale en quatre langues et adapte toute la une pour la lire en espagnol, anglais, portugais ou français.",
      calloutSourcesCta: "Voir les médias",
      calloutCta: "Suggérer une histoire",
      footerNote:
        "Chispa rassemble des histoires issues de médias internationaux en espagnol, anglais, portugais et français, avec un lien direct vers chaque source originale.",
      footerPrivacy: "Confidentialité",
      footerCookies: "Cookies",
      footerAds: "Publicité",
      footerJson: "Flux JSON",
      footerSources: "Médias JSON",
      emptyTitle: "Aucune histoire dans cette rubrique pour le moment",
      emptyBody:
        "Essayez une autre catégorie ou un autre mot-clé pour poursuivre la lecture.",
      emptySavedTitle: "Aucun favori pour l’instant",
      emptySavedBody: "Touchez le signet sur une carte pour la retrouver ici.",
      resetBtn: "Tout afficher",
      submitModalTitle: "Suggérer une histoire ou un média",
      submitModalSubtitle:
        "Partagez le lien d’une histoire marquante ou d’un média international dans n’importe quelle langue pour l’ajouter à Chispa.",
      formTitleLabel: "Titre ou nom du média",
      formTitlePh: "Ex. Découverte insolite ou nom du média...",
      formUrlLabel: "Lien principal",
      formUrl2Label: "Second lien (facultatif)",
      formCatLabel: "Catégorie",
      formSubmitBtn: "Ouvrir sur GitHub",
      toastCopied: "Texte et lien copiés !",
      toastDownloaded: "Carte PNG téléchargée ✨",
      toastSaved: "Ajouté aux favoris",
      toastUnsaved: "Retiré des favoris",
      toastLang: "Langue de lecture en Français",
      toastLoadError: "Impossible de charger l’édition actuelle",
      cardEditionLabel: "ÉDITION FR",
      cardSourcesLabel: "Sources",
    },
  };

  const CAT_COLOR_MAP = {
    royalty: { fg: "#6a3d7a", bg: "#f4ecf7" },
    entertainment: { fg: "#c24932", bg: "#faedea" },
    curiosities: { fg: "#1a696c", bg: "#eaf3f3" },
    heartwarming: { fg: "#a96311", bg: "#faf2e6" },
    pets: { fg: "#396649", bg: "#ebf3ee" },
  };

  const state = {
    stories: [],
    updatedAt: "",
    feeds: [],
    lang: "es",
    category: "all",
    sourcesLangFilter: "all",
    search: "",
    sort: "featured",
    saved: new Set(),
    activeStoryId: null,
    shareFormat: "square",
    toastTimer: null,
    lastTriggerEl: null,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ── Init ───────────────────────────────────────────────────────────────────

  async function init() {
    loadPreferences();
    bindEvents();
    $("#footer-year").textContent = String(new Date().getFullYear());

    try {
      const [archiveRes, inboxRes, sourcesRes] = await Promise.all([
        fetch(`./data/edition_archive.json?v=${DATA_VER}`, { cache: "no-store" }).catch(() => null),
        fetch(`./data/verified_inbox.json?v=${DATA_VER}`, { cache: "no-store" }).catch(() => null),
        fetch(`./data/sources.json?v=${DATA_VER}`, { cache: "no-store" }).catch(() => null),
      ]);

      const mergedById = new Map();
      let latestUpdated = "";

      if (archiveRes && archiveRes.ok) {
        const archive = await archiveRes.json();
        if (archive.updatedAt && archive.updatedAt > latestUpdated) {
          latestUpdated = archive.updatedAt;
        }
        for (const s of archive.verifiedStories || archive.stories || []) {
          if (s && s.id) mergedById.set(s.id, s);
        }
      }

      if (inboxRes && inboxRes.ok) {
        const inbox = await inboxRes.json();
        if (inbox.updatedAt && inbox.updatedAt > latestUpdated) {
          latestUpdated = inbox.updatedAt;
        }
        for (const s of inbox.verifiedStories || []) {
          if (!s || !s.id) continue;
          const existing = mergedById.get(s.id);
          // Prefer whichever version has full editorial commentary
          const existingHasComm = Boolean(
            existing && existing.translations && existing.translations.es && existing.translations.es.commentary
          );
          const incomingHasComm = Boolean(
            s.translations && s.translations.es && s.translations.es.commentary
          );
          if (!existing || (incomingHasComm && !existingHasComm)) {
            mergedById.set(s.id, s);
          }
        }
      }

      if (mergedById.size === 0) {
        throw new Error("No stories loaded");
      }

      state.stories = Array.from(mergedById.values());
      state.updatedAt = latestUpdated;

      if (sourcesRes && sourcesRes.ok) {
        const srcData = await sourcesRes.json();
        state.feeds = Array.isArray(srcData.feeds) ? srcData.feeds : [];
      }
    } catch (err) {
      console.error(err);
      showToast(t("toastLoadError"));
    }

    applyLanguage(state.lang, false);
    renderUpdatedMeta();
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
    if (cat === "royalty") return t("catRoyalty");
    if (cat === "entertainment") return t("catEntertainment");
    if (cat === "curiosities") return t("catCuriosities");
    if (cat === "heartwarming") return t("catHeartwarming");
    if (cat === "pets") return t("catPets");
    return t("catAll");
  }

  function getStoryLocalized(story, lang = state.lang) {
    const map = story && story.translations;
    if (map && map[lang] && map[lang].title) {
      return {
        title: map[lang].title,
        snippet: map[lang].snippet || "",
        commentary: map[lang].commentary || "",
      };
    }
    const sources = Array.isArray(story.sources) ? story.sources : [];
    const native = sources.find((s) => s.sourceLang === lang);
    const fallback = native || sources[0] || {};
    return {
      title: fallback.title || story.referenceTitle || "",
      snippet: fallback.snippet || "",
      commentary: "",
    };
  }

  function getSourceLocalized(src, lang = state.lang) {
    const map = src && src.translations;
    if (map && map[lang] && map[lang].title) {
      return {
        title: map[lang].title,
        snippet: map[lang].snippet || "",
      };
    }
    return {
      title: src.title || "",
      snippet: src.snippet || "",
    };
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
          renderUpdatedMeta();
          renderSourcesDirectory();
          syncUrl(
            state.activeStoryId && $("#story-modal").classList.contains("is-open")
              ? state.activeStoryId
              : null
          );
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

    $("#brand-home").addEventListener("click", (e) => {
      e.preventDefault();
      state.category = "all";
      state.search = "";
      $("#search-input").value = "";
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

    $("#open-submit-btn").addEventListener("click", (e) => openModal("submit-modal", e.currentTarget));
    $("#callout-submit-btn").addEventListener("click", (e) => openModal("submit-modal", e.currentTarget));
    $("#open-sources-btn").addEventListener("click", (e) => openModal("sources-modal", e.currentTarget));
    $("#callout-sources-btn").addEventListener("click", (e) => openModal("sources-modal", e.currentTarget));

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
        $$(".format-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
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
        link.download = `chispa-${state.lang}-${story.id}-${state.shareFormat}.png`;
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
        `**Categoría** ${cat}`,
        `**Enlace 1** ${url1}`,
        url2 ? `**Enlace 2** ${url2}` : "",
      ]
        .filter(Boolean)
        .join("\n");
      const target = `${REPO_URL}/issues/new?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(issueBody)}`;
      window.open(target, "_blank", "noopener,noreferrer");
      closeModal("submit-modal");
      e.target.reset();
    });
  }

  // ── Language & Metadata ────────────────────────────────────────────────────

  function applyLanguage(lang, notify) {
    state.lang = lang;
    safeSet(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang;
    document.title = t("pageTitle");

    const descMeta = $('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", t("metaDesc"));

    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", t("pageTitle"));

    const ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", t("metaDesc"));

    $$(".lang-btn").forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = t(key);
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    $$("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });

    if (notify) showToast(t("toastLang"));
  }

  function renderUpdatedMeta() {
    const ts = formatTimestamp(state.updatedAt);
    $("#updated-meta").textContent = ts ? `${t("updatedPrefix")} · ${ts}` : "";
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
    $("#count-royalty").textContent = String(catCount("royalty"));
    $("#count-entertainment").textContent = String(catCount("entertainment"));
    $("#count-curiosities").textContent = String(catCount("curiosities"));
    $("#count-heartwarming").textContent = String(catCount("heartwarming"));
    $("#count-pets").textContent = String(catCount("pets"));
    $("#count-saved").textContent = String(state.saved.size);
  }

  // ── Filtering & Rendering ──────────────────────────────────────────────────

  function buildFeaturedOrder(list) {
    const rankFn = (a, b) => {
      const aImg = a.imageUrl ? 1 : 0;
      const bImg = b.imageUrl ? 1 : 0;
      if (bImg !== aImg) return bImg - aImg;
      if ((b.independentOutletCount || 0) !== (a.independentOutletCount || 0)) {
        return (b.independentOutletCount || 0) - (a.independentOutletCount || 0);
      }
      return (b.latestPublishedAt || "").localeCompare(a.latestPublishedAt || "");
    };

    if (state.category !== "all") {
      return [...list].sort(rankFn);
    }

    const catOrder = ["royalty", "entertainment", "curiosities", "heartwarming", "pets"];
    const buckets = new Map(catOrder.map((c) => [c, []]));
    const others = [];

    for (const s of [...list].sort(rankFn)) {
      const bucket = buckets.get(s.primaryCategory);
      if (bucket) bucket.push(s);
      else others.push(s);
    }

    const interleaved = [];
    let added = true;
    while (added) {
      added = false;
      for (const c of catOrder) {
        const b = buckets.get(c);
        if (b && b.length > 0) {
          interleaved.push(b.shift());
          added = true;
        }
      }
    }
    return interleaved.concat(others);
  }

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

      if (state.search) {
        const loc = getStoryLocalized(story);
        const hay = [
          loc.title,
          loc.snippet,
          loc.commentary,
          ...(story.sources || []).map((s) => {
            const sLoc = getSourceLocalized(s);
            return `${sLoc.title} ${sLoc.snippet} ${s.sourceName}`;
          }),
          getCategoryLabel(story.primaryCategory),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(state.search)) return false;
      }

      return true;
    });

    if (state.sort === "featured") {
      return buildFeaturedOrder(list);
    }
    return [...list].sort((a, b) => (b.latestPublishedAt || "").localeCompare(a.latestPublishedAt || ""));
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
        state.search = "";
        $("#search-input").value = "";
        updateActiveTab();
        renderFeed(true);
      });
      return;
    }

    const useLeadLayout = state.category === "all" && !state.search && items.length >= 3;

    if (useLeadLayout) {
      const hero = items[0];
      const spotlight = items[1];
      const rest = items.slice(2);
      container.innerHTML = `
        <div class="lead-grid">
          ${renderCardHtml(hero, "is-hero", false)}
          ${renderCardHtml(spotlight, "is-spotlight", false)}
        </div>
        <div class="stories-grid">
          ${rest.map((s, idx) => renderCardHtml(s, "", idx >= 4)).join("")}
        </div>
      `;
    } else {
      const singleClass = items.length === 1 ? " is-single" : "";
      container.innerHTML = `
        <div class="stories-grid${singleClass}">
          ${items.map((s, idx) => renderCardHtml(s, "", idx >= 6)).join("")}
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

  function renderCardHtml(story, modifierClass, deferOffscreen = false) {
    const loc = getStoryLocalized(story);
    const outlets = getUniqueOutletNames(story);
    const saved = state.saved.has(story.id);
    const hasImg = Boolean(story.imageUrl);
    const cardClasses = [
      "story-card",
      modifierClass,
      hasImg ? "" : "is-text-only",
      deferOffscreen ? "is-deferred" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const bookmarkFill = saved ? "currentColor" : "none";
    const dateLabel = formatRelativeDate(story.latestPublishedAt);

    const mediaHtml = hasImg
      ? `
        <div class="story-media" data-action="read" data-id="${escapeAttr(story.id)}">
          <img
            src="${escapeAttr(story.imageUrl)}"
            alt="${escapeAttr(loc.title)}"
            loading="${modifierClass === "is-hero" ? "eager" : "lazy"}"
            referrerpolicy="no-referrer"
          />
        </div>
      `
      : "";

    const bodyText = loc.commentary || loc.snippet || "";
    const commentaryParagraphs = bodyText
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    const sourceChips = outlets
      .slice(0, 4)
      .map(
        (s) => `
        <a
          class="source-chip"
          href="${escapeAttr(s.sourceUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>${escapeHtml(s.sourceName)}</span>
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
            <span class="sources-count-pill">
              ${escapeHtml(t("sourcesCount", { n: story.independentOutletCount || outlets.length }))}
            </span>
          </div>

          <h2 class="story-title">
            <button type="button" class="story-title-btn" data-action="read" data-id="${escapeAttr(story.id)}">
              ${escapeHtml(loc.title)}
            </button>
          </h2>

          <div class="story-commentary">${commentaryParagraphs}</div>

          <div class="source-chips-row">${sourceChips}</div>

          <div class="story-footer">
            <div class="story-date-row">
              <span>${escapeHtml(dateLabel)}</span>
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
      el.addEventListener("click", (e) => openReader(el.dataset.id, true, e.currentTarget));
    });
    root.querySelectorAll('[data-action="save"]').forEach((el) => {
      el.addEventListener("click", () => toggleSave(el.dataset.id));
    });
    root.querySelectorAll('[data-action="share"]').forEach((el) => {
      el.addEventListener("click", (e) => openShareStudio(el.dataset.id, e.currentTarget));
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

  // ── Reader Modal ───────────────────────────────────────────────────────────

  function openReader(storyId, updateUrl = true, triggerEl = null) {
    state.activeStoryId = storyId;
    populateReader(storyId);
    openModal("story-modal", triggerEl);
    if (updateUrl) syncUrl(storyId);
  }

  function populateReader(storyId) {
    const story = findStory(storyId);
    if (!story) return;
    const loc = getStoryLocalized(story);
    const saved = state.saved.has(story.id);
    const cover = $("#reader-cover");
    const img = $("#reader-image");

    if (story.imageUrl) {
      cover.classList.remove("is-hidden");
      img.onerror = () => cover.classList.add("is-hidden");
      img.src = story.imageUrl;
      img.alt = loc.title;
    } else {
      cover.classList.add("is-hidden");
      img.src = "";
    }

    const catEl = $("#reader-cat");
    catEl.dataset.cat = story.primaryCategory;
    catEl.textContent = getCategoryLabel(story.primaryCategory);

    $("#reader-sources-count").textContent = t("sourcesCount", {
      n: story.independentOutletCount || (story.sources || []).length,
    });

    $("#reader-title").textContent = loc.title;
    $("#reader-meta").innerHTML = `
      <span>${escapeHtml(formatTimestamp(story.latestPublishedAt))}</span>
    `;

    const commentaryEl = $("#reader-commentary");
    const bodyText = loc.commentary || loc.snippet || "";
    const paragraphs = bodyText
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (paragraphs.length > 0) {
      commentaryEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
      commentaryEl.hidden = false;
    } else {
      commentaryEl.innerHTML = "";
      commentaryEl.hidden = true;
    }

    // Show every outlet's angle translated into the active reading language
    const sortedSources = [...(story.sources || [])].sort((a, b) => {
      if (a.sourceLang === state.lang && b.sourceLang !== state.lang) return -1;
      if (b.sourceLang === state.lang && a.sourceLang !== state.lang) return 1;
      return (b.publishedIso || "").localeCompare(a.publishedIso || "");
    });

    $("#reader-sources-list").innerHTML = sortedSources
      .map((src) => {
        const sLoc = getSourceLocalized(src);
        return `
        <div class="confirming-source-card">
          <div class="confirming-source-head">
            <span class="confirming-source-name">${escapeHtml(src.sourceName)}</span>
            <span class="confirming-source-date">${escapeHtml(formatRelativeDate(src.publishedIso))}</span>
          </div>
          <h3 class="confirming-source-title">${escapeHtml(sLoc.title)}</h3>
          ${
            sLoc.snippet
              ? `<p class="confirming-source-snippet">${escapeHtml(sLoc.snippet)}</p>`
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
      `;
      })
      .join("");

    $("#reader-save-btn").textContent = saved ? `★ ${t("savedBtn")}` : `☆ ${t("saveBtn")}`;
  }

  // ── Share Studio ───────────────────────────────────────────────────────────

  function openShareStudio(storyId, triggerEl = null) {
    state.activeStoryId = storyId;
    populateShareStudio(storyId);
    openModal("share-modal", triggerEl);
  }

  function populateShareStudio(storyId) {
    const story = findStory(storyId);
    if (!story) return;
    const loc = getStoryLocalized(story);
    const outlets = getUniqueOutletNames(story).map((s) => s.sourceName);
    const shareUrl = getStoryShareUrl(story.id);
    const caption = `${loc.title}\n\n${t("cardSourcesLabel")} · ${outlets.join(", ")}\n${shareUrl}`;

    $("#share-text-input").value = caption;
    $("#share-whatsapp").href = `https://wa.me/?text=${encodeURIComponent(caption)}`;
    $("#share-telegram").href = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(loc.title)}`;
    $("#share-x").href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(loc.title)}&url=${encodeURIComponent(shareUrl)}`;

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
          canvas.toDataURL("image/png");
        } catch {
          paintCard(ctx, W, H, isStory, story, null);
        }
      };
      img.onerror = () => paintCard(ctx, W, H, isStory, story, null);
      img.src = story.imageUrl;
      paintCard(ctx, W, H, isStory, story, null);
    } else {
      paintCard(ctx, W, H, isStory, story, null);
    }
  }

  function paintCard(ctx, W, H, isStory, story, img) {
    const loc = getStoryLocalized(story);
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

    // Language edition pill top right
    const badgeText = t("cardEditionLabel");
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    const badgeW = ctx.measureText(badgeText).width + 42;
    ctx.fillStyle = "#f3eee5";
    roundRect(ctx, W - pad - badgeW, (isStory ? 110 : 86) - 24, badgeW, 48, 24);
    ctx.fill();
    ctx.fillStyle = "#5e5047";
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
        loc.title,
        pad,
        pillY + (isStory ? 112 : 90),
        W - pad * 2,
        isStory ? 76 : 54,
        isStory ? 5 : 3
      );
    } else {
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
        loc.title,
        pad,
        pillY + (isStory ? 128 : 112),
        W - pad * 2,
        isStory ? 88 : 66,
        isStory ? 6 : 4
      );

      if (loc.snippet) {
        ctx.fillStyle = "#5e5047";
        ctx.font = isStory
          ? '400 34px "Plus Jakarta Sans", sans-serif'
          : '400 26px "Plus Jakarta Sans", sans-serif';
        wrapText(
          ctx,
          loc.snippet,
          pad,
          afterTitleY + (isStory ? 84 : 62),
          W - pad * 2,
          isStory ? 48 : 38,
          isStory ? 5 : 3
        );
      }
    }

    // Footer with outlet attribution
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
      `${t("cardSourcesLabel")} · ${outlets.join(" · ")}`,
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

  // ── International Outlets Directory ────────────────────────────────────────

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
            ${escapeHtml(getCategoryLabel(f.category))}
          </span>
        </a>
      `
      )
      .join("");
  }

  // ── Modal & Toast Helpers (with background inert & focus management) ───────

  function setPageInert(isInert) {
    ["page-header", "page-main", "page-footer"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.inert = isInert;
    });
  }

  function openModal(id, triggerEl = null) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if ($$(".modal-backdrop.is-open").length === 0) {
      state.lastTriggerEl = triggerEl || document.activeElement;
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setPageInert(true);

    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if ($$(".modal-backdrop.is-open").length === 0) {
      document.body.style.overflow = "";
      setPageInert(false);
      if (state.lastTriggerEl && typeof state.lastTriggerEl.focus === "function") {
        state.lastTriggerEl.focus();
      }
      state.lastTriggerEl = null;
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
