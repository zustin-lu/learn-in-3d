#!/bin/sh
# Quay cả phim bằng 4 trình duyệt chạy song song.   sh tools/video/render.sh <cổng> <khóa>-<tiếng>
cd "$(dirname "$0")" || exit 1; M="out/$2/marks.json"; rm -f "out/$2/seg/"*
D=$(node -p "JSON.parse(require('fs').readFileSync('$M')).dur"); P=""
for i in 0 1 2 3; do
  A=$(node -p "($D*$i/4).toFixed(1)"); B=$(node -p "$i==3?'end':($D*($i+1)/4).toFixed(1)")
  node drive.mjs "$1" render "$A" "$B" "0$i" > "out/$2/render$i.log" 2>&1 & P="$P $!"
done
F=0; for p in $P; do wait "$p" || F=1; done; tail -n 1 "out/$2/"render?.log; exit $F
