#!/bin/bash

# Require a day argument
if [ -z "$1" ]; then
  echo "Usage: ./run-day.sh <day>"
  exit 1
fi

day=$(printf "%02d" "$1")
dir="solutions/$day"

# Verify directory exists
if [ ! -d "$dir" ]; then
  echo "Error: Directory $dir does not exist"
  exit 1
fi

# Run both parts
for part in 1 2; do
  file="$dir/p$part.ts"

  if [ ! -f "$file" ]; then
    echo "Error: $file does not exist"
    continue
  fi

  echo ""
  echo "========== Day $day - Part $part =========="
  npx tsx "$file"
done