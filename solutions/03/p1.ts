import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '03'
const PART = '1'

const parseInput = (rawInput: string) => {
  return rawInput.split('\n').map(x => x.split(''))
}

// Count the number of squares present in the grid
const solve = (input: string) => {
  const grid = parseInput(input)

  const R = grid.length
  const C = grid[0].length
  let total = 0
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (grid[r][c] === '.') continue
      for (let r1 = r + 1; r1 < R; r1++) {
        if (grid[r1] === undefined) continue
        if (grid[r1][c] === '#') {
          const dist = r1 - r
          const oppositeSide = c + dist
          if (grid[r][oppositeSide] === '#' && grid[r1][oppositeSide] === '#') {
            total++
          }
        }
      }
    }
  }
  return total
}

const testRaw = `#...#
.....
..#.#
.....
#.#.#`

const testRaw2 = `#####
#####
#####
#####
#####`

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
