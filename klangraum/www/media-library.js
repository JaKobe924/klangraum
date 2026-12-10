"use strict";

const mediaLibrary = (() => {
  const api = musicAssistant;
  const listeners = new Set();
  const resources = new Map();
  const items = new Map();
  const pageSize = 60;
  const homePlaylistsKey = "home-playlists";
  const imageProxySizes = [80, 160, 256, 512, 1024];
  const types = { albums: "album", artists: "artist", tracks: "track", playlists: "playlist", radios: "radio" };
  let searchSequence = 0;
  let results = {};
  let detailUri = "";
  let refreshTimer;
  let homePlaylistsTimer;

  function notify(change = "state") {
    for (const listener of listeners) listener(change);
  }

  function cache(item) {
    if (!item || typeof item.uri !== "string") return item;
    items.set(item.uri, { ...items.get(item.uri), ...item });
    return item;
  }

  function cacheList(list) {
    return (Array.isArray(list) ? list : []).filter(item => typeof item?.uri === "string").map(cache);
  }

  function lookup(uri) {
    return items.get(uri);
  }

  function collectionKey(type, filtered = false) {
    return "library:" + type + (filtered ? ":filtered" : "");
  }

  function collection(type, query = "") {
    const result = resources.get(collectionKey(type, !!query));
    return result?.query === query ? result : undefined;
  }

  async function loadCollection(type, mode = "ensure", query = "") {
    if (!types[type]) return;
    const key = collectionKey(type, !!query);
    const previous = collection(type, query);
    if ((mode === "ensure" && previous) || (mode === "more" && (!previous?.more || previous.pending))) return;
    const start = mode === "more" ? previous.items : [];
    const pending = { query, items: start, pending: true, more: !!previous?.more };
    resources.set(key, pending);
    notify();
    try {
      const result = await api.command("music/" + type + "/library_items", {
        limit: pageSize,
        offset: start.length,
        ...(query ? { search: query } : {}),
      });
      if (resources.get(key) !== pending) return;
      const page = cacheList(result);
      resources.set(key, { query, items: [...start, ...page], more: page.length === pageSize });
    } catch (error) {
      if (resources.get(key) !== pending) return;
      resources.set(key, { query, items: start, error: error.message, more: !!previous?.more });
    }
    notify();
  }

  function refreshCollection(type) {
    if (collection(type)) void loadCollection(type, "refresh");
    const filtered = resources.get(collectionKey(type, true));
    if (filtered) void loadCollection(type, "refresh", filtered.query);
  }

  async function loadItems(key, command, args, mode) {
    const previous = resources.get(key);
    if (mode === "ensure" && previous) return;
    const pending = { items: previous?.items ?? [], pending: true };
    resources.set(key, pending);
    notify();
    try {
      const result = await api.command(command, args);
      if (resources.get(key) !== pending) return;
      resources.set(key, { items: cacheList(result) });
    } catch (error) {
      if (resources.get(key) !== pending) return;
      resources.set(key, { items: pending.items, error: error.message });
    }
    notify();
  }

  function loadHistory(mode = "ensure") {
    return loadItems("history", "music/recently_played_items", { limit: 12, media_types: ["track", "radio"] }, mode);
  }

  function loadHomePlaylists() {
    const sort = api.state.server?.schema >= 86
      ? { sort_field: "last_played", sort_direction: "desc" }
      : { order_by: "last_played_desc" };
    return loadItems(homePlaylistsKey, "music/playlists/library_items", { limit: 4, offset: 0, ...sort }, "refresh");
  }

  function refreshHomePlaylists() {
    if (!resources.has(homePlaylistsKey)) return;
    // The playlog event can arrive before Music Assistant commits the library timestamp.
    clearTimeout(homePlaylistsTimer);
    homePlaylistsTimer = setTimeout(loadHomePlaylists, 450);
  }

  async function search(query) {
    const id = ++searchSequence;
    results = { query, pending: !!query };
    notify("search");
    if (!query) return;
    try {
      const result = await api.command("music/search", {
        search_query: query, limit: 32, media_types: Object.values(types),
      }, 30000);
      if (id !== searchSequence) return;
      results = { query, groups: Object.fromEntries(Object.keys(types).map(type => [type, cacheList(result?.[type])])) };
    } catch (error) {
      if (id !== searchSequence) return;
      results = { query, error: error.message };
    }
    notify("search");
  }

  const detailCommands = {
    album: "music/albums/album_tracks",
    playlist: "music/playlists/playlist_tracks",
    artist: "music/artists/artist_albums",
  };

  function resourceDetail(uri) {
    return resources.get("detail:" + uri);
  }

  async function loadDetail(uri, mode = "ensure") {
    detailUri = uri;
    const key = "detail:" + uri;
    const previous = resources.get(key);
    if (mode === "ensure" && previous) return;
    const pending = { item: lookup(uri), items: previous?.items ?? [], pending: true };
    resources.set(key, pending);
    notify();
    try {
      const raw = await api.command("music/item_by_uri", { uri });
      if (resources.get(key) !== pending) return;
      const item = cache(raw);
      if (!item?.item_id || !item.provider) throw new Error("Music Assistant hat diesen Eintrag nicht gefunden.");
      const command = detailCommands[item.media_type];
      const result = command ? await api.command(command, {
        item_id: item.item_id, provider_instance_id_or_domain: item.provider,
      }, 30000) : [];
      if (resources.get(key) !== pending) return;
      resources.set(key, { item, items: cacheList(result) });
    } catch (error) {
      if (resources.get(key) !== pending) return;
      resources.set(key, { item: lookup(uri), items: [], error: error.message });
    }
    notify();
  }

  function artwork(item, size) {
    const image = item?.image ?? item?.metadata?.images?.find(image => image.type === "thumb") ??
      item?.metadata?.images?.[0] ?? item?.album?.image;
    const root = api.state.address;
    // Music Assistant rejects sizes outside its supported thumbnail sizes.
    const proxySize = imageProxySizes.find(candidate => candidate >= size) ?? imageProxySizes.at(-1);
    if (image?.proxy_id && api.state.server?.schema >= 31) {
      return root + "/imageproxy/" + encodeURIComponent(image.proxy_id) + "?size=" + proxySize;
    }
    if (image?.path && image.provider) {
      const path = encodeURIComponent(encodeURIComponent(image.path));
      return root + "/imageproxy?path=" + path + "&provider=" + encodeURIComponent(image.provider) + "&size=" + proxySize;
    }
    const url = item?.image_url ?? image?.path;
    if (typeof url === "string" && /^https?:\/\//i.test(url)) return url;
    return "";
  }

  function getLibraryItem(item) {
    if (item.provider === "library") return Promise.resolve(item);
    return api.command("music/get_library_item", {
      media_type: item.media_type, item_id: item.item_id, provider_instance_id_or_domain: item.provider,
    });
  }

  async function addToLibrary(uri) {
    const item = cache(await api.command("music/library/add_item", { item: uri }, 30000));
    const type = Object.keys(types).find(key => types[key] === item?.media_type);
    refreshCollection(type);
    if (type === "playlists") refreshHomePlaylists();
  }

  async function createPlaylist(name) {
    const item = cache(await api.command("music/playlists/create_playlist", { name }, 30000));
    if (!item?.uri) throw new Error("Music Assistant hat keine Playlist zurückgegeben.");
    refreshCollection("playlists");
    refreshHomePlaylists();
    return item;
  }

  async function editPlaylist(playlistUri, trackUri, position = null) {
    const session = api.state;
    let playlist = lookup(playlistUri);
    if (!playlist) playlist = cache(await api.command("music/item_by_uri", { uri: playlistUri }));
    if (api.state !== session) return;
    const library = await getLibraryItem(playlist);
    if (api.state !== session) return;
    if (!library?.item_id) throw new Error("Füge die Playlist zuerst deiner Bibliothek hinzu.");
    let result;
    if (position === null) {
      result = await api.command("music/playlists/add_playlist_tracks", {
        db_playlist_id: library.item_id, uris: [trackUri],
      }, 30000);
    } else {
      const guard = api.state.server.schema >= 104 ? { uris: [trackUri] } : {};
      result = await api.command("music/playlists/remove_playlist_tracks", {
        db_playlist_id: library.item_id, positions_to_remove: [position], ...guard,
      }, 30000);
    }
    invalidatePlaylist(playlistUri);
    return result;
  }

  function invalidatePlaylist(uri) {
    if (uri === detailUri && resourceDetail(uri)) scheduleDetailRefresh();
    else resources.delete("detail:" + uri);
  }

  function scheduleDetailRefresh() {
    clearTimeout(refreshTimer);
    const uri = detailUri;
    if (uri && resourceDetail(uri)?.item?.media_type === "playlist") {
      refreshTimer = setTimeout(() => {
        if (uri === detailUri && api.state.status === "connected") void loadDetail(uri, "refresh");
      }, 700);
    }
  }

  api.subscribe(() => {
    searchSequence += 1;
    resources.clear();
    items.clear();
    results = {};
    detailUri = "";
    clearTimeout(refreshTimer);
    clearTimeout(homePlaylistsTimer);
    notify();
  });

  api.onEvent(({ event, object_id: uri, data }) => {
    const isPlaylist = data?.media_type === "playlist" || (typeof uri === "string" && uri.includes("://playlist/"));
    if (isPlaylist && ["media_item_added", "media_item_updated", "media_item_deleted", "media_item_played", "playlog_updated"].includes(event)) {
      refreshHomePlaylists();
    }
    if (event === "media_item_updated" && data?.uri) {
      cache(data);
      if (data.media_type === "playlist") invalidatePlaylist(data.uri);
      notify();
    } else if (event === "tasks_updated") {
      scheduleDetailRefresh();
    } else if (event === "media_item_played" && resources.has("history")) {
      void loadHistory("refresh");
    }
  });

  return {
    subscribe: listener => listeners.add(listener),
    collection,
    homePlaylists: () => resources.get(homePlaylistsKey),
    history: () => resources.get("history"),
    results: () => results,
    detail: resourceDetail,
    setCurrentDetail: uri => { detailUri = uri; },
    lookup, cache, artwork, loadCollection, loadHistory, loadHomePlaylists, refreshHomePlaylists, search, loadDetail,
    addToLibrary, createPlaylist, editPlaylist,
  };
})();
