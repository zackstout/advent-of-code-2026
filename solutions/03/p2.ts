import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '03'
const PART = '2'

const parseInput = (rawInput: string) => {
  return rawInput.split('\n').map(x => x.split(''))
}

// Count the number of ROTATED squares present in the grid
const solve = (input: string) => {
  const grid = parseInput(input)

 const R = grid.length
  const C = grid[0].length
  let total = 0
  for (let r1 = 0; r1 < R; r1++) {
    for (let c1 = 0; c1 < C; c1++) {
      if (grid[r1][c1] === '.') continue
      if (c1 === C - 1) continue
      for (let r2 = r1; r2 < R; r2++) {
        for (let c2 = c1 + 1; c2 < C; c2++) {
          if (grid[r2][c2] === '.') continue
          // Now we have a pair of "#"s, so find their difference vector:
          const distance = { r: r2 - r1, c: c2 - c1 }

          // "Rotate" the distance vector twice to get third and fourth points:
          const p2 = { r: r2, c: c2 }
          const p3 = { r: p2.r + distance.c, c: p2.c - distance.r }
          const p4 = { r: p3.r - distance.r, c: p3.c - distance.c }
          if (grid[p3.r]?.[p3.c] === '#' && grid[p4.r]?.[p4.c] === '#') {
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
