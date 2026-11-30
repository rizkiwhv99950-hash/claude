#!/bin/bash
# Uji semua kit: tiap format dirender di beberapa waktu (menangkap galat gambar), frame katalognya disimpan ke img/<id>.jpg
cd "$(dirname "$0")"; node pasang.mjs "${SKILL:-$HOME/.claude/skills/seth-scorer}" >/dev/null || exit 1
for j in src/*.json; do id=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1]))['id'])" "$j"); st=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1]))['still'])" "$j"); ./uji.sh "$id" "$st" 0.3 1.5 2.7 3.9; done
node pasang.mjs "${SKILL:-$HOME/.claude/skills/seth-scorer}" | tail -1
