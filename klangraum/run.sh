#!/bin/sh
# Writes the nginx configuration from the add-on options and starts nginx.
set -e

url=$(jq -r '.music_assistant_url // empty' /data/options.json 2>/dev/null || true)
url=${url:-http://d5369777-music-assistant:8095}
case "$url" in
  http://*|https://*) ;;
  *) url="http://$url" ;;
esac
url=${url%/}

# nginx resolves the Music Assistant host at request time, so it starts even while Music Assistant is down.
resolver=$(awk '/^nameserver/ { print $2; exit }' /etc/resolv.conf)
case "$resolver" in
  "") resolver=127.0.0.11 ;;
  *:*) resolver="[$resolver]" ;;
esac

sed -e "s|@RESOLVER@|$resolver|g" /etc/nginx/klangraum.template > /etc/nginx/nginx.conf
sed -e "s|@MA_URL@|$url|g" /etc/nginx/klangraum-site.template > /etc/nginx/klangraum-site.conf

echo "Klangraum: Music Assistant unter $url"
exec nginx -g "daemon off;"
