# Klangraum

Klangraum ist eine Web-App für Music Assistant: Bibliothek, Suche, Räume, Gruppen und Lautstärke.

## Öffnen

- **In Home Assistant:** über **Klangraum** in der Seitenleiste. Aktiviere dafür auf der Add-on-Seite **In Seitenleiste anzeigen**.
- **Direkt im Netzwerk:** unter `http://<home-assistant>:8098`. Diese Adresse braucht keine Home-Assistant-Anmeldung.

## Verbinden

Klangraum erreicht Music Assistant über das Add-on, die Serveradresse ist schon eingetragen. Gib nur einen Zugriffstoken ein. Den erstellst du in Music Assistant unter **Einstellungen → Profil → Langlebige Zugriffstoken**.

## Optionen

`music_assistant_url`: Die Adresse von Music Assistant aus Sicht des Add-ons.

- Das offizielle Music-Assistant-Add-on: `http://d5369777-music-assistant:8095` (Standard)
- Die Beta des Add-ons: `http://d5369777-music-assistant-beta:8095`
- Music Assistant auf einem anderen Gerät: zum Beispiel `http://192.168.1.50:8095`
