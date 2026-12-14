for i in $(seq -w 1 12); do
  dir="solutions/$i"
  mkdir -p "$dir"

  # Create empty input file
  touch "$dir/input.txt"

  # Create p1.ts and p2.ts
  for part in 1 2; do
    cat > "$dir/p$part.ts" <<'EOF'
import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')

const parseInput = (rawInput: string) => {
  return rawInput
}

const solve = (input: string) => {
  const parsedInput = parseInput(input)

  // TODO: Implement solution

  return parsedInput
}

console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
EOF
  done
done

echo "Created solutions/01 through solutions/12"