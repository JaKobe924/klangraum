# Klangraum

Klangraum steuert Music Assistant direkt im Browser. Die Musik spielt auf den Playern, die du in Music Assistant eingerichtet hast.

## Starten

Öffne `index.html` oder starte einen statischen Webserver im Projektordner.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

[Lokale Vorschau öffnen](http://127.0.0.1:4173/)

## Server koppeln

1. Erstelle in Music Assistant unter **Einstellungen → Profil** einen langlebigen Zugriffstoken. [Music-Assistant-Profil](https://www.music-assistant.io/settings/profile/)
2. Öffne in Klangraum **Server verbinden**. Gib die direkte Adresse deines Music-Assistant-Servers ein, etwa `http://192.168.1.50:8095`, und füge den Token ein.
3. Wähle einen verfügbaren Raum aus. Starte die Wiedergabe in der Bibliothek oder über die Suche.

Klangraum verwendet die WebSocket-API über `/ws`. Der Browser muss den Server erreichen können und kann eine Freigabe fürs Heimnetz verlangen. Bei HTTP wird der Token unverschlüsselt übertragen. Serveradresse und Token werden im Browser für dieselbe Klangraum-Adresse gespeichert, damit sich die App beim Öffnen wieder verbinden kann. **Verbindung trennen** entfernt den gespeicherten Token. [Music Assistant API](https://contributors.music-assistant.io/api/)

## Funktionen

- Bibliothek für Alben, Titel, Künstler, Playlists und Radio sowie anbieterübergreifende Suche.
- Zuletzt gehörte Titel und serverseitige Playlist-Bearbeitung.
- Player-Auswahl, Wiedergabe, Pause, Titelsprung, Spulen, Shuffle und Wiederholung.
- Warteschlange anzeigen und verfügbare Einträge verschieben, entfernen oder starten.
- Individuelle Lautstärke, Stummschaltung und Gruppierung kompatibler Player.

Die in Music Assistant für dein Konto erteilten Berechtigungen und die Fähigkeiten deiner Player bestimmen, welche Befehle der Server ausführt.

## Nur Gruppen statt einzelner Player

Klangraum zeigt bewusst nur Sync-Gruppen und Universal-Gruppen an, keine einzelnen Player. Das passt zu meinem eigenen Aufbau: Für jeden Player gibt es in Music Assistant eine eigene Sync-Gruppe mit demselben Namen. Ich spiele Musik nie direkt auf einem Player ab, sondern immer über seine Gruppe.

Daraus ergibt sich, wie die App aufgebaut ist:

- **Räume:** Gruppen, die genauso heißen wie ein Player. Das ist die Gruppe dieses einen Lautsprechers.
- **Gruppen:** alle anderen Gruppen, etwa „Erdgeschoss“ mit mehreren Räumen.
- Hat eine Gruppe nur ein Gerät, zeigt die Karte den Namen des Players und nur eine Lautstärke. Bei mehreren Geräten gibt es eine Gruppenlautstärke und darunter die Lautstärke jedes Players.
- Im Gruppierungsmenü steht der gleichnamige Player als **Leader** oben, die übrigen Player darunter.

Wer Player direkt ansteuert und keine Gruppen pro Player hat, sieht in Klangraum deshalb keine Räume. Für so einen Aufbau ist die App nicht gedacht.

## Als App installieren

Klangraum ist eine PWA. `sw.js` speichert die App-Dateien beim ersten Laden, danach startet die App auch ohne Verbindung zum Webserver. Ist der Webserver erreichbar, lädt sie jeweils die neueste Version. Die Musik selbst kommt weiterhin von Music Assistant.

Browser erlauben den Offline-Speicher nur über HTTPS oder auf `localhost`. Über eine einfache HTTP-Adresse im Heimnetz läuft Klangraum nur online.

## Home-Assistant-Add-on

Dieses Repository ist zugleich ein Add-on-Repository für Home Assistant (`repository.yaml`, Add-on in `klangraum/`).

1. In Home Assistant: **Einstellungen → Add-ons → Add-on Store → ⋮ → Repositories**, `https://github.com/JaKobe924/klangraum` eintragen.
2. **Klangraum** installieren, starten und **In Seitenleiste anzeigen** aktivieren.

Das Add-on liefert die App über nginx aus und leitet `ma/` an Music Assistant weiter. So funktioniert die App auch über HTTPS und von außen über Home Assistant. Details stehen in `klangraum/DOCS.md`.

Nach Änderungen an der App kopiert `scripts/sync-addon.sh` die Dateien ins Add-on. Mit einer neuen Versionsnummer, etwa `scripts/sync-addon.sh 1.0.1`, bietet Home Assistant das Update an.

## Code

- `music-assistant.js` verwaltet WebSocket, Anmeldung und API-Aufrufe.
- `live-player.js` verarbeitet Player- und Warteschlangenstatus sowie Steuerbefehle.
- `media-library.js` lädt Bibliothek, Suche und Playlists.
- `app.js` und `styles.css` stellen Oberfläche und Bedienelemente bereit.
- `sw.js`, `manifest.webmanifest` und `icons/` machen Klangraum installierbar und offline nutzbar.
