#!/bin/bash

for i in $(seq -w 1 12); do
  for part in 1 2; do
    file="solutions/$i/p$part.ts"

    echo ""
    echo "===== Solution $i, Part $part ====="

    (cd "solutions/$i" && npx tsx "p$part.ts")
  done
done