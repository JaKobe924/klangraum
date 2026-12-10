#!/bin/sh
# Copies the web app into the Home Assistant add-on (klangraum/www).
# Run it after changing the app and before committing:
#   scripts/sync-addon.sh          only copy the files
#   scripts/sync-addon.sh 1.0.1    copy and set the add-on version
# Home Assistant offers an update only when the version in klangraum/config.yaml changes.
set -e
cd "$(dirname "$0")/.."

rm -rf klangraum/www
mkdir -p klangraum/www/icons
cp index.html styles.css app.js live-player.js media-library.js music-assistant.js sw.js \
  manifest.webmanifest system-media-anchor.mp3 klangraum/www/
cp icons/*.png klangraum/www/icons/

if [ -n "$1" ]; then
  sed -i.bak "s/^version: .*/version: \"$1\"/" klangraum/config.yaml
  rm -f klangraum/config.yaml.bak
  echo "Add-on-Version: $1"
fi
echo "App nach klangraum/www kopiert."
