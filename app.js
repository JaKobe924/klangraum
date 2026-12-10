"use strict";

(() => {
  const paths = {
    logo: '<path d="M5 10v4m4-8v12m5-15v18m5-11v4"/>',
    home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
    library: '<path d="M4 5v14M9 5v14m5-13 5 13"/>',
    music: '<path d="M9 18V5l11-2v13"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
    list: '<path d="M4 6h16M4 11h16M4 16h10m3 2 4-2-4-2z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chevron: '<path d="m8 10 4 4 4-4"/>',
    back: '<path d="m14 6-6 6 6 6"/>',
    play: '<path d="M8 5a.7.7 0 0 1 1-.6l11 7a.7.7 0 0 1 0 1.2l-11 7a.7.7 0 0 1-1-.6Z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>',
    previous: '<path d="M6 5v14"/><path d="m19 5-11 7 11 7z" fill="currentColor" stroke="none"/>',
    next: '<path d="M18 5v14"/><path d="m5 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
    shuffle: '<path d="M3 6h3c4 0 7 12 11 12h4m-3-3 3 3-3 3M3 18h3c1.4 0 2.7-1.6 3.9-3.7M14 9.7C15 7.6 16 6 17 6h4m-3-3 3 3-3 3"/>',
    crossfade: '<path d="M3 17c6 0 9-10 18-10M3 7c9 0 12 10 18 10"/>',
    autoplay: '<path d="M12 12c-2-2.7-3.7-4-5.5-4a4 4 0 0 0 0 8c1.8 0 3.5-1.3 5.5-4Zm0 0c2 2.7 3.7 4 5.5 4a4 4 0 0 0 0-8c-1.8 0-3.5 1.3-5.5 4Z"/>',
    repeat: '<path d="m17 2 4 4-4 4m4-4H7a4 4 0 0 0-4 4v1m4 11-4-4 4-4m-4 4h14a4 4 0 0 0 4-4v-1"/>',
    repeatOne: '<path d="m17 2 4 4-4 4m4-4H7a4 4 0 0 0-4 4v1m4 11-4-4 4-4m-4 4h14a4 4 0 0 0 4-4v-1m-10-2 1-1v4"/>',
    volume: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/>',
    muted: '<path d="M3 9h4l5-4v14l-5-4H3zm13 1 5 5m0-5-5 5"/>',
    speakers: '<rect x="3" y="6" width="11" height="15" rx="2"/><circle cx="8.5" cy="15.3" r="2.6"/><path d="M8.5 9.6h.01M10 6V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-5M15.5 6.6h.01M14 10.4a2.6 2.6 0 1 1 0 4.2"/>',
    speaker: '<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="14.3" r="2.9"/><path d="M12 7h.01"/>',
    multiroom: '<rect x="2.5" y="4.5" width="7" height="15" rx="1.6"/><rect x="14.5" y="4.5" width="7" height="15" rx="1.6"/><path d="M9.5 12h5M6 8h.01M18 8h.01"/><circle cx="6" cy="14.5" r="1.5"/><circle cx="18" cy="14.5" r="1.5"/>',
    sofa: '<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M5 18v2m14-2v2"/><path d="M6 18h12a3 3 0 0 0 3-3v-2a2 2 0 0 0-4 0v1H7v-1a2 2 0 0 0-4 0v2a3 3 0 0 0 3 3Z"/>',
    utensils: '<path d="M4 3v5a3 3 0 0 0 6 0V3M7 3v18m12 0V3c-3 2-4 5-4 9h4"/>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-4 0h8"/>',
    bed: '<path d="M3 19V5m0 9h18v5m0-5v-2a3 3 0 0 0-3-3h-7v5M6 10h2"/>',
    link: '<path d="M10 13a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.7-5.7l-1.8 1.8m2.5 4.4a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.7 5.7l1.8-1.8"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    up: '<path d="m6 14 6-6 6 6"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
    clear: '<rect x="6" y="6" width="12" height="12" rx="1.5"/>',
    transfer: '<path d="M4 8h14m-4-4 4 4-4 4M20 16H6m4-4-4 4 4 4"/>',
    reload: '<path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/>',
  };

  const api = musicAssistant;
  const live = livePlayer;
  const library = mediaLibrary;
  const icon = (name, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name] ?? ""}</svg>`;
  const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
  const time = seconds => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  const count = (value, singular, plural) => `${value} ${value === 1 ? singular : plural}`;
  const button = (symbol, label, action, attrs = "", className = "") =>
    `<button type="button" class="icon-button ${className}" data-action="${action}" aria-label="${escape(label)}" title="${escape(label)}" ${attrs}>${icon(symbol, 18)}</button>`;
  const equalizer = '<span class="equalizer" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
  const shell = document.querySelector(".shell");
  const workspace = document.querySelector(".workspace");
  const mobileLayout = matchMedia("(max-width: 860px), (max-width: 1024px) and (pointer: coarse)");
  const standalone = matchMedia("(display-mode: standalone)");
  const viewport = window.visualViewport;
  const main = document.querySelector("#content");
  const sidebar = document.querySelector("#sidebar");
  const mobileNav = document.querySelector("#mobile-nav");
  const rail = document.querySelector("#room-rail");
  const player = document.querySelector("#player");
  const search = document.querySelector("#search");
  const searchBar = search.closest(".search");
  const dialog = document.querySelector("#dialog");
  const dialogContent = document.querySelector("#dialog-content");
  const serverButton = document.querySelector("#server-button");
  const toast = document.querySelector("#toast");
  const systemMedia = typeof navigator.mediaSession?.setActionHandler === "function" &&
    typeof MediaMetadata === "function" ? navigator.mediaSession : null;
  // Apple devices (iPhone, iPad and Mac) only show media controls while the page
  // plays audio itself, so Klangraum keeps a quiet audio track running there.
  const iosSystemMedia = !!systemMedia && (/iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) ||
    /^Mac/.test(navigator.platform));
  const systemMediaKey = "klangraum.system-media";
  const systemMediaCommands = {
    play: "play", pause: "pause", stop: "stop", previoustrack: "previous", nexttrack: "next", seekto: "seek",
  };
  const registeredMediaActions = new Set();
  const unsupportedMediaActions = new Set();
  let systemMediaEnabled = !!systemMedia && readSystemMediaPreference();
  let systemMediaMetadata = "";
  let systemMediaAudio;
  let systemMediaAudioSource;
  let systemMediaAudioLoading = false;
  let systemMediaAudioAttempt;
  let systemMediaAudioActivated = false;
  let systemMediaAudioQuiet = false; // a start without a tap may be refused without showing an error
  let systemMediaAudioControlsReadyAt = 0;
  let systemMediaAudioState = "none";
  let systemMediaAudioError = "";
  const connected = () => api.state.status === "connected";
  const listLabel = { albums: "Alben", tracks: "Titel", artists: "Künstler", playlists: "Playlists", radios: "Radio" };
  const mediaLabel = { album: "Album", track: "Titel", artist: "Künstler", playlist: "Playlist", radio: "Radiosender" };
  const listOrder = ["albums", "tracks", "artists", "playlists", "radios"];
  const libraryOrder = ["playlists", "albums", "tracks", "artists", "radios"];
  const nameOf = item => item?.name || item?.title || "Unbekannt";
  const roomName = room => room?.name || room?.display_name || room?.player_id || "Kein Raum";
  const artistOf = item => item?.artists?.map(artist => artist.name).join(", ") || item?.artist || item?.owner || "";
  const href = uri => "#medium/" + encodeURIComponent(uri);
  const identity = uri => `data-id="${escape(uri)}"`;
  const searchQueries = new Map();
  let sheetTab = "now";
  let roomTab = "rooms";
  let libraryTab = "playlists";
  let searchTab = "all";
  let focusSearchOnRoute = false;
  let searchTimer;
  let toastTimer;
  let dialogOpener;
  let sliderInUse;
  let viewportFrame = 0;
  let renderedHash = location.hash;

  const navigation = [
    { id: "uebersicht", name: "Übersicht", icon: "home" },
    { id: "suche", name: "Suche", icon: "search" },
    { id: "bibliothek", name: "Bibliothek", icon: "library" },
  ];
  const mobileNavigation = [...navigation, { id: "raeume", name: "Räume", icon: "speaker" }];
  const brand = `<span class="brand-mark">${icon("logo", 24)}</span><span class="brand-name">Klangraum</span>`;
  document.querySelector(".mobile-brand").innerHTML = brand;
  document.querySelector("#search-icon").innerHTML = icon("search", 18);

  function isStandalone() {
    return navigator.standalone === true || standalone.matches;
  }

  function updateAppViewport() {
    viewportFrame = 0;
    if (!mobileLayout.matches || (viewport && Math.abs(viewport.scale - 1) > 0.01)) return;
    const editing = document.activeElement?.matches('input:not([type="range"], [type="checkbox"]), textarea');
    // Outside text entry the installed app can use its fixed CSS viewport.
    // WebKit can briefly report a shifted visual viewport as the keyboard closes.
    if (isStandalone() && !editing) {
      shell.style.removeProperty("--app-height");
    } else {
      shell.style.setProperty("--app-height", `${viewport?.height || window.innerHeight}px`);
    }
    if (editing && viewport?.offsetTop > 0) shell.style.setProperty("--app-top", `${viewport.offsetTop}px`);
    else shell.style.removeProperty("--app-top");
  }

  function scheduleAppViewport() {
    if (!viewportFrame) viewportFrame = requestAnimationFrame(updateAppViewport);
  }

  function route() {
    const [page, encoded] = location.hash.slice(1).split("/");
    if (page === "medium" && encoded) {
      try { return { page, uri: decodeURIComponent(encoded) }; } catch { return { page: "uebersicht" }; }
    }
    if ([...navigation.map(item => item.id), "raeume"].includes(page)) return { page };
    return { page: "uebersicht" };
  }

  function navigateTo(hash, state = null) {
    if (hash === location.hash) return;
    history.pushState(state, "", hash);
    renderRoute();
  }

  function searchContext(page) {
    if (page === "suche") {
      const media = searchTab === "radios" ? "Radiosender" : listLabel[searchTab];
      const label = media ? `${media} suchen` : "Musik suchen";
      return { key: page, placeholder: label, label };
    }
    if (page !== "bibliothek") return null;
    const type = libraryTab;
    const media = type === "radios" ? "Radiosender" : listLabel[type];
    return {
      key: page + "/" + type,
      type,
      placeholder: `${media} suchen`,
      label: `${media} in der Bibliothek suchen`,
    };
  }

  function searchQuery(context) {
    return (searchQueries.get(context.key) ?? "").trim();
  }

  function restoreSearchView() {
    const saved = history.state?.klangraumSearch;
    if (route().page !== "suche" || !saved) return;
    searchQueries.set("suche", saved.query);
    searchTab = saved.tab;
  }

  function renderSearchBar({ page }) {
    const context = searchContext(page);
    searchBar.hidden = !context;
    if (!context) return;
    search.disabled = !connected();
    const value = searchQueries.get(context.key) ?? "";
    if (search.value !== value) search.value = value;
    search.placeholder = context.placeholder;
    search.setAttribute("aria-label", context.label);
  }

  function navLink(item, page) {
    const current = item.id === page;
    return `<a href="#${item.id}" class="nav-link${current ? " is-active" : ""}" ${current ? 'aria-current="page"' : ""}>${icon(item.icon)}<span>${item.name}</span></a>`;
  }

  function renderNavigation({ page, uri }) {
    const playlists = library.collection("playlists")?.items ?? [];
    const online = live.players.filter(room => room.available !== false).length;
    patch(sidebar, `
      <a class="brand" href="#uebersicht">${brand}</a>
      <nav class="side-nav" aria-label="Hauptnavigation">
        <h2 class="nav-label">Menü</h2>
        ${navigation.map(item => navLink(item, page)).join("")}
      </nav>
      ${connected() ? `<nav class="playlist-nav" aria-label="Deine Playlists">
        <div class="nav-caption"><h2 class="nav-label">Deine Playlists</h2>${button("plus", "Playlist erstellen", "new-playlist")}</div>
        ${playlists.slice(0, 8).map(item => `<a class="nav-link playlist-link${uri === item.uri ? " is-active" : ""}" href="${href(item.uri)}" ${uri === item.uri ? 'aria-current="page"' : ""}>${icon("music", 16)}<span>${escape(item.name)}</span></a>`).join("")}
      </nav>` : ""}
      <a class="sidebar-rooms" href="#raeume"><span class="sidebar-room-icon">${icon("speaker", 19)}</span><span><strong>${escape(api.state.server?.name ?? "Music Assistant")}</strong><small>${connected() ? count(online, "Raum online", "Räume online") : "Keine Verbindung"}</small></span></a>`);

    if (!mobileNav.firstElementChild) mobileNav.innerHTML = mobileNavigation.map(item => navLink(item, page)).join("");
    for (const link of mobileNav.children) {
      const current = link.hash === `#${page}`;
      link.classList.toggle("is-active", current);
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  }

  function pageHeading(title) {
    return `<div class="page-heading"><h1>${escape(title)}</h1></div>`;
  }

  function empty(symbol, title, description = "", action = "") {
    return `<div class="empty"><span class="empty-icon">${icon(symbol, 24)}</span><strong>${escape(title)}</strong>
      ${description ? `<p>${escape(description)}</p>` : ""}${action}</div>`;
  }

  function responseState(result, title, fallback, retry) {
    if (!result || result.pending) return empty("clock", "Wird geladen …");
    if (result.error) return empty("music", "Daten konnten nicht geladen werden", result.error, retry);
    return empty("music", title, fallback);
  }

  const failedArtwork = new Set();

  function artwork(item, extra = "", size = 300) {
    const url = library.artwork(item, size);
    const art = item?.media_type === "radio" ? "art-migration" : item?.media_type === "playlist" ? "art-colour" : "art-spaces";
    return `<span class="artwork ${art} ${extra}" aria-hidden="true"><i></i>${url && !failedArtwork.has(url) ? `<img src="${escape(url)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ""}</span>`;
  }

  function mediaOf(queueItem) {
    if (queueItem?.media_item) {
      const item = queueItem.media_item;
      library.cache(item);
      return { ...item, image: item.image ?? queueItem.image, duration: item.duration ?? queueItem.duration };
    }
    return queueItem;
  }

  function connectedEmpty() {
    if (api.state.status === "connecting") return empty("link", "Music Assistant wird verbunden …");
    // With a saved token a page reload reconnects reliably; the token form is only for the first setup.
    if (api.canReconnect) {
      return empty("link", "Keine Verbindung zu Music Assistant", api.state.error,
        `<button class="primary-button" type="button" data-action="reload-page">${icon("reload", 18)} Neu laden</button>`);
    }
    return empty("link", "Verbinde deinen Music-Assistant-Server",
      api.state.error || "Wähle danach einen Raum und starte Musik aus deiner Bibliothek.",
      '<button class="primary-button" type="button" data-action="server-connection">Server verbinden</button>');
  }

  function hero() {
    const current = live.current();
    const item = mediaOf(current.item);
    const playing = current.state === "playing";
    const room = live.active;
    const subtitle = [artistOf(item), item?.album?.name ?? (typeof item?.album === "string" ? item.album : "")].filter(Boolean).join(" · ");
    const status = playing ? "Läuft gerade" : current.state === "paused" ? "Pausiert" : "Wiedergabe";
    return `<section class="hero" aria-label="Aktuelle Wiedergabe">
      <div class="hero-art" aria-hidden="true"><span class="orbit orbit-one"></span><span class="orbit orbit-two"></span><div class="record">${artwork(item, "record-label has-artwork", 256)}</div></div>
      <div class="hero-copy">
        <div class="hero-status">${playing ? equalizer : icon(item ? "pause" : "music", 15)} ${status}</div>
        <h2>${escape(item ? nameOf(item) : "Bereit für Musik")}</h2>
        <p>${escape(subtitle || (room ? roomName(room) : "Kein verfügbarer Raum"))}</p>
        <div class="hero-actions">
          ${room && (item || live.queue()?.items > 0) ? `<button type="button" class="hero-play" data-action="toggle">${icon(playing ? "pause" : "play", 20)} ${playing ? "Pause" : "Abspielen"}</button>`
            : `<a class="hero-play" href="${room ? "#bibliothek" : "#raeume"}">${icon(room ? "library" : "speaker", 19)} ${room ? "Bibliothek" : "Räume ansehen"}</a>`}
        </div>
      </div>
      ${room ? `<button type="button" class="hero-room" data-action="show-rooms">${icon("speaker", 15)}<span>${escape(roomName(room))}</span></button>` : ""}
    </section>`;
  }

  function cards(items) {
    return `<div class="album-grid">${items.map(item => {
      const subtitle = artistOf(item) || mediaLabel[item.media_type] || "";
      return `<article class="album-card">
        <div class="album-art">
          <a href="${href(item.uri)}" aria-label="${escape(nameOf(item))} öffnen">${artwork(item)}</a>
          ${item.available !== false && live.active ? button("play", nameOf(item) + " abspielen", "play-collection", identity(item.uri), "cover-play") : ""}
        </div>
        <a class="album-title" href="${href(item.uri)}">${escape(nameOf(item))}</a>
        <p>${escape(subtitle)}</p>
      </article>`;
    }).join("")}</div>`;
  }

  function trackList(items, playlist = null) {
    const currentUri = live.current().item?.media_item?.uri;
    const playing = live.current().state === "playing";
    return `<div class="track-list">
      <div class="track-head" aria-hidden="true"><span></span><span>Titel</span><span>Album</span><span>${icon("clock", 16)}</span><span></span></div>
      ${items.map(item => {
        library.cache(item);
        const active = item.uri === currentUri;
        const album = item.album;
        const title = nameOf(item);
        const editablePosition = playlist && Number.isInteger(item.position) ? item.position : null;
        return `<div class="track-row${active ? " is-current" : ""}">
          ${button(active && playing ? "pause" : "play", `${title} ${active && playing ? "pausieren" : "abspielen"}`,
            "play-track", `${identity(item.uri)} ${!live.active || item.available === false ? "disabled" : ""}`, "track-play")}
          <div class="track-identity">${artwork(item, "", 96)}<div><strong>${escape(title)}</strong><small>${escape(artistOf(item) || (item.media_type === "radio" ? "Radio" : ""))}</small></div></div>
          ${album?.uri ? `<a class="track-album" href="${href(album.uri)}">${escape(album.name)}</a>` : '<span class="track-album"></span>'}
          <span class="duration">${item.duration ? time(item.duration) : "–"}</span>
          ${button("more", `Optionen für ${title}`, "track-options", `${identity(item.uri)} ${editablePosition === null ? "" : `data-playlist="${escape(playlist.uri)}" data-position="${editablePosition}"`}`)}
        </div>`;
      }).join("")}
    </div>`;
  }

  function homePage() {
    const playlists = library.homePlaylists();
    const history = library.history();
    return `${pageHeading("Übersicht")}${hero()}
      <section class="home-section">
        <div class="section-heading"><h2>Playlists aus deiner Bibliothek</h2><a href="#bibliothek" class="text-link" data-action="show-playlists">Alle Playlists</a></div>
        ${playlists?.items.length ? cards(playlists.items)
          : responseState(playlists, "Keine Playlists vorhanden", "", '<button class="secondary-button" data-action="retry-view">Erneut laden</button>')}
      </section>
      <section class="home-section recent-tracks">
        <div class="section-heading"><h2>Zuletzt gehört</h2></div>
        ${history?.items.length ? trackList(history.items) : responseState(history, "Noch keine zuletzt gehörten Titel", "",
          '<button class="secondary-button" data-action="retry-view">Erneut laden</button>')}
      </section>`;
  }

  function mediaFilters(types, selected, action, label) {
    return `<div class="filters" role="group" aria-label="${label}">
      ${types.map(id => `<button type="button" class="filter${id === selected ? " is-active" : ""}" data-action="${action}"
        ${identity(id)} aria-pressed="${id === selected}">${id === "all" ? "Alle" : listLabel[id]}</button>`).join("")}
    </div>`;
  }

  function collectionPage() {
    const context = searchContext("bibliothek");
    const { type } = context;
    const query = searchQuery(context);
    const result = library.collection(type, query);
    const useTrackList = type === "tracks" || type === "radios";
    return `${pageHeading("Bibliothek")}
      <div class="section-heading">
        ${mediaFilters(libraryOrder, type, "library-tab", "Medientyp filtern")}
        ${type === "playlists" ? button("plus", "Playlist erstellen", "new-playlist", "", "group-icon") : ""}
      </div>
      ${result?.items.length ? (useTrackList ? trackList(result.items) : cards(result.items)) : responseState(result,
        query ? "Keine Treffer" : "Keine Einträge vorhanden",
        query ? `Für „${query}“ gibt es in dieser Kategorie keine Treffer.` : "",
        '<button class="secondary-button" data-action="retry-view">Erneut laden</button>')}
      ${result?.more && result.items.length ? `<button class="secondary-button load-more" data-action="more-library" ${result.pending ? "disabled" : ""}>${result.pending ? "Wird geladen …" : "Mehr anzeigen"}</button>` : ""}
      ${result?.error && result.items.length ? `<p class="queue-empty">${escape(result.error)}</p>` : ""}`;
  }

  function searchPage() {
    const query = searchQuery(searchContext("suche"));
    const result = library.results();
    const heading = `${pageHeading("Suche")}
      <div class="section-heading">${mediaFilters(["all", ...listOrder], searchTab, "search-tab", "Suchkategorie auswählen")}</div>`;
    if (!query) return `${heading}${empty("search", "Was möchtest du hören?", "Suche nach Musik auf den mit Music Assistant verbundenen Anbietern.")}`;
    if (result.pending || result.query !== query) return `${heading}${empty("clock", "Music Assistant sucht …")}`;
    if (result.error) return `${heading}${empty("search", "Suche fehlgeschlagen", result.error,
      '<button class="secondary-button" data-action="retry-view">Erneut suchen</button>')}`;

    const renderGroup = type => type === "tracks" || type === "radios"
      ? trackList(result.groups[type])
      : cards(result.groups[type]);
    if (searchTab !== "all") {
      return heading + (result.groups?.[searchTab]?.length
        ? renderGroup(searchTab)
        : empty("search", "Keine Ergebnisse", `Für „${query}“ gibt es in dieser Kategorie keine Treffer.`));
    }

    const groups = listOrder.filter(type => result.groups?.[type]?.length);
    if (!groups.length) return `${heading}${empty("search", "Keine Ergebnisse", `Für „${query}“ gibt es keine Treffer.`)}`;
    return `${heading}${groups.map(type => `<section class="search-section">
      <div class="section-heading"><h2>${listLabel[type]}</h2></div>
      ${renderGroup(type)}
    </section>`).join("")}`;
  }

  function detailPage(uri) {
    const result = library.detail(uri);
    const item = result?.item;
    const retry = '<button class="secondary-button" data-action="retry-view">Erneut laden</button>';
    const fromSearch = history.state?.klangraumSearchResult === true;
    const back = `<a class="back-link" ${fromSearch ? 'href="#suche" data-search-back' : 'href="#bibliothek"'}>${icon("back", 17)}
      ${fromSearch ? "Zurück zur Suche" : "Bibliothek"}</a>`;
    if (!item) return back + responseState(result, "Eintrag nicht gefunden", "", retry);
    const isPlaylist = item.media_type === "playlist";
    const artist = item.media_type === "artist";
    const listed = artist || isPlaylist || item.media_type === "album";
    const description = [artistOf(item), item.year].filter(Boolean).join(" · ");
    return `${back}
      <div class="detail">${artwork(item)}
        <div class="detail-copy">
          <span>${mediaLabel[item.media_type] || "Musik"}</span>
          <h1>${escape(nameOf(item))}</h1>
          ${description ? `<p>${escape(description)}</p>` : ""}
          <div class="detail-actions">
            ${live.active && item.available !== false ? `<button type="button" class="primary-button" data-action="play-collection" ${identity(uri)}>${icon("play")} Abspielen</button>` : ""}
            ${button("more", "Optionen für " + nameOf(item), "track-options", identity(uri))}
          </div>
        </div>
      </div>
      ${listed ? (result.pending || result.error || !result.items?.length
        ? responseState(result, artist ? "Keine Alben vorhanden" : "Keine Titel vorhanden", "", retry)
        : artist ? cards(result.items) : trackList(result.items, isPlaylist && item.is_editable !== false ? item : null)) : ""}`;
  }

  function renderMain({ page, uri }) {
    main.hidden = page === "raeume";
    if (main.hidden) return;
    if (!connected()) {
      patch(main, pageHeading({ medium: "Bibliothek", uebersicht: "Übersicht", suche: "Suche", bibliothek: "Bibliothek" }[page]) + connectedEmpty());
      return;
    }
    const views = {
      uebersicht: homePage,
      suche: searchPage,
      bibliothek: collectionPage,
      medium: () => detailPage(uri),
    };
    patch(main, views[page]());
  }

  function volumeControls(room, { group = false, label = roomName(room), output = false } = {}) {
    if (!room) return "";
    const value = live.volume(room, group);
    const muted = live.muted(room, group);
    const canMute = live.canMute(room, group);
    const attrs = `data-group-volume="${group}" ${room.available === false ? "disabled" : ""}`;
    const muteLabel = !canMute ? " · Stummschaltung nicht verfügbar" : muted ? " · Ton einschalten" : " · Stummschalten";
    const mute = button(muted ? "muted" : "volume", label + muteLabel, "mute",
      `${identity(room.player_id)} data-group-volume="${group}" aria-pressed="${muted}" ${canMute ? "" : "disabled"}`);
    if (value === null) return mute + (output ? '<small class="room-volume-unavailable">Lautstärke nicht verfügbar</small>' : "");
    return `${mute}
      <input type="range" min="0" max="100" value="${value}" style="--fill:${value}%" data-volume="${escape(room.player_id)}" ${attrs} aria-label="${group ? "Gruppenlautstärke" : "Lautstärke"} ${escape(label)}">
      ${output ? `<output>${value}%</output>` : ""}`;
  }

  function roomVolume(room, options) {
    return `<div class="room-volume">${volumeControls(room, { ...options, output: true })}</div>`;
  }

  function isSyncGroup(room) {
    // Sync groups and universal groups of Music Assistant are both shown as rooms and groups.
    return ["sync_group", "universal_group"].includes(room.provider?.split("--", 1)[0]) ||
      room.player_id.startsWith("syncgroup_") || room.player_id.startsWith("ugp_");
  }

  function roomKind(room) {
    if (isSyncGroup(room)) return null;
    if (provider === "hass_players") {
      return { label: "Home Assistant", icon: "home" };
    }
    return live.isGroupPlayer(room) ? { label: "Gruppe", icon: "link" } : null;
  }

  function roomPlayback(room = live.active) {
    const current = live.current(room);
    const item = mediaOf(current.item);
    const queue = live.queue(room);
    const target = live.leader(room);
    const ready = connected() && !!target && room?.available !== false && target.available !== false &&
      (!!item || queue?.items > 0);
    // Music from a source (Spotify Connect, AirPlay) skips when that source allows it.
    const source = current.external ? (target?.source_list ?? []).find(entry => entry.id === target.active_source) : null;
    const canSkip = current.external && (source?.can_next_previous || target?.supported_features?.includes("next_previous"));
    const previous = ready && (!current.external || canSkip);
    const next = ready && (canSkip || (!current.external &&
      (queue?.next_item || (queue?.repeat_mode && queue.repeat_mode !== "off") ||
        (queue?.items ?? 0) > (queue?.current_index ?? 0) + 1)));
    const seekable = ready && current.duration > 0 && (!current.external || source?.can_seek || target?.supported_features?.includes("seek"));
    return { current, item, queue, target, ready, previous, next, seekable };
  }

  function trackControls({ current, ready, previous, next }, playerId) {
    const playing = current.state === "playing";
    const attrs = playerId ? identity(playerId) : "";
    return `
      ${button("previous", "Vorheriger Titel", "previous", `${attrs} ${previous ? "" : "disabled"}`)}
      ${button(playing ? "pause" : "play", playing ? "Pausieren" : "Abspielen", "toggle", `${attrs} ${ready ? "" : "disabled"}`, "transport-play")}
      ${button("next", "Nächster Titel", "next", `${attrs} ${next ? "" : "disabled"}`)}`;
  }

  function readSystemMediaPreference() {
    try {
      return localStorage.getItem(systemMediaKey) === "true";
    } catch {
      return false;
    }
  }

  function mediaActions({ ready, item, previous, next, seekable }) {
    if (!ready || !item) return [];
    return ["play", "pause", "stop", ...(previous ? ["previoustrack"] : []),
      ...(next ? ["nexttrack"] : []), ...(seekable ? ["seekto"] : [])];
  }

  function holdSystemMediaActions(milliseconds) {
    // WebKit can report play, pause or stop while it hands Now Playing to the
    // local audio element, sometimes well after the element has started.
    // Those reports do not come from the user and must not reach the room.
    systemMediaAudioControlsReadyAt = Math.max(systemMediaAudioControlsReadyAt, performance.now() + milliseconds);
  }

  async function handleSystemMedia(action, details) {
    if (!systemMediaEnabled) return;
    if (iosSystemMedia && (!systemMediaAudioActivated || systemMediaAudioAttempt ||
      performance.now() < systemMediaAudioControlsReadyAt)) {
      // WebKit can dispatch playback actions while handing the session to the local audio element.
      return;
    }
    const playback = roomPlayback();
    const { state, duration } = playback.current;
    if (!mediaActions(playback).includes(action)) return;
    const playing = state === "playing";
    if ((action === "play" && playing) || (action === "pause" && !playing)) return;
    const args = {};
    if (action === "seekto") {
      if (!Number.isFinite(details?.seekTime)) return;
      args.position = Math.min(Math.floor(duration), Math.max(0, Math.round(details.seekTime)));
    }
    try {
      await live.transport(systemMediaCommands[action], args, live.active.player_id);
    } catch (error) {
      showError(error);
    }
  }

  function clearSystemMedia() {
    if (!systemMedia || !systemMediaMetadata) return;
    for (const action of registeredMediaActions) systemMedia.setActionHandler(action, null);
    registeredMediaActions.clear();
    systemMedia.metadata = null;
    systemMedia.playbackState = "none";
    setSystemPosition();
    systemMediaMetadata = "";
    if (systemMediaAudio) systemMediaAudio.removeAttribute("title");
    document.title = "Klangraum · Multiroom Audio";
  }

  function setSystemPosition(position) {
    try {
      systemMedia.setPositionState?.(position);
    } catch {
      // Some browsers accept metadata and actions without accepting a position.
    }
  }

  function updateSystemMediaAudioControls() {
    const controls = document.querySelector("#system-media-ios");
    if (!controls) return;
    controls.hidden = !systemMediaEnabled;
    const active = systemMediaAudio && !systemMediaAudio.paused && !systemMediaAudioAttempt;
    const activate = controls.querySelector("button");
    activate.disabled = !!active || systemMediaAudioLoading || !!systemMediaAudioAttempt;
    // Starts by itself with the next tap; the button is only the way out when that failed.
    activate.hidden = !systemMediaAudioError;
    activate.textContent = systemMediaAudioSource ? "Sperrbildschirm aktivieren" : "Audiospur laden";
    controls.querySelector('[role="status"]').textContent = systemMediaAudioError ||
      (systemMediaAudioLoading ? "Audiospur wird geladen …"
        : active ? "Audiospur aktiv. Du kannst jetzt den Sperrbildschirm prüfen."
        : systemMediaAudioAttempt ? "Audiospur wird gestartet …"
        : systemMediaAudioActivated && systemMediaAudioState === "paused" ? "Der gewählte Titel ist pausiert." : "");
  }

  async function prepareSystemMediaAudio() {
    if (!iosSystemMedia || systemMediaAudioSource || systemMediaAudioLoading) return;
    systemMediaAudioLoading = true;
    systemMediaAudioError = "";
    updateSystemMediaAudioControls();
    try {
      // Fetch once so Safari can seek locally even on a static server without HTTP ranges.
      const response = await fetch("system-media-anchor.mp3");
      if (!response.ok) throw new Error(response.statusText);
      systemMediaAudioSource = await response.blob();
      queueMicrotask(() => tryStartSystemMediaOnOpen());
    } catch {
      if (systemMediaEnabled) systemMediaAudioError = "Die Audiospur konnte nicht geladen werden.";
      return;
    } finally {
      systemMediaAudioLoading = false;
      updateSystemMediaAudioControls();
    }
  }

  async function playSystemMediaAudio() {
    const audio = systemMediaAudio;
    if (!audio || !audio.paused || systemMediaAudioAttempt) return;
    const attempt = Symbol();
    systemMediaAudioAttempt = attempt;
    systemMediaAudioError = "";
    updateSystemMediaAudioControls();
    try {
      holdSystemMediaActions(1000);
      await audio.play();
      if (systemMediaAudioAttempt === attempt && systemMediaAudioState === "paused") {
        // Let iOS attach the media card before pausing a newly activated audio element.
        await new Promise(resolve => setTimeout(resolve, 100));
        if (systemMediaAudioAttempt === attempt && systemMediaAudioState === "paused") {
          holdSystemMediaActions(1000);
          audio.pause();
        }
      }
    } catch {
      if (systemMediaAudioAttempt === attempt && !systemMediaAudioQuiet) {
        systemMediaAudioError = "Safari hat die Audiospur nicht gestartet. Tippe erneut auf „Sperrbildschirm aktivieren“.";
      }
    } finally {
      if (systemMediaAudioAttempt === attempt) {
        systemMediaAudioAttempt = undefined;
        updateSystemMediaAudioControls();
      }
      systemMediaAudioQuiet = false;
    }
  }

  function enableSystemMediaAudio(reactivate = false) {
    if (!iosSystemMedia || !systemMediaEnabled) return;
    if (!systemMediaAudioSource) {
      void prepareSystemMediaAudio();
      return;
    }
    const playback = roomPlayback();
    if (!mediaActions(playback).length) {
      systemMediaAudioError = "Wähle einen Raum, in dem ein Titel angezeigt wird.";
      updateSystemMediaAudioControls();
      return;
    }
    // The user is activating the lock screen card: ignore what WebKit reports during the handoff.
    holdSystemMediaActions(2500);
    if (!systemMediaAudio) {
      // iOS uses a real media element for Now Playing. The local file starts with
      // a very quiet low-frequency signal, followed by silence.
      const audio = document.createElement("audio");
      audio.title = nameOf(playback.item);
      audio.src = URL.createObjectURL(systemMediaAudioSource);
      audio.className = "system-media-audio";
      audio.loop = true;
      audio.controls = true;
      audio.disableRemotePlayback = true;
      audio.tabIndex = -1;
      audio.setAttribute("aria-hidden", "true");
      audio.addEventListener("timeupdate", () => {
        if (audio.currentTime >= 56) audio.currentTime = 2;
      });
      audio.addEventListener("playing", () => {
        // Register track actions again once iOS is using this audio element.
        if (audio === systemMediaAudio && !audio.paused && systemMediaAudioState !== "none") {
          holdSystemMediaActions(systemMediaAudioActivated ? 1000 : 2500);
          systemMediaAudioActivated = true;
          syncSystemMedia(true);
        }
        updateSystemMediaAudioControls();
      });
      audio.addEventListener("pause", updateSystemMediaAudioControls);
      document.body.append(audio);
      systemMediaAudio = audio;
    }
    if (systemMediaAudio.error) {
      systemMediaAudioActivated = false;
      systemMediaAudio.load();
    }
    syncSystemMedia(true);
    if (reactivate || !systemMediaAudioActivated || systemMediaAudioState === "playing") void playSystemMediaAudio();
  }

  function syncSystemMediaAudio(state) {
    if (state === systemMediaAudioState) return;
    systemMediaAudioState = state;
    if (!systemMediaAudio) return;
    if (state === "playing") void playSystemMediaAudio();
    else {
      systemMediaAudioAttempt = undefined;
      systemMediaAudio.pause();
      if (state === "none") {
        systemMediaAudioActivated = false;
        if (systemMediaAudio.readyState > 0) systemMediaAudio.currentTime = 2;
      }
      updateSystemMediaAudioControls();
    }
  }

  function releaseSystemMediaAudio() {
    if (systemMediaAudio) {
      systemMediaAudio.pause();
      systemMediaAudio.remove();
      URL.revokeObjectURL(systemMediaAudio.src);
      systemMediaAudio = undefined;
    }
    systemMediaAudioAttempt = undefined;
    systemMediaAudioActivated = false;
    systemMediaAudioControlsReadyAt = 0;
    systemMediaAudioState = "none";
    systemMediaAudioError = "";
    updateSystemMediaAudioControls();
  }

  function syncSystemMedia(refreshActions = false) {
    // On iOS the local element is what owns the system card. Avoid claiming a
    // separate media session before the user activates that element.
    if (!systemMedia || !systemMediaEnabled || (iosSystemMedia && !systemMediaAudio)) return;
    const playback = roomPlayback();
    const actions = mediaActions(playback);
    if (!actions.length) {
      if (connected()) syncSystemMediaAudio("none");
      else releaseSystemMediaAudio();
      clearSystemMedia();
      return;
    }
    const { current, item, queue } = playback;
    const cover = library.artwork(item, 512);
    const album = typeof item.album === "string" ? item.album : item.album?.name ?? "";
    const metadata = { title: nameOf(item), artist: artistOf(item), album, artwork: cover ? [{ src: cover }] : [] };
    const key = JSON.stringify(metadata);
    // WebKit can use the media element's title when it builds Now Playing info.
    if (systemMediaAudio && systemMediaAudio.title !== metadata.title) systemMediaAudio.title = metadata.title;
    document.title = [metadata.title, metadata.artist, "Klangraum"].filter(Boolean).join(" · ");
    if (key !== systemMediaMetadata || refreshActions) {
      systemMedia.metadata = new MediaMetadata(metadata);
      systemMediaMetadata = key;
    }
    for (const action of registeredMediaActions) {
      if (actions.includes(action)) continue;
      systemMedia.setActionHandler(action, null);
      registeredMediaActions.delete(action);
    }
    for (const action of actions) {
      if ((!refreshActions && registeredMediaActions.has(action)) || unsupportedMediaActions.has(action)) continue;
      try {
        systemMedia.setActionHandler(action, details => void handleSystemMedia(action, details));
        registeredMediaActions.add(action);
      } catch {
        unsupportedMediaActions.add(action);
      }
    }
    if (refreshActions && iosSystemMedia) {
      for (const action of ["seekbackward", "seekforward"]) {
        if (unsupportedMediaActions.has(action)) continue;
        try {
          systemMedia.setActionHandler(action, null);
        } catch {
          unsupportedMediaActions.add(action);
        }
      }
    }
    // A Music Assistant player can report idle with a resumable title still loaded.
    const playbackState = current.state === "playing" ? "playing" : "paused";
    if ((!iosSystemMedia || systemMediaAudioActivated) && systemMedia.playbackState !== playbackState) {
      systemMedia.playbackState = playbackState;
    }
    syncSystemMediaAudio(playbackState);
    if (Number.isFinite(current.duration) && current.duration > 0 && Number.isFinite(current.elapsed)) {
      const speed = current.external ? 1 : queue?.playback_speed;
      setSystemPosition({
        duration: current.duration,
        position: Math.min(current.duration, Math.max(0, current.elapsed)),
        playbackRate: Number.isFinite(speed) && speed > 0 ? speed : 1,
      });
    } else {
      setSystemPosition();
    }
  }

  function setSystemMediaEnabled(enabled) {
    systemMediaEnabled = !!systemMedia && enabled;
    if (systemMediaEnabled) syncSystemMedia();
    else {
      releaseSystemMediaAudio();
      clearSystemMedia();
    }
    const checkbox = document.querySelector("#system-media-controls");
    if (checkbox) checkbox.checked = systemMediaEnabled;
    updateSystemMediaAudioControls();
    void prepareSystemMediaAudio();
  }

  function roomCard(room, activeTarget) {
    const dedicated = live.isGroupPlayer(room);
    const members = live.memberDevices(room);
    const group = dedicated || members.length > 0;
    const devices = dedicated ? members : [room, ...members];
    const name = dedicated ? roomName(room) : devices.map(roomName).join(" + ");
    const kind = roomKind(room);
    const isActive = room === activeTarget || room === live.active;
    const online = room.available !== false;
    const playback = roomPlayback(room);
    const { current, item, target } = playback;
    const canPlay = online && target.available !== false;
    const playing = canPlay && current.state === "playing";
    const status = !canPlay ? "Offline" : playing ? "Spielt"
      : current.state === "paused" ? "Pausiert" : room.powered === false ? "Ausgeschaltet" : "Bereit";
    const activeGroup = target !== room && !target.hide_in_ui && live.isGroupPlayer(target) ? roomName(target) : "";
    const attrs = `${identity(room.player_id)} ${online ? "" : "disabled"}`;
    const album = item?.album?.name ?? item?.album;
    const details = [artistOf(item), typeof album === "string" ? album : ""].filter(Boolean).join(" · ");
    const title = item ? nameOf(item) : "Kein Titel";
    return `<article class="room-card${group ? " is-group" : ""}${isActive ? " is-active" : ""}${online ? "" : " is-offline"}" data-room-card="${escape(room.player_id)}" aria-label="${escape(name)}">
      <div class="room-card-heading">
        <button type="button" class="room-select" data-action="select-room" ${attrs} aria-pressed="${isActive}" title="${escape(name)} als Wiedergabeziel wählen">
          <span class="room-icon">${icon(isSyncGroup(room) ? roomIcon(room) : group ? "link" : kind?.icon ?? "speaker", 21)}</span>
          <span class="room-name">
            <strong>${escape(name)}</strong>
            <small>${kind ? `<span class="room-kind">${kind.label}</span> · ` : ""}${playing ? equalizer : ""}${status}${canPlay && sourceLabel(room) ? ` · <span class="room-source">${escape(sourceLabel(room))}</span>` : ""}</small>
            ${activeGroup ? `<small title="${escape(activeGroup)}">In ${escape(activeGroup)}</small>` : ""}
          </span>
          ${isActive ? `<span class="room-selected" aria-hidden="true">${icon("check", 13)}</span>` : ""}
        </button>
        ${button("transfer", `Musik von ${activeGroup || name} übertragen`, "transfer-queue",
          `${identity(room.player_id)} ${canPlay && !current.external && (live.queue(room)?.items ?? 0) > 0 ? "" : "disabled"}`, "room-add")}
        ${button("clear", `Wiedergabe in ${activeGroup || name} stoppen und leeren`, "clear-playback",
          `${identity(room.player_id)} ${canPlay && (playing || current.external || (live.queue(room)?.items ?? 0) > 0) ? "" : "disabled"}`, "room-add")}
        ${button("multiroom", `Weitere Player zu ${activeGroup || name} hinzufügen`, "group", `${identity(room.player_id)} ${canPlay ? "" : "disabled"}`, "room-add")}
      </div>
      <div class="room-media">
        <button type="button" class="room-media-info" data-action="select-room" ${attrs} aria-label="${escape(`${title} · ${name} als Wiedergabeziel wählen`)}">
          ${item ? artwork(item, "", 96) : `<span class="room-media-placeholder" aria-hidden="true">${icon("music", 19)}</span>`}
          <span class="room-media-caption">
            <strong title="${escape(title)}">${escape(title)}</strong>
            ${details ? `<small title="${escape(details)}">${escape(details)}</small>` : ""}
          </span>
        </button>
        <div class="room-transport" role="group" aria-label="Wiedergabe ${escape(name)}">${trackControls(playback, room.player_id)}</div>
      </div>
      ${devices.length > 1 ? `<p class="room-volume-title">Gruppenlautstärke</p>
      ${roomVolume(room, { group, label: name })}` : `<p class="room-volume-title">${escape(roomName(devices[0] ?? room))}</p>
      ${roomVolume(devices[0] ?? room)}`}
      ${devices.length > 1 ? `<ul class="room-members" aria-label="Lautstärke je Gerät">${devices.map(device => `<li class="room-member">
        <span class="room-member-name">${escape(roomName(device))}${device.available === false ? "<small>Offline</small>" : ""}</span>
        ${roomVolume(device)}
      </li>`).join("")}</ul>` : ""}
    </article>`;
  }

  function queuePanel() {
    const current = live.current();
    const item = mediaOf(current.item);
    const queue = live.queue();
    const list = live.queueItems;
    const next = list?.items ?? [];
    const locked = queue?.last_locked_index ?? queue?.index_in_buffer ?? queue?.current_index ?? -1;
    return `<div class="queue-body">
      ${item ? `<div class="queue-caption">Aktueller Titel</div><div class="queue-row is-current">${artwork(item, "", 96)}<div><strong>${escape(nameOf(item))}</strong><small>${escape(artistOf(item))}</small></div>${current.state === "playing" ? equalizer : icon("pause", 18)}</div>` : ""}
      <div class="queue-caption">Als Nächstes</div>
      ${next.length ? `<ol class="queue-list">${next.map((entry, pos) => {
        const media = mediaOf(entry);
        const title = nameOf(media);
        const index = list.offset + pos;
        const editable = index > locked;
        const attrs = identity(entry.queue_item_id);
        return `<li class="queue-row">
          <button type="button" class="queue-item" data-action="queue-play" ${attrs} aria-label="${escape(title)} abspielen" ${entry.available === false ? "disabled" : ""}>${artwork(media, "", 96)}<span><strong>${escape(title)}</strong><small>${escape(artistOf(media))}</small></span></button>
          ${button("up", title + " nach oben verschieben", "queue-up", `${attrs} ${pos === 0 || index - 1 <= locked ? "disabled" : ""}`)}
          ${button("close", title + " aus Warteschlange entfernen", "queue-remove", `${attrs} ${!editable ? "disabled" : ""}`)}
        </li>`;
      }).join("")}</ol>` : `<p class="queue-empty">${escape(list?.pending ? "Wird geladen …" : list?.error || "Die Warteschlange ist leer.")}</p>`}
      ${list?.error ? '<button class="secondary-button load-more" data-action="retry-queue">Erneut laden</button>' : ""}
      ${list?.more && !list.error ? `<button class="secondary-button load-more" data-action="more-queue" ${list.pending ? "disabled" : ""}>Mehr anzeigen</button>` : ""}
    </div>`;
  }

  // Where the music of a player comes from: its Music Assistant queue ("App") or
  // a source of the player or a plugin, such as Spotify Connect or AirPlay.
  function sourceLabel(room) {
    const target = live.leader(room);
    const current = live.current(room);
    if (!target || !current.item) return "";
    // Plugins such as Spotify Connect play their stream through the player queue,
    // so the queue item's provider and URI tell them apart from music of the app.
    const media = current.item.media_item ?? current.item;
    const id = target.active_source ?? target.current_media?.source_id ?? "";
    const source = (target.source_list ?? []).find(entry => entry.id === id);
    const hint = [media.provider, media.uri, media.media_type === "audio_source" || media.media_type === "plugin_source" ? media.name : "",
      current.item.streamdetails?.provider, current.item.uri, target.current_media?.uri,
      current.external ? [source?.name, id].join(" ") : ""].filter(Boolean).join(" ");
    if (/spotify_connect|spotify connect|librespot/i.test(hint)) return "Spotify";
    if (/airplay|shairport/i.test(hint)) return "AirPlay";
    if (!current.external) return "App";
    if (/spotify/i.test(hint)) return "Spotify";
    return source?.name || "";
  }

  function isPlaying(room) {
    return room.available !== false && live.leader(room).available !== false && live.current(room).state === "playing";
  }

  // The rooms Klangraum offers are the sync groups of Music Assistant.
  function roomLists() {
    const players = live.players;
    // Playing groups first; otherwise keep the order Music Assistant reports.
    const playing = new Set(players.filter(isPlaying));
    const groups = players.filter(isSyncGroup).sort((a, b) => playing.has(b) - playing.has(a));
    return { players, groups };
  }

  function targetName(room) {
    if (!room) return "Kein Raum";
    if (live.isGroupPlayer(room)) return roomName(room);
    return [room, ...live.memberDevices(room)].map(roomName).join(" + ");
  }

  function renderRail({ page }) {
    const { players, groups: syncGroups } = roomLists();
    const online = syncGroups.filter(room => room.available !== false);
    // A room is a sync group named like one of its players; every other sync group is a group.
    const sameName = name => name.trim().toLocaleLowerCase("de");
    const playerNames = new Set(players.filter(room => !live.isGroupPlayer(room)).map(room => sameName(roomName(room))));
    const shown = syncGroups.filter(room => playerNames.has(sameName(roomName(room))) === (roomTab === "rooms"));
    const tabs = [["rooms", "Räume", "speaker"], ["groups", "Gruppen", "speakers"]].map(([id, label, symbol]) =>
      `<button type="button" data-action="room-tab" ${identity(id)} aria-pressed="${roomTab === id}">${icon(symbol, 17)} ${label}</button>`).join("");
    const activeTarget = live.leader();
    rail.classList.toggle("is-page", page === "raeume");
    patch(rail, `
      <div class="rail-heading">
        <div><h2>Deine Räume</h2><p>${count(online.length, "Gruppe online", "Gruppen online")}</p></div>
      </div>
      ${!connected() ? (page === "raeume" ? connectedEmpty() : '<p class="queue-empty">Verbinde Music Assistant, um deine Räume zu sehen.</p>')
        : players.length ? `<div class="rail-tabs room-tabs" role="group" aria-label="Ansicht">${tabs}</div>
          ${shown.length
            ? `<div class="room-list">${shown.map(room => roomCard(room, activeTarget)).join("")}</div>`
            : `<p class="queue-empty">${roomTab === "rooms" ? "Keine Räume vorhanden." : "Keine Gruppen vorhanden."} Lege Sync-Gruppen in Music Assistant unter Player an.</p>`}`
        : `<p class="queue-empty">${escape(live.loading ? "Player werden geladen …" : live.error || "Music Assistant meldet keine Player für dieses Konto.")}</p>
          ${live.loading ? "" : '<button type="button" class="secondary-button load-more" data-action="reload-players">Räume aktualisieren</button>'}`}`);
  }

  function modeButtons(queue, current) {
    const repeat = queue?.repeat_mode ?? "off";
    const usable = queue && !current.external ? "" : "disabled";
    return {
      shuffle: button("shuffle", "Zufällige Wiedergabe", "shuffle", `aria-pressed="${!!queue?.shuffle_enabled}" ${usable}`, "aux-control"),
      repeat: button(repeat === "one" ? "repeatOne" : "repeat", "Wiederholen · " + ({ off: "aus", all: "alle Titel", one: "aktueller Titel" }[repeat] ?? "aus"),
        "repeat", `aria-pressed="${repeat !== "off"}" ${usable}`, "aux-control"),
    };
  }

  function progressPercent(current) {
    return current.duration ? Math.min(100, current.elapsed / current.duration * 100) : 0;
  }

  function progressBar(current, seekable) {
    return `<div class="progress"><span data-elapsed>${time(current.elapsed)}</span>
      <input type="range" data-progress min="0" max="${Math.max(1, Math.floor(current.duration))}" step="1" value="${Math.floor(current.elapsed)}" style="--fill:${progressPercent(current)}%" aria-label="Wiedergabeposition" aria-valuetext="${time(current.elapsed)}" ${seekable ? "" : "disabled"}>
      <span>${current.duration ? time(current.duration) : "–"}</span>
    </div>`;
  }

  function renderPlayer() {
    const playback = roomPlayback();
    const { current, item, queue, target, seekable } = playback;
    const group = !!target && (live.isGroupPlayer(target) || live.memberDevices(target).length > 0);
    const volume = volumeControls(target, { group, label: "Wiedergabeziel" });
    const modes = modeButtons(queue, current);
    const title = item ? nameOf(item) : "Kein Titel";
    const artist = artistOf(item);
    const device = connected() ? targetName(target) : "Keine Serververbindung";
    return `
      <span class="player-line" aria-hidden="true"><i style="width:${progressPercent(current)}%"></i></span>
      <button type="button" class="player-track" data-action="open-now-playing" aria-haspopup="dialog"
        aria-label="${escape(`${title} · ${device} · Wiedergabe öffnen`)}" ${connected() ? "" : "disabled"}>
        ${item ? artwork(item, "", 96) : `<span class="player-placeholder">${icon("music", 22)}</span>`}
        <span class="player-track-caption">
          <strong>${escape(title)}</strong>
          ${artist ? `<small>${escape(artist)}</small>` : ""}
          <small class="player-device">${icon(target ? roomIcon(target) : "speaker", 13)}<span>${escape(device)}</span></small>
        </span>
      </button>
      <div class="transport">
        <div class="transport-controls">${modes.shuffle}${trackControls(playback)}${modes.repeat}</div>
        ${progressBar(current, seekable)}
      </div>
      <div class="player-extras">
        ${button("list", "Warteschlange anzeigen", "open-queue", 'aria-haspopup="dialog"')}
        ${button("speaker", "Räume anzeigen", "show-rooms", "", "player-rooms")}
        ${volume ? `<span class="player-separator"></span>${volume}` : ""}
      </div>`;
  }

  // One speaker for a single player, two speakers for several.
  function roomIcon(room) {
    const devices = live.memberDevices(room).length + (live.isGroupPlayer(room) ? 0 : 1);
    return devices > 1 ? "speakers" : "speaker";
  }

  function deviceButton(room, action, attrs = "", selected = false) {
    const state = live.current(room).state;
    const status = isPlaying(room) ? "Spielt" : state === "paused" ? "Pausiert" : room.powered === false ? "Ausgeschaltet" : "Bereit";
    return `<button type="button" class="np-device${selected ? " is-active" : ""}" data-action="${action}" ${identity(room.player_id)} ${attrs}>
      <span class="room-icon">${icon(roomIcon(room), 18)}</span>
      <span class="room-name"><strong>${escape(targetName(room))}</strong><small>${isPlaying(room) ? equalizer : ""}${status}${sourceLabel(room) ? ` · <span class="room-source">${escape(sourceLabel(room))}</span>` : ""}</small></span>
      ${selected ? `<span class="room-selected" aria-hidden="true">${icon("check", 13)}</span>` : ""}
    </button>`;
  }

  function nowPlayingView() {
    if (!connected()) return empty("link", "Keine Serververbindung");
    const playback = roomPlayback();
    const { current, item, queue, target, seekable } = playback;
    const modes = modeButtons(queue, current);
    const dedicated = !!target && live.isGroupPlayer(target);
    const members = target ? live.memberDevices(target) : [];
    const group = dedicated || members.length > 0;
    const album = typeof item?.album === "string" ? item.album : item?.album?.name ?? "";
    const subtitle = [artistOf(item), album].filter(Boolean).join(" · ");
    const choices = roomLists().groups.filter(room => room.available !== false);
    const devices = target ? (dedicated ? members : [target, ...members]) : [];
    return `
      <div class="np-art">${item ? artwork(item, "", 512) : `<span class="player-placeholder">${icon("music", 40)}</span>`}</div>
      <div class="np-caption"><strong>${escape(item ? nameOf(item) : "Kein Titel")}</strong>${subtitle ? `<small>${escape(subtitle)}</small>` : ""}</div>
      ${progressBar(current, seekable)}
      <div class="transport-controls np-transport">${modes.shuffle}${trackControls(playback)}${modes.repeat}</div>
      ${target ? `<section class="np-section" aria-label="Lautstärke">
        ${devices.length > 1 ? `<h3>Gruppenlautstärke</h3>
        ${roomVolume(target, { group, label: targetName(target) })}` : `<h3>${escape(roomName(devices[0] ?? target))}</h3>
        ${roomVolume(devices[0] ?? target)}`}
        ${devices.length > 1 ? `<ul class="room-members" aria-label="Lautstärke je Gerät">${devices.map(device => `<li class="room-member">
          <span class="room-member-name">${escape(roomName(device))}${device.available === false ? "<small>Offline</small>" : ""}</span>
          ${roomVolume(device)}
        </li>`).join("")}</ul>` : ""}
      </section>` : ""}
      <section class="np-section" aria-label="Wiedergabegerät">
        <div class="np-section-heading"><h3>Wiedergabegerät</h3>
          ${target ? `<span class="np-heading-actions">
            ${button("transfer", `Musik von ${targetName(target)} übertragen`, "transfer-queue",
              `${identity(live.active.player_id)} ${!current.external && (queue?.items ?? 0) > 0 ? "" : "disabled"}`, "room-add")}
            ${button("clear", `Wiedergabe in ${targetName(target)} stoppen und leeren`, "clear-playback",
              `${identity(live.active.player_id)} ${current.external || (queue?.items ?? 0) > 0 || live.active.playback_state === "playing" ? "" : "disabled"}`, "room-add")}
            ${button("multiroom", `Weitere Player zu ${targetName(target)} hinzufügen`, "group", identity(target.player_id), "room-add")}
          </span>` : ""}</div>
        ${choices.length ? `<div class="np-devices">${choices.map(room => {
          const selected = room === target || room === live.active;
          return deviceButton(room, "select-room", `data-key="np-${escape(room.player_id)}" aria-pressed="${selected}"`, selected);
        }).join("")}</div>` : '<p class="queue-empty">Kein Raum verfügbar.</p>'}
      </section>
      ${queue ? `<section class="np-section" aria-label="Autoplay">
        <div class="np-section-heading"><h3>Autoplay</h3>${autoplayButton(queue, current)}</div>
        ${autoplayModes(queue)}
      </section>
      <section class="np-section" aria-label="Crossfade">
        <div class="np-section-heading"><h3>Crossfade</h3>${crossfadeButton(queue, current)}</div>
        ${settingSelect(queue, "crossfade_mode", "Modus")}
      </section>` : ""}
      <div class="np-actions">
        <button type="button" class="secondary-button" data-action="np-rooms">${icon("speaker", 17)} Alle Räume</button>
      </div>`;
  }

  // Music Assistant's autoplay ("Don't stop the music") adds similar music once the queue ends.
  function autoplayEnabled(queue) {
    return !!(queue?.autoplay_enabled ?? queue?.dont_stop_the_music_enabled);
  }

  function autoplayButton(queue, current) {
    const enabled = autoplayEnabled(queue);
    const repeat = (queue?.repeat_mode ?? "off") !== "off";
    const usable = queue && !current.external && (enabled || !repeat);
    const hint = repeat && !enabled ? "Autoplay geht nur, wenn Wiederholen aus ist" : "Ähnliche Musik abspielen, wenn die Warteschlange endet";
    return `<button type="button" class="secondary-button autoplay-button" data-action="autoplay" aria-pressed="${enabled}"
      title="${hint}" ${usable ? "" : "disabled"}>${icon("autoplay", 17)} ${enabled ? "An" : "Aus"}</button>`;
  }

  // Queue settings of Music Assistant (autoplay and crossfade mode), stored per queue.
  const queueConfigs = new Map();
  const settingLabels = {
    autoplay_mode: {
      global: "Wie in Music Assistant eingestellt",
      auto: "Automatisch",
      similar: "Ähnliche Titel",
      similar_artists: "Ähnliche Künstler",
      library: "Aus der Bibliothek",
      playlist: "Aus einer Playlist",
    },
    crossfade_mode: {
      global: "Wie in Music Assistant eingestellt",
      standard_crossfade: "Standard",
      smart_crossfade: "Smart (mit Beat-Anpassung)",
    },
  };

  async function loadQueueConfig(queueId) {
    const known = queueConfigs.get(queueId);
    queueConfigs.set(queueId, { ...known, pending: true });
    try {
      const config = await api.command("config/player_queues/get", { queue_id: queueId });
      if (!config?.values) throw new Error("Einstellungen nicht verfügbar");
      queueConfigs.set(queueId, { values: config.values });
    } catch (error) {
      // Older servers or accounts without config access: the modes stay as set in Music Assistant.
      queueConfigs.set(queueId, { error: error.message || "Nicht verfügbar" });
    }
    renderNowPlaying();
  }

  async function saveQueueConfig(queueId, values) {
    try {
      await api.command("config/player_queues/save", { queue_id: queueId, values });
    } catch (error) {
      showError(error);
    }
    await loadQueueConfig(queueId);
  }

  function settingValue(entry) {
    return entry?.value ?? entry?.default_value ?? "";
  }

  // A select for one queue setting; empty while loading or when the server has no such setting.
  function settingSelect(queue, key, label) {
    const config = queueConfigs.get(queue.queue_id);
    if (!config) {
      void loadQueueConfig(queue.queue_id);
      return "";
    }
    const entry = config.values?.[key];
    if (!entry?.options?.length) return "";
    const value = settingValue(entry);
    const labels = settingLabels[key] ?? {};
    const order = Object.keys(labels);
    const rank = option => order.includes(option.value) ? order.indexOf(option.value) : order.length;
    const options = [...entry.options].sort((a, b) => rank(a) - rank(b)).map(option =>
      `<option value="${escape(option.value)}" ${option.value === value ? "selected" : ""} ${option.disabled ? "disabled" : ""}>
        ${escape(labels[option.value] ?? option.title ?? option.value)}</option>`).join("");
    const placeholder = labels[value] || entry.options.some(option => option.value === value) ? ""
      : `<option value="" selected disabled>${label} wählen</option>`;
    return `<label class="np-select"><span>${label}</span>
      <select data-setting="${key}" data-queue="${escape(queue.queue_id)}" ${config.pending ? "disabled" : ""}>${placeholder}${options}</select></label>`;
  }

  function autoplayModes(queue) {
    const mode = settingValue(queueConfigs.get(queue.queue_id)?.values?.autoplay_mode);
    return settingSelect(queue, "autoplay_mode", "Modus") +
      (mode === "playlist" ? settingSelect(queue, "autoplay_playlist", "Playlist") : "");
  }

  // Crossfade blends the end of a track into the next one; switched per queue at runtime.
  function crossfadeButton(queue, current) {
    const enabled = !!queue?.crossfade_enabled;
    const available = queue?.crossfade_available !== false;
    const usable = queue && !current.external && (enabled || available);
    const hint = available ? "Titel ineinander überblenden" : "Dieser Player kann nicht überblenden";
    return `<button type="button" class="secondary-button autoplay-button" data-action="crossfade" aria-pressed="${enabled}"
      title="${hint}" ${usable ? "" : "disabled"}>${icon("crossfade", 17)} ${enabled ? "An" : "Aus"}</button>`;
  }

  function sheetOpen() {
    return dialog.open && dialog.dataset.view === "now-playing";
  }

  function sheetTabs() {
    return [["now", "Jetzt läuft", "music"], ["queue", "Warteschlange", "list"]].map(([id, label, symbol]) =>
      `<button type="button" data-action="np-tab" ${identity(id)} aria-pressed="${sheetTab === id}">${icon(symbol, 17)} ${label}</button>`).join("");
  }

  function renderNowPlaying() {
    const body = document.querySelector("#now-playing");
    if (!sheetOpen() || !body) return;
    const tabs = document.querySelector("#np-tabs");
    if (tabs) patch(tabs, sheetTabs());
    patch(body, sheetTab === "queue" && connected() ? queuePanel() : nowPlayingView());
  }

  function openNowPlaying(tab) {
    sheetTab = tab;
    queueConfigs.clear(); // read the queue settings afresh each time the sheet opens
    showDialog(tab === "queue" ? "Warteschlange" : "Jetzt läuft", '<div id="now-playing" class="now-playing"></div>', "now-playing");
    // A switch between both views takes the place of the title.
    dialogContent.querySelector("#dialog-title").classList.add("visually-hidden");
    dialogContent.querySelector(".dialog-heading").insertAdjacentHTML("afterbegin",
      '<div class="rail-tabs np-tabs" id="np-tabs" role="group" aria-label="Ansicht"></div>');
    if (tab === "queue") void live.loadQueueItems();
    renderNowPlaying();
  }

  function renderClock() {
    const current = live.current();
    const seconds = Math.floor(current.elapsed);
    for (const slider of document.querySelectorAll("[data-progress]")) {
      if (slider === sliderInUse) continue;
      slider.value = Math.min(seconds, Number(slider.max));
      slider.style.setProperty("--fill", `${Number(slider.value) / Number(slider.max) * 100}%`);
      slider.setAttribute("aria-valuetext", time(seconds));
      const label = slider.parentElement.querySelector("[data-elapsed]");
      if (label) label.textContent = time(seconds);
    }
    const line = player.querySelector(".player-line i");
    if (line) line.style.width = `${progressPercent(current)}%`;
  }

  // Updates patch the rendered markup into the live DOM instead of replacing it.
  // Running animations, loaded artwork, focus and a slider in use survive that.
  function keyOf(node) {
    return node.nodeType === Node.ELEMENT_NODE ? node.dataset?.roomCard ?? node.dataset?.key ?? "" : "";
  }

  function sameKind(from, to) {
    return from.nodeType === to.nodeType && from.nodeName === to.nodeName &&
      (from.nodeName !== "INPUT" || from.type === to.type);
  }

  function morphNode(from, to) {
    if (from === sliderInUse) return;
    if (from.nodeType !== Node.ELEMENT_NODE) {
      if (from.nodeValue !== to.nodeValue) from.nodeValue = to.nodeValue;
      return;
    }
    for (const { name } of [...from.attributes]) {
      if (!to.hasAttribute(name)) from.removeAttribute(name);
    }
    for (const { name, value } of to.attributes) {
      if (from.getAttribute(name) !== value) from.setAttribute(name, value);
    }
    if (from.nodeName === "INPUT") {
      if (from.value !== to.value) from.value = to.value;
      if (from.checked !== to.checked) from.checked = to.checked;
    }
    morphChildren(from, to);
  }

  function morphChildren(from, to) {
    const keyed = new Map();
    for (const child of from.children) {
      const key = keyOf(child);
      if (key) keyed.set(key, child);
    }
    let cursor = from.firstChild;
    for (const next of [...to.childNodes]) {
      const key = keyOf(next);
      const match = key ? keyed.get(key) : cursor && !keyOf(cursor) && sameKind(cursor, next) ? cursor : null;
      if (match && sameKind(match, next)) {
        keyed.delete(key);
        if (match === cursor) cursor = cursor.nextSibling;
        else from.insertBefore(match, cursor);
        morphNode(match, next);
      } else {
        from.insertBefore(next, cursor);
      }
    }
    while (cursor) {
      const following = cursor.nextSibling;
      cursor.remove();
      cursor = following;
    }
  }

  function patch(element, html) {
    const template = document.createElement("template");
    template.innerHTML = html;
    morphChildren(element, template.content);
  }

  function render() {
    const current = route();
    const active = document.activeElement;
    const parts = [sidebar, main, rail, player, mobileNav];
    const scope = parts.find(element => element.contains(active));
    const key = active?.outerHTML.split(">")[0];
    renderSearchBar(current);
    renderNavigation(current);
    renderMain(current);
    renderRail(current);
    patch(player, renderPlayer());
    renderNowPlaying();
    document.body.classList.toggle("rooms-page", current.page === "raeume");
    if (!scope || !key || dialog.open || active === main || active?.isConnected) return;
    const candidates = [...scope.querySelectorAll("a, button, input")];
    const card = active.closest("[data-room-card]")?.dataset.roomCard;
    const nearby = candidates.filter(element => element.closest("[data-room-card]")?.dataset.roomCard === card);
    const same = nearby.find(element => element.outerHTML.split(">")[0] === key);
    const { action, id, volume, groupVolume } = active.dataset;
    const matchesControl = element => {
      if (volume) return element.dataset.volume === volume && element.dataset.groupVolume === groupVolume;
      if (active.id) return element.id === active.id;
      return action && element.dataset.action === action && element.dataset.id === id && element.dataset.groupVolume === groupVolume;
    };
    (same ?? nearby.find(matchesControl) ?? candidates.find(matchesControl))?.focus({ preventScroll: true });
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3300);
  }

  function showDialog(title, body, view = "") {
    if (!dialog.open) dialogOpener = document.activeElement;
    dialog.dataset.view = view;
    dialogContent.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${escape(title)}</h2>${button("close", "Schließen", "close-dialog")}</div>${body}`;
    if (!dialog.open) dialog.showModal();
  }

  function renderServerButton() {
    const { status } = api.state;
    const labels = {
      idle: "Server verbinden", connecting: "Verbinde …", connected: "Server verbunden", error: "Verbindung prüfen",
    };
    const reload = (status === "idle" || status === "error") && api.canReconnect;
    const label = reload ? "Neu laden" : labels[status];
    serverButton.dataset.status = status;
    serverButton.dataset.action = reload ? "reload-page" : "server-connection";
    serverButton.innerHTML = `${icon(reload ? "reload" : status === "connected" ? "check" : "link", 17)}<span>${label}</span>`;
    serverButton.setAttribute("aria-label", reload ? "Seite neu laden und Music Assistant verbinden" : `Music Assistant · ${label}`);
    serverButton.toggleAttribute("aria-haspopup", !reload);
    if (!reload) serverButton.setAttribute("aria-haspopup", "dialog");
  }

  function renderConnectionDialog() {
    const body = document.querySelector("#connection-dialog");
    if (!dialog.open || dialog.dataset.view !== "connection" || !body) return;
    const { status, address, error, server } = api.state;
    const restoreFocus = body.contains(document.activeElement);
    if (status === "connecting") {
      body.innerHTML = `<p class="connection-message" role="status">Verbindung wird aufgebaut …</p>
        <p class="server-address">${escape(address)}</p>
        <button type="button" class="secondary-button" data-action="disconnect-server">Abbrechen</button>`;
    } else if (status === "connected") {
      body.innerHTML = `
        <div class="connection-summary" role="status">
          <span>${icon("check", 18)} Verbunden</span>
          <strong>${escape(server.name)} <small>· ${escape(server.version)}</small></strong>
          <p class="server-address">${escape(address)}</p>
        </div>
        <div class="detail-actions">
          <button type="button" class="primary-button" data-action="connected-rooms">${icon("speaker", 17)} Räume ansehen</button>
          <button type="button" class="secondary-button" data-action="disconnect-server">Verbindung trennen</button>
        </div>
        <label class="group-option system-media-option" for="system-media-controls">
          <strong>System-Mediensteuerung (experimentell)</strong>
          <input type="checkbox" id="system-media-controls" aria-describedby="system-media-help"
            ${systemMediaEnabled ? "checked" : ""} ${systemMedia ? "" : "disabled"}>
        </label>
        <p class="connection-help" id="system-media-help">${systemMedia
          ? "Meldet die Wiedergabe des gewählten Raums an den Browser. Ob der Sperrbildschirm sie anzeigt, hängt vom System ab."
          : "Verfügbar in Browsern mit Unterstützung für die Media Session API."}</p>
        ${iosSystemMedia ? `<div class="system-media-ios" id="system-media-ios" hidden>
          <p class="connection-help">Für den Sperrbildschirm und die Mediensteuerung auf iPhone, iPad und Mac nutzt Klangraum eine fast lautlose Audiospur auf diesem Gerät. Sie startet automatisch mit dem nächsten Tippen in der App, sobald ein Titel angezeigt wird.</p>
          <button type="button" class="secondary-button" data-action="activate-ios-media">Sperrbildschirm aktivieren</button>
          <p class="connection-help" role="status"></p>
        </div>` : ""}`;
      updateSystemMediaAudioControls();
      void prepareSystemMediaAudio();
    } else {
      body.innerHTML = `
        <p class="dialog-description">Klangraum verbindet sich direkt mit deinem Music-Assistant-Server.</p>
        ${error ? `<p class="connection-error" role="alert">${escape(error)}</p>` : ""}
        ${api.canReconnect ? '<button type="button" class="secondary-button" data-action="reconnect-server">Erneut verbinden</button>' : ""}
        <form class="playlist-form connection-form" data-form="connect-server" autocomplete="off">
          <label for="server-address">Serveradresse</label>
          <input id="server-address" name="address" value="${escape(address)}" placeholder="http://192.168.1.50:8095"
            inputmode="url" spellcheck="false" autocapitalize="off" required>
          <label for="server-token">Zugriffstoken</label>
          <input id="server-token" name="token" type="password" spellcheck="false" autocomplete="off" aria-describedby="server-token-help" required>
          <p class="connection-help" id="server-token-help">Erstelle den Token in Music Assistant unter <strong>Einstellungen → Profil → Langlebige Zugriffstoken</strong>. Klangraum speichert ihn in diesem Browser für die nächste Verbindung.</p>
          <p class="connection-help">Bei HTTP wird der Token unverschlüsselt übertragen.</p>
          <button class="primary-button dialog-primary" type="submit">${icon("link", 17)} Verbinden</button>
        </form>`;
    }
    if (restoreFocus) body.querySelector("input, button")?.focus({ preventScroll: true });
  }

  function showConnection() {
    showDialog("Music Assistant", '<div id="connection-dialog"></div>', "connection");
    renderConnectionDialog();
    dialogContent.querySelector("#server-address")?.focus();
  }

  function showGroup({ id }) {
    const player = live.players.find(room => room.player_id === id);
    if (!player || player.available === false) return;
    const target = live.leader(player);
    if (target.available === false) return;
    const members = live.members(target);
    const fixed = target.static_group_members ?? [];
    const candidates = live.players.filter(room => room.player_id !== target.player_id &&
      (members.includes(room.player_id) || (!live.isGroupPlayer(room) && room.available !== false && live.canGroup(target, room))));
    const canAdd = candidates.some(room => !members.includes(room.player_id));
    const canEdit = canAdd || candidates.some(room => !fixed.includes(room.player_id));
    // A player named exactly like its group is that group's leader: list it apart.
    const sameName = name => name.trim().toLocaleLowerCase("de");
    const leader = candidates.find(room => sameName(roomName(room)) === sameName(roomName(target)));
    const players = candidates.filter(room => room !== leader);
    const options = rooms => rooms.length ? `<div class="group-options">${rooms.map(room => `<label class="group-option">
        <span>${icon("speaker", 19)} ${escape(roomName(room))}</span>
        <input type="checkbox" name="room" value="${escape(room.player_id)}" ${members.includes(room.player_id) ? (fixed.includes(room.player_id) ? "checked disabled" : "checked") : ""}>
      </label>`).join("")}</div>` : '<p class="dialog-description">Keine weiteren Player verfügbar.</p>';
    showDialog("Player hinzufügen", `<form data-form="group">
      <input type="hidden" name="target" value="${escape(target.player_id)}">
      <p class="dialog-description">Gemeinsame Wiedergabe mit <strong>${escape(roomName(target))}</strong></p>
      ${candidates.length ? (leader
        ? `<p class="queue-caption">Leader</p>${options([leader])}<p class="queue-caption">Player</p>${options(players)}`
        : options(candidates)) : ""}
      ${canAdd ? "" : '<p class="dialog-description">Keine weiteren kompatiblen Player verfügbar.</p>'}
      ${canEdit ? '<button class="primary-button dialog-primary" type="submit">Speichern</button>' : ""}
      <p class="form-error" role="alert" hidden></p>
    </form>`);
  }

  function showTransfer({ id }) {
    const room = live.players.find(player => player.player_id === id);
    const source = room && live.queue(room);
    if (!source) return;
    const from = live.leader(room);
    const choices = roomLists().groups.filter(choice => choice.available !== false &&
      choice !== from && live.leader(choice) !== from && live.leader(choice).available !== false);
    showDialog("Musik übertragen", `<p class="dialog-description">Titel und Position von <strong>${escape(targetName(from))}</strong> übernehmen auf:</p>
      ${choices.length ? `<div class="np-devices">${choices.map(choice =>
        deviceButton(choice, "transfer-to", `data-source="${escape(source.queue_id)}"`)).join("")}</div>`
        : '<p class="dialog-description">Keine andere Gruppe verfügbar.</p>'}`, "transfer");
  }

  function refreshPlaylistOptions() {
    const form = dialogContent.querySelector("[data-form=add-to-playlist]");
    if (!dialog.open || !form) return;
    const select = form.elements.playlist;
    const old = select.value;
    const listing = library.collection("playlists");
    const items = listing?.items.filter(item => item.is_editable !== false) ?? [];
    select.innerHTML = items.map(item => `<option value="${escape(item.uri)}">${escape(nameOf(item))}</option>`).join("");
    if (items.some(item => item.uri === old)) select.value = old;
    select.disabled = !items.length;
    form.querySelector("[type=submit]").disabled = !items.length;
    const loading = form.querySelector("[data-playlist-status]");
    loading.textContent = listing?.pending ? "Playlists werden geladen …" : listing?.error ??
      (items.length ? "" : "Du hast keine bearbeitbaren Playlists.");
    form.querySelector('[data-action="more-playlists"]').hidden = !listing?.more;
  }

  function showTrackOptions(uri, playlist, position) {
    const item = library.lookup(uri);
    if (!item) return;
    const playable = !!live.active && item.available !== false;
    const addToPlaylist = item.media_type === "track";
    showDialog(nameOf(item), `<p class="dialog-description">${escape(artistOf(item) || mediaLabel[item.media_type] || "")}</p>
      <div class="dialog-options">
        ${playable ? `<button type="button" data-action="enqueue-next" ${identity(uri)}>${icon("list", 18)} Als Nächstes spielen</button>
          <button type="button" data-action="enqueue" ${identity(uri)}>${icon("list", 18)} Zur Warteschlange hinzufügen</button>` : ""}
        ${item.provider !== "library" ? `<button type="button" data-action="add-library" ${identity(uri)}>${icon("plus", 18)} Zur Bibliothek hinzufügen</button>` : ""}
        ${playlist && position != null ? `<button type="button" data-action="remove-from-playlist" ${identity(uri)} data-playlist="${escape(playlist)}" data-position="${escape(position)}">${icon("trash", 18)} Aus Playlist entfernen</button>` : ""}
      </div>
      ${addToPlaylist ? `<form class="playlist-form" data-form="add-to-playlist">
        <input type="hidden" name="track" value="${escape(uri)}">
        <label for="add-playlist">Zu Playlist hinzufügen</label>
        <select id="add-playlist" name="playlist" required></select>
        <p class="connection-help" data-playlist-status></p>
        <button type="button" class="secondary-button" data-action="more-playlists" hidden>Weitere Playlists laden</button>
        <button class="primary-button dialog-primary" type="submit">Hinzufügen</button>
        <p class="form-error" role="alert" hidden></p>
      </form>` : ""}`);
    if (addToPlaylist) {
      refreshPlaylistOptions();
      void library.loadCollection("playlists");
    }
  }

  function ensureView(mode = "ensure") {
    if (!connected()) return;
    const { page, uri } = route();
    library.setCurrentDetail(uri ?? "");
    if (page === "uebersicht") {
      void library.loadHomePlaylists();
      void library.loadHistory(mode);
    } else if (page === "bibliothek") {
      const context = searchContext(page);
      void library.loadCollection(context.type, mode, searchQuery(context));
    } else if (page === "medium") {
      void library.loadDetail(uri, mode);
    } else if (page === "suche") {
      const query = searchQuery(searchContext(page));
      if (mode === "refresh" || library.results().query !== query) void library.search(query);
    }
  }

  function showRooms() {
    if (mobileLayout.matches && route().page !== "raeume") navigateTo("#raeume");
    else render();
  }

  async function enqueue(uri, option) {
    await live.play(uri, option);
    dialog.close();
    showToast(option === "next" ? "Als Nächstes in der Warteschlange" : "Zur Warteschlange hinzugefügt");
  }

  const actions = {
    toggle: ({ id }) => live.transport("play_pause", {}, id),
    previous: ({ id }) => live.transport("previous", {}, id),
    next: ({ id }) => live.transport("next", {}, id),
    crossfade: () => live.transport("crossfade", { crossfade_enabled: !live.queue()?.crossfade_enabled }),
    autoplay: () => live.transport("dont_stop_the_music", { dont_stop_the_music_enabled: !autoplayEnabled(live.queue()) }),
    shuffle: () => live.transport("shuffle", { shuffle_enabled: !live.queue()?.shuffle_enabled }),
    repeat: () => live.transport("repeat", { repeat_mode: ({ off: "all", all: "one", one: "off" })[live.queue()?.repeat_mode] ?? "all" }),
    mute: ({ id, groupVolume }) => live.mute(id, groupVolume === "true"),
    "select-room": ({ id }) => {
      live.selectPlayer(id);
      if (iosSystemMedia && systemMediaEnabled && live.active?.player_id === id) {
        const playback = roomPlayback();
        if (playback.current.state !== "playing" && playback.ready && playback.item) enableSystemMediaAudio();
      }
    },
    "reload-players": () => live.refresh(),
    "show-rooms": showRooms,
    "open-queue": () => openNowPlaying("queue"),
    "search-tab": ({ id }) => { searchTab = id; render(); },
    "library-tab": ({ id }) => { clearTimeout(searchTimer); libraryTab = id; ensureView(); render(); },
    "show-playlists": () => { libraryTab = "playlists"; searchQueries.delete("bibliothek/playlists"); },
    "retry-view": () => ensureView("refresh"),
    "more-library": () => ensureView("more"),
    "more-playlists": () => library.loadCollection("playlists", "more"),
    "server-connection": showConnection,
    "reload-page": () => location.reload(),
    "activate-ios-media": () => enableSystemMediaAudio(true),
    "disconnect-server": () => api.disconnect(),
    "reconnect-server": () => api.reconnect(),
    "connected-rooms": () => { dialog.close(); showRooms(); },
    "open-now-playing": () => openNowPlaying("now"),
    "room-tab": ({ id }) => {
      roomTab = id;
      render();
    },
    "np-tab": ({ id }) => {
      sheetTab = id;
      dialogContent.querySelector("#dialog-title").textContent = id === "queue" ? "Warteschlange" : "Jetzt läuft";
      if (id === "queue") void live.loadQueueItems();
      renderNowPlaying();
      dialog.scrollTop = 0;
    },
    "np-rooms": () => { dialog.close(); showRooms(); },
    "play-collection": async ({ id }) => {
      await live.play(id, "replace");
      if (library.lookup(id)?.media_type === "playlist") library.refreshHomePlaylists();
    },
    "play-track": ({ id }) => live.current().item?.media_item?.uri === id ? live.transport("play_pause") : live.play(id),
    "queue-play": ({ id }) => live.transport("play_index", { index: id }),
    "queue-up": ({ id }) => live.transport("move_item", { queue_item_id: id, pos_shift: -1 }),
    "queue-remove": ({ id }) => live.transport("delete_item", { item_id_or_index: id }),
    "retry-queue": () => live.loadQueueItems("refresh"),
    "more-queue": () => live.loadQueueItems("more"),
    group: showGroup,
    "transfer-queue": showTransfer,
    "transfer-to": async ({ id, source }) => {
      await live.transferQueue(source, id);
      dialog.close();
      live.selectPlayer(id);
      showToast(`Musik auf ${targetName(live.players.find(player => player.player_id === id))} übertragen`);
    },
    "clear-playback": async ({ id }) => {
      await live.clearPlayback(id);
      showToast(`Wiedergabe in ${targetName(live.players.find(player => player.player_id === id))} geleert`);
    },
    "close-dialog": () => dialog.close(),
    "track-options": ({ id, playlist, position }) => showTrackOptions(id, playlist, position),
    enqueue: ({ id }) => enqueue(id, "add"),
    "enqueue-next": ({ id }) => enqueue(id, "next"),
    "add-library": async ({ id }) => { await library.addToLibrary(id); dialog.close(); showToast("Zur Bibliothek hinzugefügt"); },
    "remove-from-playlist": async ({ id, playlist, position }) => {
      await library.editPlaylist(playlist, id, Number(position));
      dialog.close();
      showToast("Playlist-Änderung an Music Assistant gesendet");
    },
    "new-playlist": () => showDialog("Playlist erstellen", `<form class="playlist-form" data-form="new-playlist">
      <label for="playlist-name">Name</label>
      <input id="playlist-name" name="name" required maxlength="80" placeholder="Meine Playlist" autofocus>
      <button class="primary-button dialog-primary" type="submit">Erstellen</button>
      <p class="form-error" role="alert" hidden></p>
    </form>`),
  };

  function showError(error) {
    showToast(error.message || "Music Assistant konnte den Befehl nicht ausführen.");
  }

  document.addEventListener("click", async event => {
    const link = event.target.closest('a[href^="#"]');
    const ordinaryClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    if (link && ordinaryClick) {
      const mobileTab = mobileNav.contains(link);
      if (link.hasAttribute("data-search-back")) {
        event.preventDefault();
        history.back();
        return;
      }
      if (route().page === "suche" && link.hash.startsWith("#medium/")) {
        event.preventDefault();
        history.replaceState({
          ...history.state,
          klangraumSearch: { query: searchQueries.get("suche") ?? "", tab: searchTab },
        }, "");
        navigateTo(link.hash, { klangraumSearchResult: true });
        return;
      }
      if (link.hash === "#suche" && !(mobileTab && isStandalone())) {
        if (route().page === "suche") search.focus({ preventScroll: true });
        else focusSearchOnRoute = true;
      }
      if (mobileTab) {
        event.preventDefault();
        navigateTo(link.hash);
        return;
      }
    }

    const control = event.target.closest("[data-action]");
    if (!control && mobileLayout.matches && connected() && player.contains(event.target) && !event.target.closest("input")) {
      // On phones the whole playback bar opens the larger view.
      actions["open-now-playing"]();
      return;
    }
    if (!control || control.disabled) return;
    try {
      await actions[control.dataset.action]?.(control.dataset);
    } catch (error) {
      showError(error);
    }
  });

  document.addEventListener("pointerdown", event => {
    if (event.target.matches("input[type=range]")) sliderInUse = event.target;
  });
  function releaseSlider() {
    sliderInUse = null;
  }
  document.addEventListener("pointerup", releaseSlider);
  document.addEventListener("pointercancel", releaseSlider);

  // Volume follows the slider while it moves: at most one command at a time
  // per player, sending the latest position every 120 ms and once at release.
  const volumeSends = new Map();

  function sendVolume(target, final = false) {
    const id = target.dataset.volume;
    const group = target.dataset.groupVolume === "true";
    const key = JSON.stringify([id, group]);
    let state = volumeSends.get(key);
    if (!state) volumeSends.set(key, state = { value: null, sent: null, last: 0, busy: false, timer: 0 });
    state.value = Number(target.value);
    clearTimeout(state.timer);
    const run = async () => {
      if (state.busy) {
        state.timer = setTimeout(run, 40);
        return;
      }
      const value = state.value;
      state.value = null;
      if (value === null || value === state.sent) return;
      state.busy = true;
      state.last = performance.now();
      try {
        await live.setVolume(id, value, group);
        state.sent = value;
      } catch (error) {
        state.sent = null;
        showError(error);
        render();
      } finally {
        state.busy = false;
      }
    };
    state.timer = setTimeout(run, final ? 0 : Math.max(0, 120 - (performance.now() - state.last)));
  }

  document.addEventListener("input", event => {
    const { target } = event;
    if (!target.matches("input[type=range]")) return;
    target.style.setProperty("--fill", `${Number(target.value) / Number(target.max) * 100}%`);
    const value = Number(target.value);
    if (target.hasAttribute("data-progress")) {
      const label = target.parentElement.querySelector("[data-elapsed]");
      if (label) label.textContent = time(value);
    }
    const output = target.parentElement.querySelector("output");
    if (output) output.textContent = `${value}%`;
    if (target.dataset.volume) {
      live.previewVolume(target.dataset.volume, value, target.dataset.groupVolume === "true");
      sendVolume(target);
    }
  });

  document.addEventListener("change", async event => {
    const { target } = event;
    if (target.id === "system-media-controls") {
      setSystemMediaEnabled(target.checked);
      // The tick is a tap of the user: start the lock screen card with it right away.
      if (systemMediaEnabled) autoActivateSystemMedia(true);
      try {
        localStorage.setItem(systemMediaKey, String(systemMediaEnabled));
      } catch {
        // The setting can still be used in the active tab.
      }
      return;
    }
    if (target.matches("select[data-setting]")) {
      await saveQueueConfig(target.dataset.queue, { [target.dataset.setting]: target.value });
      return;
    }
    if (!target.matches("input[type=range]")) return;
    if (target.dataset.volume) {
      sendVolume(target, true);
      return;
    }
    if (!target.hasAttribute("data-progress")) return;
    try {
      await live.transport("seek", { position: Number(target.value) });
    } catch (error) {
      showError(error);
      render();
    }
  });

  function updateSearch(value) {
    const current = route();
    const context = searchContext(current.page);
    if (!context) return;
    clearTimeout(searchTimer);
    searchQueries.set(context.key, value);
    if (value.trim()) searchTimer = setTimeout(ensureView, 240);
    else ensureView();
    renderMain(current);
  }

  search.addEventListener("input", () => updateSearch(search.value));

  document.addEventListener("keydown", event => {
    if (dialog.open || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "/" && !event.target.matches("input, textarea, select, [contenteditable]")) {
      event.preventDefault();
      if (searchContext(route().page)) search.focus({ preventScroll: true });
      else {
        focusSearchOnRoute = true;
        navigateTo("#suche");
      }
    }
    if (event.key === "Escape" && event.target === search) {
      event.preventDefault();
      if (search.value) {
        search.value = "";
        updateSearch("");
      } else {
        search.blur();
      }
    }
  });

  document.addEventListener("error", event => {
    if (!event.target.matches?.(".artwork img")) return;
    failedArtwork.add(event.target.getAttribute("src"));
    event.target.remove();
  }, true);

  dialog.addEventListener("close", () => {
    const tokenField = dialogContent.querySelector("#server-token");
    if (tokenField) tokenField.value = "";
    if (dialogOpener?.isConnected) dialogOpener.focus();
  });

  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });

  // On phones the "Jetzt läuft" sheet follows the finger downwards and closes
  // once pulled far or fast enough. From the content this works when it is
  // scrolled to the top; the handle and title row always move the sheet.
  let sheetDrag = null;

  dialog.addEventListener("touchstart", event => {
    sheetDrag = null;
    if (dialog.dataset.view !== "now-playing" || !mobileLayout.matches || event.touches.length !== 1) return;
    if (event.target.closest("input, select")) return;
    const y = event.touches[0].clientY;
    const handle = event.target === dialogContent || !!event.target.closest(".dialog-heading");
    sheetDrag = { startY: y, lastY: y, lastTime: performance.now(), speed: 0, offset: 0, active: false, handle };
  }, { passive: true });

  dialog.addEventListener("touchmove", event => {
    if (!sheetDrag) return;
    const y = event.touches[0].clientY;
    const delta = y - sheetDrag.startY;
    if (!sheetDrag.active) {
      if ((!sheetDrag.handle && dialog.scrollTop > 0) || delta < 0) {
        // Scrolling the content, or the content is not at its top: leave it to the browser.
        sheetDrag = null;
        return;
      }
      // iOS commits to scrolling on the first unhandled move and then ignores
      // preventDefault, so claim every downward move from the start.
      event.preventDefault();
      if (delta < 8) return;
      sheetDrag.active = true;
      dialog.classList.add("is-dragging");
    }
    event.preventDefault();
    const now = performance.now();
    sheetDrag.speed = (y - sheetDrag.lastY) / Math.max(1, now - sheetDrag.lastTime);
    sheetDrag.lastY = y;
    sheetDrag.lastTime = now;
    sheetDrag.offset = Math.max(0, delta - 8);
    dialog.style.transform = `translateY(${sheetDrag.offset}px)`;
  }, { passive: false });

  function endSheetDrag() {
    const drag = sheetDrag;
    sheetDrag = null;
    if (!drag?.active) return;
    dialog.classList.remove("is-dragging");
    if (drag.offset > Math.min(150, dialog.offsetHeight * .25) || (drag.speed > .5 && drag.offset > 30)) {
      dialog.style.transform = "translateY(100%)";
      setTimeout(() => {
        dialog.close();
        dialog.style.transform = "";
      }, 200);
    } else {
      dialog.style.transform = "";
    }
  }

  dialog.addEventListener("touchend", endSheetDrag);
  dialog.addEventListener("touchcancel", endSheetDrag);

  dialog.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const type = form.dataset.form;
    if (type === "connect-server") {
      api.connect(data.get("address"), data.get("token"));
      return;
    }

    const submit = form.querySelector("[type=submit]");
    const feedback = form.querySelector(".form-error");
    if (!submit || submit.disabled) return;
    submit.disabled = true;
    if (feedback) feedback.hidden = true;
    try {
      if (type === "group") {
        const changes = [...form.querySelectorAll('input[name="room"]:enabled')].filter(input => input.checked !== input.defaultChecked);
        const add = changes.filter(input => input.checked).map(input => input.value);
        const remove = changes.filter(input => !input.checked).map(input => input.value);
        await live.setGroup(data.get("target"), add, remove);
        showToast("Raumgruppe aktualisiert");
      } else if (type === "new-playlist") {
        const name = data.get("name").trim();
        if (!name) throw new Error("Gib der Playlist einen Namen.");
        const playlist = await library.createPlaylist(name);
        navigateTo(href(playlist.uri));
        showToast("Playlist erstellt");
      } else if (type === "add-to-playlist") {
        await library.editPlaylist(data.get("playlist"), data.get("track"));
        showToast("Playlist-Änderung an Music Assistant gesendet");
      }
      if (dialog.open && dialog.contains(form)) dialog.close();
    } catch (error) {
      if (feedback && dialog.contains(form)) {
        feedback.textContent = error.message;
        feedback.hidden = false;
      } else {
        showError(error);
      }
    } finally {
      submit.disabled = false;
    }
  });

  function renderRoute() {
    if (renderedHash === location.hash) return;
    renderedHash = location.hash;
    clearTimeout(searchTimer);
    const mobile = mobileLayout.matches;
    if (mobile && document.activeElement === search) search.blur();
    workspace.scrollTop = 0;
    if (!mobile) window.scrollTo(0, 0);
    restoreSearchView();
    ensureView();
    render();
    if (focusSearchOnRoute && route().page === "suche") search.focus({ preventScroll: true });
    focusSearchOnRoute = false;
    scheduleAppViewport();
  }

  window.addEventListener("hashchange", renderRoute);
  window.addEventListener("popstate", renderRoute);
  window.addEventListener("resize", scheduleAppViewport);
  window.addEventListener("pageshow", scheduleAppViewport);
  window.addEventListener("pagehide", () => {
    releaseSystemMediaAudio();
    clearSystemMedia();
  });
  // Apple devices only start the quiet track on a tap. With the setting on, any tap in the
  // app starts it as soon as a title is shown, so nobody has to press a separate button.
  function autoActivateSystemMedia(force = false) {
    if (!iosSystemMedia || !systemMediaEnabled || systemMediaAudioAttempt) return;
    if (!force && systemMediaAudio && !systemMediaAudio.paused) return;
    if (!force && systemMediaAudioActivated) return;
    if (!systemMediaAudioSource) {
      void prepareSystemMediaAudio().then(() => systemMediaAudioSource && autoActivateSystemMedia(force));
      return;
    }
    if (!mediaActions(roomPlayback()).length) return;
    enableSystemMediaAudio(force);
  }
  // Once a title is shown after opening, try to start without a tap. Browsers that allow
  // autoplay for this site (Safari on the Mac can be set to) start right away; the others
  // refuse quietly and the next tap starts it.
  let systemMediaOpenAttempted = false;
  function tryStartSystemMediaOnOpen() {
    if (systemMediaOpenAttempted || !iosSystemMedia || !systemMediaEnabled || !connected()) return;
    if (!systemMediaAudioSource || !mediaActions(roomPlayback()).length) return;
    systemMediaOpenAttempted = true;
    systemMediaAudioQuiet = true;
    autoActivateSystemMedia();
    if (!systemMediaAudioAttempt) systemMediaAudioQuiet = false;
  }
  document.addEventListener("visibilitychange", () => {
    // Coming back to the app counts as opening it again.
    if (document.visibilityState !== "visible") return;
    systemMediaOpenAttempted = false;
    tryStartSystemMediaOnOpen();
  });

  document.addEventListener("click", event => {
    if (event.target.closest('[data-action="activate-ios-media"], #system-media-controls')) return;
    autoActivateSystemMedia();
  }, true);
  void prepareSystemMediaAudio();

  window.addEventListener("storage", event => {
    if (event.key === systemMediaKey || event.key === null) setSystemMediaEnabled(readSystemMediaPreference());
  });
  viewport?.addEventListener("resize", scheduleAppViewport);
  viewport?.addEventListener("scroll", scheduleAppViewport);
  document.addEventListener("focusin", scheduleAppViewport);
  document.addEventListener("focusout", scheduleAppViewport);

  library.subscribe(change => {
    if (change === "search") {
      if (route().page === "suche") render();
    } else {
      refreshPlaylistOptions();
      render();
    }
  });
  live.subscribe(change => {
    if (change === "clock") renderClock();
    else if (change === "queue") {
      if (sheetOpen() && sheetTab === "queue") renderNowPlaying();
    } else {
      if (sheetOpen() && sheetTab === "queue" && connected()) void live.loadQueueItems();
      render();
    }
    if (change !== "queue") syncSystemMedia();
    tryStartSystemMediaOnOpen();
  });
  api.subscribe(() => {
    renderServerButton();
    renderConnectionDialog();
    if (connected()) {
      void library.loadCollection("playlists");
      ensureView();
    }
    render();
  });
  setInterval(renderClock, 500);
  restoreSearchView();
  renderServerButton();
  updateAppViewport();
  render();
  void prepareSystemMediaAudio();
  // In the Home Assistant add-on Music Assistant is reached through the add-on's own proxy.
  fetch("addon.json", { cache: "no-store" })
    .then(response => response.ok ? response.json() : null)
    .then(config => { if (typeof config?.proxy === "string") api.useProxy(new URL(config.proxy, location.href).href); })
    .catch(() => {})
    .finally(() => api.reconnect());
})();
