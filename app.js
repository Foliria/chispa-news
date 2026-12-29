/* ============================================================================
   CHISPA NEWS — Client-side multilingual aggregator & shareable card studio
   Zero dependencies · localStorage persistence · Deep-link support (?lang=&story=)
   ============================================================================ */

(() => {
  "use strict";

  const REPO_URL = "https://github.com/Foliria/chispa-news";
  const STORAGE_KEYS = {
    lang: "chispa_lang",
    saved: "chispa_saved_ids",
    reactions: "chispa_user_reactions",
  };

  const I18N = {
    es: {
      pageTitle: "Chispa — Farándula, curiosidades, ternura y mascotas",
      metaDesc:
        "Medio agregador multilingüe con las noticias más simpáticas de farándula, curiosidades del mundo, notas tiernas y mascotas, listas para compartir.",
      eyebrow: "Edición Global · ES · EN · PT · FR",
      heroTitle:
        "Buenas noticias, curiosidades y mascotas listas para dar la vuelta al mundo.",
      heroSubtitle:
        "Curaduría breve y amable de farándula, momentos tiernos y hallazgos curiosos, con traducción instantánea y tarjetas diseñadas para compartir.",
      suggestBtn: "Sugerir nota",
      catAll: "Todo",
      catEntertainment: "Farándula",
      catCuriosities: "Curiosidades",
      catHeartwarming: "Notas tiernas",
      catPets: "Mascotas",
      catSaved: "Guardados",
      searchPlaceholder: "Buscar historias...",
      sortTrending: "Tendencias",
      sortRecent: "Más recientes",
      sortTender: "Más tiernas",
      minRead: "min de lectura",
      shareBtn: "Compartir",
      saveAria: "Guardar historia",
      savedBtn: "Guardado",
      saveBtn: "Guardar",
      sourceLabel: "Fuente",
      hookLabel: "Para compartir en una frase",
      createCardBtn: "Crear tarjeta para compartir",
      readSourceBtn: "Ver fuente original",
      studioTitle: "Estudio de tarjetas compartibles",
      studioSubtitle:
        "Descarga la imagen lista en el idioma seleccionado o envíala directo con el enlace a la nota.",
      studioFormatLabel: "Formato visual",
      formatSquare: "Feed 1:1",
      formatStory: "Historia 9:16",
      studioCopyLabel: "Texto sugerido",
      copyLinkBtn: "Copiar texto",
      downloadPngBtn: "Descargar tarjeta PNG",
      calloutTitle: "¿Encontraste una historia curiosa o tierna?",
      calloutBody:
        "Chispa está abierto a la comunidad: sugiere un enlace en cualquier idioma y lo sumamos con atribución clara a la fuente original.",
      calloutCta: "Proponer una historia",
      footerNote:
        "Chispa es un prototipo de agregación editorial ética: resúmenes propios, traducción multilingüe y enlace visible a cada fuente. Los datos actuales son una edición de muestra.",
      footerJson: "Feed JSON",
      emptyTitle: "No encontramos historias con ese filtro",
      emptyBody: "Prueba otra palabra clave o regresa a todas las categorías.",
      emptySavedTitle: "Aún no tienes historias guardadas",
      emptySavedBody: "Toca el marcador en cualquier tarjeta para tenerla a mano.",
      resetBtn: "Ver todas",
      submitModalTitle: "Sugerir una historia",
      submitModalSubtitle:
        "Al enviar, abrimos un borrador en GitHub Issues de este repositorio para revisarla, resumirla y traducirla.",
      formTitleLabel: "Titular o idea",
      formTitlePh: "Ej. Un pato que acompaña al cartero cada mañana",
      formUrlLabel: "Enlace de la fuente original",
      formCatLabel: "Categoría",
      formNotesLabel: "¿Por qué vale la pena compartirla?",
      formNotesPh: "Cuéntanos en una frase qué la hace tierna, divertida o curiosa...",
      formSubmitBtn: "Abrir propuesta en GitHub",
      toastCopied: "¡Texto y enlace copiados!",
      toastDownloaded: "Tarjeta PNG descargada ✨",
      toastSaved: "Historia guardada",
      toastUnsaved: "Eliminada de guardados",
      toastLang: "Idioma cambiado a Español",
      toastLoadError: "No se pudo cargar data/stories.json",
    },
    en: {
      pageTitle: "Chispa — Pop culture, curiosities, heartwarming stories & pets",
      metaDesc:
        "Multilingual news aggregator featuring feel-good celebrity moments, world curiosities, heartwarming notes, and pets ready to share.",
      eyebrow: "Global Edition · ES · EN · PT · FR",
      heroTitle:
        "Feel-good stories, curiosities, and pets built to travel across languages.",
      heroSubtitle:
        "Bite-sized curation of pop culture, sweet neighborhood moments, and curious finds—with instant translation and ready-to-share cards.",
      suggestBtn: "Suggest story",
      catAll: "All",
      catEntertainment: "Pop & Celeb",
      catCuriosities: "Curiosities",
      catHeartwarming: "Heartwarming",
      catPets: "Pets",
      catSaved: "Saved",
      searchPlaceholder: "Search stories...",
      sortTrending: "Trending",
      sortRecent: "Latest",
      sortTender: "Sweetest",
      minRead: "min read",
      shareBtn: "Share",
      saveAria: "Bookmark story",
      savedBtn: "Saved",
      saveBtn: "Save",
      sourceLabel: "Source",
      hookLabel: "One-line share caption",
      createCardBtn: "Create shareable card",
      readSourceBtn: "Read original source",
      studioTitle: "Shareable card studio",
      studioSubtitle:
        "Download a ready-to-post PNG in the active language or send it directly with a link back to the story.",
      studioFormatLabel: "Visual format",
      formatSquare: "Feed 1:1",
      formatStory: "Story 9:16",
      studioCopyLabel: "Suggested caption",
      copyLinkBtn: "Copy caption",
      downloadPngBtn: "Download PNG card",
      calloutTitle: "Spotted a curious or heartwarming story?",
      calloutBody:
        "Chispa welcomes community tips: suggest a link in any language and we’ll add it with clear attribution to the original source.",
      calloutCta: "Suggest a story",
      footerNote:
        "Chispa is an ethical editorial aggregation starter: original summaries, multilingual translation, and clear source links. Current stories are a sample edition.",
      footerJson: "JSON Feed",
      emptyTitle: "No stories match that filter",
      emptyBody: "Try another keyword or return to all categories.",
      emptySavedTitle: "No saved stories yet",
      emptySavedBody: "Tap the bookmark icon on any card to save it for later.",
      resetBtn: "Show all",
      submitModalTitle: "Suggest a story",
      submitModalSubtitle:
        "Submitting opens a pre-filled GitHub Issue draft in this repository so it can be reviewed and translated.",
      formTitleLabel: "Headline or idea",
      formTitlePh: "E.g. A duck who walks with the morning mail carrier",
      formUrlLabel: "Original source link",
      formCatLabel: "Category",
      formNotesLabel: "Why is it worth sharing?",
      formNotesPh: "Tell us in one sentence what makes it sweet, funny, or curious...",
      formSubmitBtn: "Open draft on GitHub",
      toastCopied: "Caption & link copied!",
      toastDownloaded: "PNG card downloaded ✨",
      toastSaved: "Story saved",
      toastUnsaved: "Removed from saved",
      toastLang: "Switched to English",
      toastLoadError: "Could not load data/stories.json",
    },
    pt: {
      pageTitle: "Chispa — Fama, curiosidades, histórias fofas e pets",
      metaDesc:
        "Agregador multilíngue com as notícias mais leves de famosos, curiosidades do mundo, histórias fofas e pets prontas para compartilhar.",
      eyebrow: "Edição Global · ES · EN · PT · FR",
      heroTitle:
        "Boas notícias, curiosidades e pets prontos para rodar o mundo em vários idiomas.",
      heroSubtitle:
        "Curadoria leve de cultura pop, momentos gentis e achados curiosos, com tradução instantânea e cartões prontos para compartilhar.",
      suggestBtn: "Sugerir pauta",
      catAll: "Tudo",
      catEntertainment: "Fama",
      catCuriosities: "Curiosidades",
      catHeartwarming: "Fofuras",
      catPets: "Pets",
      catSaved: "Salvos",
      searchPlaceholder: "Buscar histórias...",
      sortTrending: "Em alta",
      sortRecent: "Mais recentes",
      sortTender: "Mais fofas",
      minRead: "min de leitura",
      shareBtn: "Compartilhar",
      saveAria: "Salvar história",
      savedBtn: "Salvo",
      saveBtn: "Salvar",
      sourceLabel: "Fonte",
      hookLabel: "Frase pronta para compartilhar",
      createCardBtn: "Criar cartão para compartilhar",
      readSourceBtn: "Ver fonte original",
      studioTitle: "Estúdio de cartões compartilháveis",
      studioSubtitle:
        "Baixe a imagem pronta no idioma atual ou envie direto com o link da história.",
      studioFormatLabel: "Formato visual",
      formatSquare: "Feed 1:1",
      formatStory: "Story 9:16",
      studioCopyLabel: "Texto sugerido",
      copyLinkBtn: "Copiar texto",
      downloadPngBtn: "Baixar cartão PNG",
      calloutTitle: "Viu uma história curiosa ou emocionante?",
      calloutBody:
        "O Chispa é aberto à comunidade: sugira um link em qualquer idioma e publicamos com crédito claro à fonte original.",
      calloutCta: "Propor uma história",
      footerNote:
        "Chispa é um projeto inicial de agregação ética: resumos próprios, tradução multilíngue e link visível para cada fonte. Os dados atuais são uma amostra.",
      footerJson: "Feed JSON",
      emptyTitle: "Nenhuma história encontrada",
      emptyBody: "Tente outra palavra-chave ou volte para todas as categorias.",
      emptySavedTitle: "Você ainda não salvou histórias",
      emptySavedBody: "Toque no ícone de salvar em qualquer cartão para ler depois.",
      resetBtn: "Ver todas",
      submitModalTitle: "Sugerir uma história",
      submitModalSubtitle:
        "Ao enviar, abrimos um rascunho no GitHub Issues deste repositório para revisão e tradução.",
      formTitleLabel: "Título ou ideia",
      formTitlePh: "Ex. Um pato que acompanha o carteiro toda manhã",
      formUrlLabel: "Link da fonte original",
      formCatLabel: "Categoria",
      formNotesLabel: "Por que vale compartilhar?",
      formNotesPh: "Conte em uma frase o que torna essa história fofa ou curiosa...",
      formSubmitBtn: "Abrir proposta no GitHub",
      toastCopied: "Texto e link copiados!",
      toastDownloaded: "Cartão PNG baixado ✨",
      toastSaved: "História salva",
      toastUnsaved: "Removida dos salvos",
      toastLang: "Idioma alterado para Português",
      toastLoadError: "Não foi possível carregar data/stories.json",
    },
    fr: {
      pageTitle: "Chispa — People, curiosités du monde, douceurs et animaux",
      metaDesc:
        "Agrégateur multilingue d’actualités people légères, de curiosités du monde, d’histoires tendres et d’animaux prêtes à partager.",
      eyebrow: "Édition Globale · ES · EN · PT · FR",
      heroTitle:
        "De belles histoires, des curiosités et des animaux faits pour voyager d’une langue à l’autre.",
      heroSubtitle:
        "Une sélection légère de culture pop, de moments tendres et de trouvailles insolites, traduite instantanément avec cartes prêtes à partager.",
      suggestBtn: "Suggérer",
      catAll: "Tout",
      catEntertainment: "People",
      catCuriosities: "Curiosités",
      catHeartwarming: "Douceurs",
      catPets: "Animaux",
      catSaved: "Favoris",
      searchPlaceholder: "Rechercher...",
      sortTrending: "Tendances",
      sortRecent: "Récentes",
      sortTender: "Plus tendres",
      minRead: "min de lecture",
      shareBtn: "Partager",
      saveAria: "Enregistrer l'histoire",
      savedBtn: "Enregistré",
      saveBtn: "Sauvegarder",
      sourceLabel: "Source",
      hookLabel: "Légende prête à partager",
      createCardBtn: "Créer une carte à partager",
      readSourceBtn: "Voir la source originale",
      studioTitle: "Studio de cartes à partager",
      studioSubtitle:
        "Téléchargez l’image dans la langue choisie ou partagez-la directement avec son lien.",
      studioFormatLabel: "Format visuel",
      formatSquare: "Post 1:1",
      formatStory: "Story 9:16",
      studioCopyLabel: "Texte suggéré",
      copyLinkBtn: "Copier le texte",
      downloadPngBtn: "Télécharger la carte PNG",
      calloutTitle: "Repéré une histoire insolite ou attendrissante ?",
      calloutBody:
        "Chispa accueille vos suggestions : proposez un lien dans n’importe quelle langue et nous créditons toujours la source originale.",
      calloutCta: "Proposer une histoire",
      footerNote:
        "Chispa est un modèle d’agrégation éditoriale éthique : résumés originaux, traduction multilingue et lien direct vers chaque source.",
      footerJson: "Flux JSON",
      emptyTitle: "Aucune histoire ne correspond",
      emptyBody: "Essayez un autre mot-clé ou affichez toutes les catégories.",
      emptySavedTitle: "Aucun favori pour le moment",
      emptySavedBody: "Touchez le signet sur une carte pour la retrouver ici.",
      resetBtn: "Tout afficher",
      submitModalTitle: "Suggérer une histoire",
      submitModalSubtitle:
        "L’envoi ouvre un brouillon GitHub Issue dans ce dépôt afin de relire et traduire l’histoire.",
      formTitleLabel: "Titre ou idée",
      formTitlePh: "Ex. Un canard qui accompagne le facteur chaque matin",
      formUrlLabel: "Lien de la source originale",
      formCatLabel: "Catégorie",
      formNotesLabel: "Pourquoi la partager ?",
      formNotesPh: "Dites-nous en une phrase ce qui la rend drôle, tendre ou insolite...",
      formSubmitBtn: "Ouvrir sur GitHub",
      toastCopied: "Texte et lien copiés !",
      toastDownloaded: "Carte PNG téléchargée ✨",
      toastSaved: "Ajouté aux favoris",
      toastUnsaved: "Retiré des favoris",
      toastLang: "Langue changée en Français",
      toastLoadError: "Impossible de charger data/stories.json",
    },
  };

  const CAT_COLOR_MAP = {
    entertainment: { fg: "#c24932", bg: "#faedea" },
    curiosities: { fg: "#1a696c", bg: "#eaf3f3" },
    heartwarming: { fg: "#a96311", bg: "#faf2e6" },
    pets: { fg: "#396649", bg: "#ebf3ee" },
  };

  const REACTIONS = [
    { key: "love", emoji: "❤️" },
    { key: "aww", emoji: "🥹" },
    { key: "wow", emoji: "🤯" },
    { key: "paw", emoji: "🐾" },
  ];

  const state = {
    stories: [],
    lang: "es",
    category: "all",
    search: "",
    sort: "trending",
    saved: new Set(),
    userReactions: {},
    activeStoryId: null,
    shareFormat: "square",
    toastTimer: null,
  };

  // DOM shortcuts
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ── Init ───────────────────────────────────────────────────────────────────

  async function init() {
    loadPreferences();
    bindEvents();
    $("#footer-year").textContent = String(new Date().getFullYear());

    try {
      const res = await fetch("./data/stories.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.stories = Array.isArray(data.stories) ? data.stories : [];
    } catch (err) {
      console.error(err);
      showToast(t("toastLoadError"));
    }

    applyLanguage(state.lang, false);
    renderFeed();

    // Support direct shared link ?story=<id>
    const params = new URLSearchParams(window.location.search);
    const storyParam = params.get("story");
    if (storyParam && state.stories.some((s) => s.id === storyParam)) {
      openReader(storyParam, false);
    }
  }

  function loadPreferences() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    const savedLang = safeGet(STORAGE_KEYS.lang);

    if (urlLang && I18N[urlLang]) {
      state.lang = urlLang;
    } else if (savedLang && I18N[savedLang]) {
      state.lang = savedLang;
    }

    try {
      const savedIds = JSON.parse(safeGet(STORAGE_KEYS.saved) || "[]");
      if (Array.isArray(savedIds)) state.saved = new Set(savedIds);
    } catch {
      state.saved = new Set();
    }

    try {
      const reactions = JSON.parse(safeGet(STORAGE_KEYS.reactions) || "{}");
      if (reactions && typeof reactions === "object") state.userReactions = reactions;
    } catch {
      state.userReactions = {};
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
      // Ignore storage quota / privacy mode restrictions
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.es[key] || key;
  }

  function getCategoryLabel(cat) {
    if (cat === "entertainment") return t("catEntertainment");
    if (cat === "curiosities") return t("catCuriosities");
    if (cat === "heartwarming") return t("catHeartwarming");
    if (cat === "pets") return t("catPets");
    return t("catAll");
  }

  function getLocalized(story) {
    return (
      (story.translations && story.translations[state.lang]) ||
      (story.translations && story.translations.es) ||
      {}
    );
  }

  // ── Events ─────────────────────────────────────────────────────────────────

  function bindEvents() {
    // Language switcher
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang && nextLang !== state.lang) {
          applyLanguage(nextLang, true);
          syncUrl();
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

    // Category tabs
    $$(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat || "all";
        updateActiveTab();
        renderFeed(true);
      });
    });

    // Brand click resets view
    $("#brand-home").addEventListener("click", (e) => {
      e.preventDefault();
      state.category = "all";
      state.search = "";
      $("#search-input").value = "";
      updateActiveTab();
      renderFeed(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Search
    $("#search-input").addEventListener("input", (e) => {
      state.search = e.target.value.trim().toLowerCase();
      renderFeed();
    });

    // Sort
    $("#sort-select").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderFeed(true);
    });

    // Open submit modal
    $("#open-submit-btn").addEventListener("click", () => openModal("submit-modal"));
    $("#callout-submit-btn").addEventListener("click", () => openModal("submit-modal"));

    // Close modals via button or backdrop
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

    // Reader buttons
    $("#reader-share-btn").addEventListener("click", () => {
      if (state.activeStoryId) {
        openShareStudio(state.activeStoryId);
      }
    });

    $("#reader-save-btn").addEventListener("click", () => {
      if (state.activeStoryId) {
        toggleSave(state.activeStoryId);
        populateReader(state.activeStoryId);
      }
    });

    // Share studio format buttons
    $$(".format-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.shareFormat = btn.dataset.format || "square";
        $$(".format-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        if (state.activeStoryId) {
          const story = findStory(state.activeStoryId);
          if (story) drawShareCard(story);
        }
      });
    });

    // Copy share caption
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

    // Download PNG card
    $("#download-card-btn").addEventListener("click", () => {
      const canvas = $("#share-canvas");
      const story = findStory(state.activeStoryId);
      if (!canvas || !story) return;
      const link = document.createElement("a");
      link.download = `chispa-${story.id}-${state.lang}-${state.shareFormat}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast(t("toastDownloaded"));
    });

    // Suggest story form -> pre-filled GitHub Issue
    $("#submit-story-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#sub-title").value.trim();
      const url = $("#sub-url").value.trim();
      const cat = $("#sub-cat").value;
      const notes = $("#sub-notes").value.trim();
      const issueTitle = `[${cat.toUpperCase()}] ${title}`;
      const issueBody = [
        `**Categoría / Category:** ${cat}`,
        `**Idioma detectado:** ${state.lang.toUpperCase()}`,
        `**Fuente original:** ${url}`,
        "",
        notes ? `**Por qué compartirla:**\n${notes}` : "",
      ].join("\n");
      const target = `${REPO_URL}/issues/new?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(issueBody)}`;
      window.open(target, "_blank", "noopener,noreferrer");
      closeModal("submit-modal");
      e.target.reset();
    });
  }

  // ── Language & SEO Sync ────────────────────────────────────────────────────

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
      el.textContent = t(el.dataset.i18n);
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    if (notify) showToast(t("toastLang"));
  }

  function syncUrl(storyId = null) {
    const params = new URLSearchParams(window.location.search);
    params.set("lang", state.lang);
    if (storyId) {
      params.set("story", storyId);
    } else {
      params.delete("story");
    }
    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", nextUrl);
  }

  function getStoryShareUrl(storyId) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", state.lang);
    url.searchParams.set("story", storyId);
    url.hash = "";
    return url.toString();
  }

  function updateActiveTab() {
    $$(".tab-btn").forEach((b) => {
      const active = b.dataset.cat === state.category;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  function updateCounts() {
    $("#count-all").textContent = String(state.stories.length);
    $("#count-saved").textContent = String(state.saved.size);
  }

  // ── Filtering & Rendering ──────────────────────────────────────────────────

  function getFilteredStories() {
    const list = state.stories.filter((story) => {
      if (state.category === "saved" && !state.saved.has(story.id)) return false;
      if (
        state.category !== "all" &&
        state.category !== "saved" &&
        story.category !== state.category
      ) {
        return false;
      }

      if (state.search) {
        const loc = getLocalized(story);
        const haystack = [
          loc.title,
          loc.excerpt,
          loc.country,
          story.sourceName,
          ...(loc.tags || []),
          getCategoryLabel(story.category),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(state.search)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (state.sort === "recent") {
      sorted.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    } else if (state.sort === "tender") {
      sorted.sort((a, b) => (b.tendernessScore || 0) - (a.tendernessScore || 0));
    } else {
      sorted.sort((a, b) => {
        if (state.category === "all" && !state.search) {
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          if (a.spotlight !== b.spotlight) return a.spotlight ? -1 : 1;
        }
        return (b.shareScore || 0) - (a.shareScore || 0);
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
        state.search = "";
        $("#search-input").value = "";
        updateActiveTab();
        renderFeed(true);
      });
      return;
    }

    // In default "All" unfiltered view with >= 4 stories, show asymmetrical editorial lead pair + 2x2 grid
    const useLeadLayout =
      state.category === "all" && !state.search && items.length >= 4 && state.sort === "trending";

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

    bindCardActions(container);
  }

  function renderCardHtml(story, modifierClass) {
    const loc = getLocalized(story);
    const saved = state.saved.has(story.id);
    const bookmarkFill = saved ? "currentColor" : "none";

    return `
      <article class="story-card ${modifierClass}" data-story-id="${escapeAttr(story.id)}">
        <div class="story-media" data-action="read" data-id="${escapeAttr(story.id)}">
          <img
            src="${escapeAttr(story.image)}"
            alt="${escapeAttr(loc.imageAlt || loc.title)}"
            loading="${modifierClass === "is-hero" ? "eager" : "lazy"}"
          />
        </div>
        <div class="story-body">
          <div class="story-meta-top">
            <span class="cat-badge" data-cat="${escapeAttr(story.category)}">
              ${escapeHtml(getCategoryLabel(story.category))}
            </span>
            <span class="country-meta">
              <span aria-hidden="true">${escapeHtml(story.flag || "")}</span>
              ${escapeHtml(loc.country || "")}
            </span>
          </div>

          <h2 class="story-title" data-action="read" data-id="${escapeAttr(story.id)}">
            ${escapeHtml(loc.title)}
          </h2>
          <p class="story-excerpt">${escapeHtml(loc.excerpt)}</p>

          <div class="story-footer">
            <div class="story-date-row">
              <span>${escapeHtml(loc.dateLabel || story.date)}</span>
              <span aria-hidden="true">·</span>
              <span>${story.readMinutes} ${escapeHtml(t("minRead"))}</span>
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

  // ── Reader Modal ───────────────────────────────────────────────────────────

  function openReader(storyId, updateUrl = true) {
    state.activeStoryId = storyId;
    populateReader(storyId);
    openModal("story-modal");
    if (updateUrl) syncUrl(storyId);
  }

  function populateReader(storyId) {
    const story = findStory(storyId);
    if (!story) return;
    const loc = getLocalized(story);
    const saved = state.saved.has(story.id);

    const img = $("#reader-image");
    img.src = story.image;
    img.alt = loc.imageAlt || loc.title;

    const catEl = $("#reader-cat");
    catEl.dataset.cat = story.category;
    catEl.textContent = getCategoryLabel(story.category);

    $("#reader-country").textContent = `${story.flag || ""} ${loc.country || ""}`.trim();
    $("#reader-title").textContent = loc.title;
    $("#reader-meta").innerHTML = `
      <span>${escapeHtml(loc.dateLabel || story.date)}</span>
      <span>${story.readMinutes} ${escapeHtml(t("minRead"))}</span>
      <span>${escapeHtml(t("sourceLabel"))}: <strong>${escapeHtml(story.sourceName)}</strong></span>
    `;

    $("#reader-prose").innerHTML = (loc.body || [loc.excerpt])
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    $("#reader-hook").textContent = `“${loc.shareHook || loc.excerpt}”`;
    $("#reader-tags").innerHTML = (loc.tags || [])
      .map((tag) => `<span class="tag-pill">#${escapeHtml(tag)}</span>`)
      .join("");

    $("#reader-save-btn").textContent = saved ? `★ ${t("savedBtn")}` : `☆ ${t("saveBtn")}`;
    $("#reader-source-link").href = story.sourceUrl || "#";

    renderReactions(story);
  }

  function renderReactions(story) {
    const bar = $("#reader-reactions");
    const chosen = state.userReactions[story.id] || [];
    bar.innerHTML = REACTIONS.map(({ key, emoji }) => {
      const base = (story.baseReactions && story.baseReactions[key]) || 0;
      const active = chosen.includes(key);
      const total = base + (active ? 1 : 0);
      return `
        <button type="button" class="reaction-btn ${active ? "is-active" : ""}" data-react="${key}">
          <span aria-hidden="true">${emoji}</span>
          <span>${total}</span>
        </button>
      `;
    }).join("");

    bar.querySelectorAll("[data-react]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.react;
        const curr = new Set(state.userReactions[story.id] || []);
        if (curr.has(key)) curr.delete(key);
        else curr.add(key);
        state.userReactions[story.id] = [...curr];
        safeSet(STORAGE_KEYS.reactions, JSON.stringify(state.userReactions));
        renderReactions(story);
      });
    });
  }

  // ── Share Studio & Canvas Generator ────────────────────────────────────────

  function openShareStudio(storyId) {
    state.activeStoryId = storyId;
    populateShareStudio(storyId);
    openModal("share-modal");
  }

  function populateShareStudio(storyId) {
    const story = findStory(storyId);
    if (!story) return;
    const loc = getLocalized(story);
    const shareUrl = getStoryShareUrl(story.id);
    const caption = `${story.flag || "✨"} ${loc.title}\n\n${loc.shareHook || loc.excerpt}\n\n${shareUrl}`;

    $("#share-text-input").value = caption;
    $("#share-whatsapp").href = `https://wa.me/?text=${encodeURIComponent(caption)}`;
    $("#share-telegram").href = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(`${story.flag || ""} ${loc.title}`)}`;
    $("#share-x").href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${story.flag || ""} ${loc.title}`)}&url=${encodeURIComponent(shareUrl)}`;

    drawShareCard(story);
  }

  function drawShareCard(story) {
    const canvas = $("#share-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const loc = getLocalized(story);
    const isStory = state.shareFormat === "story";
    const W = 1080;
    const H = isStory ? 1920 : 1080;
    canvas.width = W;
    canvas.height = H;

    // Warm paper background
    ctx.fillStyle = "#faf7f2";
    ctx.fillRect(0, 0, W, H);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const pad = isStory ? 68 : 56;
      const imgH = isStory ? 990 : 570;
      const imgW = W - pad * 2;
      const imgX = pad;
      const imgY = isStory ? 170 : 132;

      // Top brand bar
      ctx.fillStyle = "#1f1916";
      ctx.font = '700 44px "Fraunces", Georgia, serif';
      ctx.textBaseline = "middle";
      ctx.fillText("Chispa.", pad, isStory ? 100 : 78);

      ctx.fillStyle = "#7c6d63";
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = "right";
      ctx.fillText(`${state.lang.toUpperCase()} · ${loc.country || ""}`, W - pad, isStory ? 100 : 78);
      ctx.textAlign = "left";

      // Rounded image frame
      ctx.save();
      roundRect(ctx, imgX, imgY, imgW, imgH, 30);
      ctx.clip();
      drawCoverImage(ctx, img, imgX, imgY, imgW, imgH);
      ctx.restore();

      // Category pill
      const catColor = CAT_COLOR_MAP[story.category] || { fg: "#1f1916", bg: "#eee7dc" };
      const catText = getCategoryLabel(story.category).toUpperCase();
      ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
      const pillW = ctx.measureText(catText).width + 44;
      const pillY = imgY + imgH + (isStory ? 64 : 40);
      ctx.fillStyle = catColor.bg;
      roundRect(ctx, pad, pillY, pillW, 50, 25);
      ctx.fill();
      ctx.fillStyle = catColor.fg;
      ctx.fillText(catText, pad + 22, pillY + 26);

      // Headline wrapped cleanly
      const titleY = pillY + (isStory ? 122 : 94);
      ctx.fillStyle = "#1f1916";
      ctx.font = isStory
        ? '600 66px "Fraunces", Georgia, serif'
        : '600 48px "Fraunces", Georgia, serif';
      const lineHeight = isStory ? 80 : 58;
      const maxLines = isStory ? 4 : 3;
      const lastY = wrapText(ctx, loc.title, pad, titleY, W - pad * 2, lineHeight, maxLines);

      // Share hook line on story format
      if (isStory && loc.shareHook) {
        ctx.fillStyle = "#5e5047";
        ctx.font = '500 34px "Plus Jakarta Sans", sans-serif';
        wrapText(ctx, `“${loc.shareHook}”`, pad, lastY + 76, W - pad * 2, 48, 3);
      }

      // Footer rule & attribution
      const footerY = H - (isStory ? 96 : 62);
      ctx.strokeStyle = "rgba(31,25,22,0.12)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad, footerY - 36);
      ctx.lineTo(W - pad, footerY - 36);
      ctx.stroke();

      ctx.fillStyle = "#66584f";
      ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${t("sourceLabel")}: ${story.sourceName}`, pad, footerY);

      ctx.fillStyle = "#c24932";
      ctx.textAlign = "right";
      ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText("foliria.github.io/chispa-news", W - pad, footerY);
      ctx.textAlign = "left";
    };
    img.src = story.image;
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
    const words = String(text || "").split(" ");
    let line = "";
    let lineCount = 0;
    let curY = y;

    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        lineCount++;
        if (lineCount >= maxLines) {
          ctx.fillText(`${line.slice(0, -1)}…`, x, curY);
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
    state.toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2600);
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

  // Boot
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
