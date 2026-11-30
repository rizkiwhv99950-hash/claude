#!/bin/bash
# gabungkan beberapa img/<id>.jpg jadi satu lembar periksa:  ./lembar.sh keluar.jpg id1 id2 ...
out=$1; shift; in=(); for id in "$@"; do in+=(-i "img/$id.jpg"); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$(for i in $(seq 0 $(($#-1))); do printf "[%d:v]scale=432:768[v%d];" $i $i; done)$(for i in $(seq 0 $(($#-1))); do printf "[v%d]" $i; done)hstack=inputs=$#" "$out"
