for i in $(seq -w 1 12); do
  dir="solutions/$i"
  mkdir -p "$dir"

  # Create empty input file (if it doesn't exist)
  touch "$dir/input.txt"

  # Create p1.ts and p2.ts
  for part in 1 2; do

    echo "Writing to: $dir/p$part.ts"
    echo "Absolute path: $(pwd)/$dir/p$part.ts"
    cat > "$dir/p$part.ts" <<EOF
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '$i'
const PART = '$part'

const parseInput = (rawInput: string) => {
  return rawInput
}

const solve = (input: string) => {
  const parsedInput = parseInput(input)

  // TODO: Implement solution

  return parsedInput
}

console.log(\`Day \${DAY} - Part \${PART}\`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
EOF
  done
done

echo "Created solutions/01 through solutions/12"