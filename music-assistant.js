"use strict";

const musicAssistant = (() => {
  const addressKey = "klangraum.ma.address";
  const sessionKey = "klangraum.ma.session";
  const connectionKey = "klangraum.ma.connection";
  const listeners = new Set();
  const events = new Set();
  const requests = new Map();

  function readStorage(key, session = false) {
    try {
      return (session ? sessionStorage : localStorage).getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value, session = false) {
    try {
      const storage = session ? sessionStorage : localStorage;
      if (value === null) storage.removeItem(key);
      else storage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function readCredentials(key, session = false) {
    try {
      const saved = JSON.parse(readStorage(key, session));
      if (typeof saved?.address === "string" && typeof saved.token === "string" && saved.token) return saved;
    } catch {
      // Ignore malformed session data.
    }
    return null;
  }

  let credentials = readCredentials(connectionKey) ?? readCredentials(sessionKey, true);
  let active;
  let timeout;
  let retryTimer;
  let retryDelay = 0;
  let probing = false;
  let requestId = 0;
  let state = {
    status: "idle",
    address: credentials?.address ?? readStorage(addressKey) ?? "",
    error: "",
    server: null,
  };

  function update(patch) {
    state = { ...state, ...patch };
    for (const listener of listeners) listener(state);
  }

  function serverAddress(input) {
    const value = input.trim();
    const explicitScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(value);
    const url = new URL(explicitScheme ? value : `http://${value}`);
    if (!["http:", "https:", "ws:", "wss:"].includes(url.protocol) || !url.hostname ||
        url.username || url.password || /[?#]/.test(value)) {
      throw new Error("Ungültige Serveradresse");
    }
    if (!explicitScheme && !url.port && !/:\d+$/.test(value.split("/")[0])) url.port = "8095";
    url.protocol = ["https:", "wss:"].includes(url.protocol) ? "https:" : "http:";
    url.pathname = url.pathname.replace(/\/+$/, "").replace(/\/ws$/, "") || "/";
    const address = url.href.replace(/\/$/, "");
    const endpoint = new URL(address + "/ws");
    endpoint.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    return { address, endpoint };
  }

  function closeSocket() {
    clearTimeout(timeout);
    const previous = active;
    active = undefined;
    if (previous && previous.readyState < WebSocket.CLOSING) previous.close();
    for (const request of requests.values()) {
      clearTimeout(request.timer);
      request.reject(new Error("Die Verbindung zu Music Assistant wurde getrennt."));
    }
    requests.clear();
  }

  function clearSession() {
    credentials = null;
    writeStorage(connectionKey, null);
    writeStorage(sessionKey, null, true);
  }

  function saveConnection(address, token) {
    credentials = { address, token };
    const saved = JSON.stringify(credentials);
    writeStorage(addressKey, address);
    const remembered = writeStorage(connectionKey, saved);
    writeStorage(sessionKey, remembered ? null : saved, true);
  }

  // Retry a saved connection after network failures: 1 s, 2 s, 4 s … up to 30 s,
  // only while the page is visible. A rejected token is never retried.
  function scheduleRetry() {
    clearTimeout(retryTimer);
    if (!credentials?.token || document.visibilityState !== "visible" || navigator.onLine === false) return 0;
    retryDelay = Math.min(30000, retryDelay ? retryDelay * 2 : 1000);
    retryTimer = setTimeout(reconnect, retryDelay);
    return retryDelay;
  }

  function fail(error, address = state.address, retry = false) {
    closeSocket();
    const delay = retry ? scheduleRetry() : 0;
    const message = delay ? `${error} Neuer Versuch in ${Math.round(delay / 1000)} s.` : error;
    update({ status: "error", error: message, address, server: null });
  }

  function handleResponse(message) {
    const request = requests.get(message.message_id);
    if (!request) return;
    if (message.partial && Array.isArray(message.result) && message.error_code == null) {
      request.parts.push(...message.result);
      return;
    }
    clearTimeout(request.timer);
    requests.delete(message.message_id);
    if (message.error_code != null) {
      const error = new Error(typeof message.details === "string" ? message.details : "Music Assistant hat den Befehl abgelehnt.");
      error.code = message.error_code;
      request.reject(error);
    } else {
      const result = request.parts.length
        ? [...request.parts, ...(Array.isArray(message.result) ? message.result : [])]
        : message.result;
      request.resolve(result);
    }
  }

  function command(name, args = {}, wait = 20000) {
    if (state.status !== "connected" || active?.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error("Verbinde zuerst einen Music-Assistant-Server."));
    }
    const message_id = String(++requestId);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        requests.delete(message_id);
        reject(new Error("Music Assistant hat nicht rechtzeitig geantwortet."));
      }, wait);
      requests.set(message_id, { timer, resolve, reject, parts: [] });
      try {
        active.send(JSON.stringify({ message_id, command: name, args }));
      } catch {
        clearTimeout(timer);
        requests.delete(message_id);
        reject(new Error("Der Befehl konnte nicht gesendet werden."));
      }
    });
  }

  function connect(input, accessToken) {
    clearTimeout(retryTimer);
    closeSocket();
    let target;
    try {
      target = serverAddress(input);
    } catch {
      fail("Gib die direkte HTTP- oder HTTPS-Adresse deines Music-Assistant-Servers ein, zum Beispiel http://192.168.1.50:8095.", input.trim());
      return;
    }

    let token = accessToken.trim();
    if (!token) {
      fail("Gib einen Zugriffstoken aus deinem Music-Assistant-Profil ein.");
      return;
    }

    const { address, endpoint } = target;
    // Only a connection that already worked with these credentials retries by itself.
    let retry = credentials?.address === address && credentials?.token === token;
    let server = null;
    let authenticated = false;
    update({ status: "connecting", address, error: "", server: null });

    const networkError = endpoint.protocol === "ws:"
      ? "Der Server ist nicht erreichbar. Prüfe Adresse, Port und die Browser-Freigabe fürs lokale Netzwerk. Falls der Browser HTTP blockiert, verwende eine erreichbare HTTPS-Adresse."
      : "Der Server ist nicht erreichbar. Prüfe Adresse, Netzwerk und TLS-Zertifikat.";

    let socket;
    try {
      socket = new WebSocket(endpoint);
    } catch {
      fail(networkError, address, retry);
      return;
    }
    active = socket;
    timeout = setTimeout(() => {
      token = "";
      fail("Zeitüberschreitung beim Verbindungsaufbau. Prüfe die Serveradresse und die Freigabe fürs lokale Netzwerk.", address, retry);
    }, 28000);

    socket.addEventListener("message", event => {
      if (socket !== active) return;
      let message;
      try {
        message = JSON.parse(event.data);
      } catch {
        if (!server) fail("Diese Adresse antwortet nicht mit der Music-Assistant-API.");
        return;
      }

      if (!server) {
        if (typeof message?.server_id !== "string" || !Number.isInteger(message.schema_version) ||
            typeof message.server_version !== "string") {
          fail("Diese Adresse antwortet nicht mit der Music-Assistant-API.");
          return;
        }
        if (message.schema_version < 28) {
          fail("Diese Music-Assistant-Version unterstützt die Anmeldung per Zugriffstoken noch nicht.");
          return;
        }
        server = {
          id: message.server_id,
          name: typeof message.name === "string" && message.name ? message.name : "Music Assistant",
          version: message.server_version,
          schema: message.schema_version,
        };
        socket.send(JSON.stringify({ message_id: "auth", command: "auth", args: { token } }));
        return;
      }

      if (!authenticated) {
        if (message?.message_id !== "auth") return;
        if (message.result?.authenticated !== true) {
          if (credentials?.address === address && credentials.token === token) clearSession();
          fail("Music Assistant hat den Token abgelehnt. Prüfe ihn oder erstelle im Profil einen neuen Zugriffstoken.");
          return;
        }
        authenticated = true;
        retry = true;
        retryDelay = 0;
        clearTimeout(timeout);
        saveConnection(address, token);
        token = "";
        update({ status: "connected", server });
      } else if (message?.event) {
        for (const listener of events) listener(message);
      } else if (message?.message_id != null) {
        handleResponse(message);
      }
    });

    function onDisconnect() {
      token = "";
      if (socket !== active) return;
      fail(authenticated ? "Die Verbindung zu Music Assistant wurde unterbrochen." : networkError, address, retry);
    }
    socket.addEventListener("error", onDisconnect);
    socket.addEventListener("close", onDisconnect);
  }

  function reconnect() {
    clearTimeout(retryTimer);
    if (active && active.readyState < WebSocket.CLOSING) return;
    if (credentials?.address && credentials?.token) connect(credentials.address, credentials.token);
  }

  // After the app was in the background a socket can look open but be dead
  // (iOS suspends it without a close event). Ask the server; reconnect if silent.
  async function probe() {
    if (probing) return;
    probing = true;
    const socket = active;
    try {
      await command("players/all", {}, 5000);
    } catch (error) {
      if (socket === active && error.code == null && credentials?.token) {
        closeSocket();
        connect(credentials.address, credentials.token);
      }
    } finally {
      probing = false;
    }
  }

  function resume() {
    if (document.visibilityState !== "visible") return;
    retryDelay = 0;
    if (state.status === "connected" && active?.readyState === WebSocket.OPEN) void probe();
    else if (state.status !== "connecting") reconnect();
  }

  // The Home Assistant add-on serves a proxy to Music Assistant under "<app>/ma".
  // A saved proxy address follows the current one, a direct address stays as it is.
  function useProxy(input) {
    const { address } = serverAddress(input);
    const proxied = value => typeof value === "string" && /\/ma$/.test(value);
    if (credentials && proxied(credentials.address) && credentials.address !== address) saveConnection(address, credentials.token);
    if (!state.address || proxied(state.address)) update({ address });
  }

  function disconnect() {
    clearTimeout(retryTimer);
    retryDelay = 0;
    closeSocket();
    clearSession();
    update({ status: "idle", error: "", server: null });
  }

  window.addEventListener("pagehide", closeSocket);
  window.addEventListener("pageshow", resume);
  window.addEventListener("online", resume);
  window.addEventListener("focus", resume);
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("storage", event => {
    if (event.key !== connectionKey) return;
    const saved = readCredentials(connectionKey);
    if (credentials?.address === saved?.address && credentials?.token === saved?.token) return;

    closeSocket();
    credentials = saved;
    writeStorage(sessionKey, null, true);
    update({ status: "idle", address: saved?.address ?? state.address, error: "", server: null });
    if (document.visibilityState === "visible") reconnect();
  });

  return {
    get state() { return state; },
    get canReconnect() { return state.address === credentials?.address && !!credentials?.token; },
    subscribe: listener => listeners.add(listener),
    onEvent: listener => events.add(listener),
    command, connect, reconnect, disconnect, useProxy,
  };
})();
