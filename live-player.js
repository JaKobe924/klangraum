"use strict";

const livePlayer = (() => {
  const api = musicAssistant;
  const listeners = new Set();
  const players = new Map();
  const queues = new Map();
  const queueLists = new Map();
  const changes = new Map();
  const restoreVolumes = new Map();
  const pendingMutes = new Map();
  const pageSize = 60;
  let activeId = "";
  let generation = 0;
  let revision = 0;
  let playerError = "";
  let loading = false;

  function notify(change = "state") {
    for (const listener of listeners) listener(change);
  }

  function muteKey(id) {
    return "klangraum.ma.mute." + JSON.stringify([api.state.server?.id, id]);
  }

  function restoreVolume(key) {
    if (restoreVolumes.has(key)) return restoreVolumes.get(key);
    try {
      const saved = sessionStorage.getItem(key);
      if (saved === null) return null;
      const value = Number(saved);
      return Number.isInteger(value) && value >= 0 && value <= 100 ? value : null;
    } catch {
      return null;
    }
  }

  function rememberVolume(key, level) {
    if (level === null) restoreVolumes.delete(key);
    else restoreVolumes.set(key, level);
    try {
      if (level === null) sessionStorage.removeItem(key);
      else sessionStorage.setItem(key, String(level));
    } catch {
      // Stummschalten funktioniert auch im laufenden Tab ohne Browser-Speicher.
    }
  }

  function updatePlayer(room) {
    const id = room.player_id;
    const key = muteKey(id);
    if (room.volume_level > 0 && room.volume_level !== players.get(id)?.volume_level &&
      !pendingMutes.has(key) && restoreVolume(key) !== null) {
      rememberVolume(key, null);
    }
    if (room.enabled === false) players.delete(id);
    else players.set(id, room);
  }

  function choosePlayer() {
    const active = players.get(activeId);
    if (active && !active.hide_in_ui && active.available !== false) return;
    let preferred;
    try {
      preferred = sessionStorage.getItem("klangraum.ma.player." + api.state.server?.id);
    } catch {
      // Player selection still works without browser storage.
    }
    const online = [...players.values()].filter(player => !player.hide_in_ui && player.available !== false);
    // Klangraum plays on sync groups; fall back to single players only without any.
    const syncGroups = online.filter(player => ["sync_group", "universal_group"].includes(player.provider?.split("--", 1)[0]) ||
      player.player_id.startsWith("syncgroup_") || player.player_id.startsWith("ugp_"));
    const available = syncGroups.length ? syncGroups : online;
    activeId = (available.find(player => player.player_id === preferred) ??
      available.find(player => player.active_source && queues.get(player.active_source)?.state === "playing") ??
      available.find(player => (player.playback_state ?? player.state) === "playing") ??
      available[0])?.player_id ?? "";
  }

  function isGroupPlayer(room) {
    const provider = room.provider?.split("--", 1)[0];
    return room.type === "group" || provider === "sync_group" || provider === "universal_group" ||
      room.player_id.startsWith("syncgroup_") || room.player_id.startsWith("ugp_");
  }

  function leader(room = players.get(activeId)) {
    const start = room;
    const seen = new Set();
    while (room) {
      seen.add(room.player_id);
      const owner = [room.synced_to, room.active_group].find(id => id !== room.player_id && players.has(id));
      // Some hardware reports its members only on the leader. A saved group
      // can also list preset members while they are playing independently.
      const parent = players.get(owner) ?? [...players.values()].find(candidate => candidate !== room &&
        candidate.group_members?.includes(room.player_id) &&
        (!isGroupPlayer(candidate) || room.active_source === candidate.player_id));
      if (!parent) break;
      if (seen.has(parent.player_id)) return start;
      room = parent;
    }
    return room;
  }

  function queue(room = players.get(activeId)) {
    const target = leader(room);
    return queues.get(target?.active_source) ?? queues.get(target?.player_id);
  }

  function queueId() {
    return queue()?.queue_id ?? leader()?.player_id;
  }

  function current(room = players.get(activeId)) {
    const target = leader(room);
    const currentQueue = queue(room);
    const external = currentQueue?.active !== true && target?.current_media &&
      target.active_source !== currentQueue?.queue_id && !target.current_media.queue_item_id;
    const item = external ? target.current_media : currentQueue?.current_item ?? target?.current_media;
    const state = external || !currentQueue?.current_item ? target?.playback_state ?? target?.state : currentQueue.state;
    const duration = item?.duration ?? item?.media_item?.duration ?? 0;
    const clock = external || !currentQueue?.current_item ? target : currentQueue;
    const offset = clock?.elapsed_time ?? 0;
    const timestamp = clock?.elapsed_time_last_updated;
    const delta = state === "playing" && timestamp ? Math.max(0, Date.now() / 1000 - timestamp) * (currentQueue?.playback_speed ?? 1) : 0;
    const elapsed = Math.max(0, duration ? Math.min(duration, offset + delta) : offset + delta);
    return { item, external: !!external, state, elapsed, duration };
  }

  async function refresh() {
    const session = generation;
    const started = revision;
    loading = true;
    notify();
    const [remotePlayers, remoteQueues] = await Promise.allSettled([
      api.command("players/all"),
      api.command("player_queues/all"),
    ]);
    if (session !== generation) return;
    for (const [result, store, field] of [[remotePlayers, players, "player_id"], [remoteQueues, queues, "queue_id"]]) {
      if (result.status !== "fulfilled" || !Array.isArray(result.value)) continue;
      const returned = new Set();
      for (const item of result.value) {
        const id = item?.[field];
        if (!id) continue;
        returned.add(id);
        if ((changes.get(field + id) ?? 0) <= started) {
          if (field === "player_id") updatePlayer(item);
          else store.set(id, item);
        }
      }
      for (const id of store.keys()) {
        if (!returned.has(id) && (changes.get(field + id) ?? 0) <= started) store.delete(id);
      }
    }
    playerError = remotePlayers.status === "rejected" ? remotePlayers.reason.message : "";
    choosePlayer();
    loading = false;
    notify();
  }

  function selectPlayer(id) {
    const room = players.get(id);
    if (!room || room.hide_in_ui || room.available === false) return;
    activeId = id;
    try {
      sessionStorage.setItem("klangraum.ma.player." + api.state.server.id, id);
    } catch {
      // Player selection still works without browser storage.
    }
    notify();
  }

  function members(room = leader()) {
    if (!room) return [];
    return [...new Set([...(room.group_members ?? []),
      ...[...players.values()].filter(player => player.synced_to === room.player_id || player.active_group === room.player_id)
        .map(player => player.player_id)])].filter(id => id !== room.player_id);
  }

  function canGroup(room, candidate) {
    const allowed = room.can_group_with ?? [];
    return allowed.includes(candidate.player_id) || allowed.includes(candidate.provider);
  }

  async function setGroup(id, additions, removals) {
    const target = players.get(id);
    if (!target || target.available === false || leader(target) !== target) {
      throw new Error("Das Wiedergabeziel hat sich geändert. Öffne die Gruppierung erneut.");
    }
    const session = api.state;
    const before = members(target);
    const add = additions.filter(id => !before.includes(id));
    const remove = removals.filter(id => before.includes(id) && !(target.static_group_members ?? []).includes(id));
    if (add.some(id => !players.has(id) || players.get(id).available === false || !canGroup(target, players.get(id)))) {
      throw new Error("Ein ausgewählter Player ist nicht mehr verfügbar oder kompatibel.");
    }
    if (!add.length && !remove.length) return;
    try {
      await api.command("players/cmd/set_members", {
        target_player: target.player_id, player_ids_to_add: add, player_ids_to_remove: remove,
      });
    } catch (error) {
      // Older Music Assistant servers provide the separate grouping commands.
      if (error.code !== 8 && !/invalid command|unknown command/i.test(error.message)) throw error;
      try {
        for (const id of remove) {
          if (api.state !== session) return;
          await api.command("players/cmd/ungroup", { player_id: id });
        }
        if (add.length && api.state === session) {
          await api.command("players/cmd/group_many", { target_player: target.player_id, child_player_ids: add });
        }
      } finally {
        if (api.state.status === "connected") await refresh();
      }
    }
  }

  async function loadQueueItems(mode = "ensure") {
    const id = queueId();
    if (!id) return;
    const existing = queueLists.get(id);
    if (mode === "more" && existing?.pending) return;
    if (mode === "ensure" && existing) return;
    if (mode === "refresh" && !existing) return;
    const offset = mode === "more" ? existing.offset + existing.items.length : Math.max(0, (queue()?.current_index ?? -1) + 1);
    const source = mode === "more" ? existing : { offset, items: [], more: false };
    const pending = { ...source, pending: true, error: "" };
    queueLists.set(id, pending);
    notify("queue");
    try {
      const result = await api.command("player_queues/items", { queue_id: id, limit: pageSize, offset });
      if (queueLists.get(id) !== pending) return;
      const items = Array.isArray(result) ? result : [];
      queueLists.set(id, {
        offset: source.offset, items: [...source.items, ...items], pending: false, error: "",
        more: items.length === pageSize && (queue()?.queue_id !== id || offset + items.length < queue().items),
      });
    } catch (error) {
      if (queueLists.get(id) !== pending) return;
      queueLists.set(id, { ...source, pending: false, error: error.message });
    }
    notify("queue");
  }

  function play(media, option = "play") {
    const id = queueId();
    if (!id) throw new Error("Wähle zuerst einen verfügbaren Raum.");
    return api.command("player_queues/play_media", { queue_id: id, media, option }, 45000);
  }

  function transport(action, args = {}, playerId = activeId) {
    const player = players.get(playerId);
    if (!player || player.available === false) throw new Error("Wähle zuerst einen verfügbaren Raum.");
    const room = leader(player);
    if (room.available === false) throw new Error("Das Wiedergabeziel ist offline.");
    const activeQueue = queue(player);
    if (current(player).external && ["play", "pause", "play_pause", "next", "previous", "seek", "stop"].includes(action)) {
      return api.command("players/cmd/" + action, { player_id: room.player_id, ...args });
    }
    return api.command("player_queues/" + action, { queue_id: activeQueue?.queue_id ?? room.player_id, ...args });
  }

  // Music Assistant moves the items and position of one queue to another target.
  // Without auto_play the target plays on if the source was playing.
  function transferQueue(sourceQueueId, targetId) {
    return api.command("player_queues/transfer", { source_queue_id: sourceQueueId, target_queue_id: targetId }, 45000);
  }

  // Stops playback (also an external source like Spotify Connect) and empties the queue.
  async function clearPlayback(id) {
    const player = players.get(id);
    if (!player) throw new Error("Player nicht gefunden.");
    const room = leader(player);
    if (current(player).external || room.playback_state === "playing") {
      await api.command("players/cmd/stop", { player_id: room.player_id }).catch(() => {});
    }
    const activeQueue = queue(player);
    return api.command("player_queues/clear", { queue_id: activeQueue?.queue_id ?? room.player_id });
  }

  function syncedDevices(room) {
    return [...players.values()].filter(player => !isGroupPlayer(player) && !player.private && leader(player) === room);
  }

  function memberDevices(room) {
    const devices = syncedDevices(room).filter(player => player !== room);
    if (!isGroupPlayer(room)) return devices;
    const ids = new Set([...members(room), ...(room.static_group_members ?? []), ...devices.map(player => player.player_id)]);
    return [...ids].map(id => players.get(id)).filter(player => player && player !== room &&
      !player.private && !isGroupPlayer(player));
  }

  function groupDevices(room) {
    return syncedDevices(room).filter(player => player.available !== false);
  }

  // While a volume slider moves, and shortly after, the app shows the level it asked for:
  // server updates that are still on their way would otherwise make the sliders jump.
  const VOLUME_HOLD = 1500;
  const volumeOverrides = new Map();
  const groupSnapshots = new Map();
  let volumeHoldTimer = 0;
  let previewFrame = 0;

  function heldVolume(id, group) {
    const held = volumeOverrides.get(id + "|" + group);
    if (!held) return null;
    if (held.until > performance.now()) return held.value;
    volumeOverrides.delete(id + "|" + group);
    return null;
  }

  function holdVolume(id, group, value) {
    volumeOverrides.set(id + "|" + group, { value, until: performance.now() + VOLUME_HOLD });
  }

  // Shows a volume change at once. For a group the members follow the way Music Assistant
  // moves them: from the levels when the change began toward 100 (up) or 0 (down), so their
  // balance stays the same.
  function previewVolume(id, value, group = false) {
    const room = players.get(id);
    if (!room) return;
    const level = Math.min(100, Math.max(0, Math.round(value)));
    holdVolume(id, group, level);
    if (group) {
      const synced = groupDevices(room);
      const devices = (synced.length ? synced : memberDevices(room)).filter(device =>
        device.available !== false && Number.isFinite(volume(device)));
      let snapshot = groupSnapshots.get(id);
      if (!snapshot || snapshot.until < performance.now()) {
        snapshot = { levels: new Map(devices.map(device => [device.player_id, volume(device)])) };
        groupSnapshots.set(id, snapshot);
      }
      snapshot.until = performance.now() + VOLUME_HOLD;
      const base = Math.max(0, ...snapshot.levels.values());
      for (const device of devices) {
        const start = snapshot.levels.get(device.player_id) ?? volume(device);
        const next = level >= base
          ? (base >= 100 ? start : Math.round(start + (100 - start) * (level - base) / (100 - base)))
          : (base === 0 ? 0 : Math.round(start * level / base));
        holdVolume(device.player_id, false, Math.min(100, Math.max(0, next)));
      }
    } else {
      // a single player changed by hand: the group levels are worked out afresh next time
      for (const [groupId] of groupSnapshots) {
        if (members(players.get(groupId) ?? {}).includes(id)) groupSnapshots.delete(groupId);
      }
    }
    clearTimeout(volumeHoldTimer);
    volumeHoldTimer = setTimeout(() => notify(), VOLUME_HOLD + 50);
    // at most one redraw per frame while the slider moves
    if (!previewFrame) previewFrame = requestAnimationFrame(() => {
      previewFrame = 0;
      notify();
    });
  }

  function volume(room, group = false) {
    if (!room) return null;
    const held = heldVolume(room.player_id, group);
    if (held !== null) return held;
    let value = group ? room.group_volume : room.volume_level;
    if (group && !Number.isFinite(value)) {
      const levels = groupDevices(room).map(player => player.volume_level).filter(Number.isFinite);
      value = levels.length ? Math.round(levels.reduce((sum, level) => sum + level, 0) / levels.length) : room.volume_level;
    }
    return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : null;
  }

  async function setVolume(id, value, group = false) {
    const session = generation;
    const key = muteKey(id);
    const pending = pendingMutes.get(key);
    if (!group && pending) await pending.catch(() => {});
    const room = players.get(id);
    if (session !== generation || !room || room.available === false) return;
    const volume_level = Math.min(100, Math.max(0, Math.round(value)));
    await api.command(group ? "players/cmd/group_volume" : "players/cmd/volume_set", { player_id: id, volume_level });
    if (!group && session === generation && restoreVolume(key) !== null) {
      rememberVolume(key, null);
      notify();
    }
  }

  function canMute(room, group = false) {
    if (!room || room.available === false) return false;
    if (!group) return room.volume_muted != null || volume(room) !== null;
    return (api.state.server?.schema >= 101 && room.group_volume_muted != null) ||
      groupDevices(room).some(device => canMute(device));
  }

  function muted(room, group = false) {
    if (!room) return false;
    if (!group) return room.volume_muted ?? (restoreVolume(muteKey(room.player_id)) !== null);
    const devices = groupDevices(room).filter(device => canMute(device));
    const nativeState = api.state.server?.schema >= 101 ? room.group_volume_muted : null;
    if (!devices.length) return nativeState ?? false;
    return (nativeState ?? true) && devices.every(device => muted(device));
  }

  async function muteDevice(room, silent) {
    const id = room.player_id;
    if (room.volume_muted != null) return api.command("players/cmd/volume_mute", { player_id: id, muted: silent });
    const key = muteKey(id);
    if (pendingMutes.has(key)) return pendingMutes.get(key);
    const previous = restoreVolume(key);
    if (silent === (previous !== null)) return;
    const level = volume(room);
    if (level === null) return;

    const session = generation;
    const command = api.command("players/cmd/volume_set", { player_id: id, volume_level: silent ? 0 : previous });
    pendingMutes.set(key, command);
    try {
      await command;
      if (session === generation) {
        rememberVolume(key, silent ? Math.round(level) : null);
        notify();
      }
    } finally {
      pendingMutes.delete(key);
    }
  }

  function mute(id, group = false) {
    const room = players.get(id);
    if (!canMute(room, group)) return;
    const silent = !muted(room, group);
    if (!group) return muteDevice(room, silent);
    const devices = groupDevices(room).filter(device => canMute(device));
    if (api.state.server?.schema < 101) return Promise.all(devices.map(device => muteDevice(device, silent)));
    const commands = devices.filter(device => device.volume_muted == null).map(device => muteDevice(device, silent));
    if (room.group_volume_muted != null || devices.some(device => device.volume_muted != null)) {
      commands.push(api.command("players/cmd/group_volume_mute", { player_id: id, muted: silent }));
    }
    return Promise.all(commands);
  }

  api.subscribe(({ status }) => {
    generation += 1;
    players.clear();
    queues.clear();
    queueLists.clear();
    changes.clear();
    activeId = "";
    playerError = "";
    loading = status === "connected";
    if (loading) void refresh();
    else notify();
  });

  api.onEvent(({ event, object_id: id, data }) => {
    if (!id) return;
    if (event === "player_added" || event === "player_updated" || event === "player_removed") {
      changes.set("player_id" + id, ++revision);
      if (event === "player_removed") {
        players.delete(id);
        queues.delete(id);
        queueLists.delete(id);
        changes.set("queue_id" + id, revision);
      } else if (data?.player_id) updatePlayer(data);
      choosePlayer();
      notify();
    } else if (event === "queue_added" || event === "queue_updated") {
      if (!data?.queue_id) return;
      changes.set("queue_id" + id, ++revision);
      const before = queues.get(id);
      queues.set(id, data);
      if (before?.current_index !== data.current_index || before?.items !== data.items) {
        if (id === queueId()) void loadQueueItems("refresh");
        else queueLists.delete(id);
      }
      notify();
    } else if (event === "queue_items_updated") {
      if (id === queueId()) void loadQueueItems("refresh");
      else queueLists.delete(id);
    } else if (event === "queue_time_updated" && Number.isFinite(data) && queues.has(id)) {
      const item = queues.get(id);
      item.elapsed_time = data;
      item.elapsed_time_last_updated = Date.now() / 1000;
      if (id === queueId()) notify("clock");
    }
  });

  return {
    get players() { return [...players.values()].filter(player => !player.hide_in_ui); },
    get active() { return players.get(activeId); },
    get queueItems() { return queueLists.get(queueId()); },
    get loading() { return loading; },
    get error() { return playerError; },
    subscribe: listener => listeners.add(listener),
    queue, leader, isGroupPlayer, current, selectPlayer, refresh, loadQueueItems, queueId,
    play, transport, transferQueue, clearPlayback, canGroup, members, memberDevices, setGroup, volume, setVolume, previewVolume, canMute, muted, mute,
  };
})();
