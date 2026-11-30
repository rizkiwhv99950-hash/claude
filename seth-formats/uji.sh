#!/bin/bash
# Uji kit: buat proyek baru dari format, render satu frame, simpan ke img/<id>.jpg.   ./uji.sh <id> <detik> [detik lain...]
S=${SKILL:-$HOME/.claude/skills/seth-scorer}; HERE=$(cd "$(dirname "$0")" && pwd); id=$1; shift
W=${UJI:-/tmp/claude-0/-home-user-claude/01224505-a29e-5a4c-92fb-27b9bf8a252e/scratchpad/uji}/$id-$(date +%s%N | cut -c10-16); mkdir -p "$(dirname "$W")"
node "$S/tools/reel.mjs" new "$W" --format "$id" --lang id >/dev/null || exit 1
node "$S/tools/reel.mjs" stills "$W" "$@" --scale 1 2>&1 | grep -v "^stills:\|^sheet:" 
first=$(printf "%.2f" "$1"); cp "$W/stills/t$first.jpg" "$HERE/img/$id.jpg" && echo "$id ok → $W"
[ $# -gt 1 ] && cp "$W/stills/sheet.jpg" "$HERE/img/.sheet-$id.jpg"
exit 0
