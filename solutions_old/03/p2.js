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

const test = testRaw.split('\n').map(x => x.split(''))
import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')
const input = rawInput.split('\n').map(x => x.split(''))

// count number of squares OF ANY ROTATION/ORIENTATION present in a grid of "#" and "."
const solve = input => {
  const R = input.length
  const C = input[0].length
  let total = 0
  for (let r1 = 0; r1 < R; r1++) {
    for (let c1 = 0; c1 < C; c1++) {
      if (input[r1][c1] === '.') continue
      if (c1 === C - 1) continue
      for (let r2 = r1; r2 < R; r2++) {
        for (let c2 = c1 + 1; c2 < C; c2++) {
          if (input[r2][c2] === '.') continue
          // Now we have a pair of "#"s, so find their manhattan distance
          const distance = { r: r2 - r1, c: c2 - c1 }
          //   console.log(distance)

          // "Rotate" the distance vector twice to get third and fourth points:
          const p2 = { r: r2, c: c2 }
          const p3 = { r: p2.r + distance.c, c: p2.c - distance.r }
          const p4 = { r: p3.r - distance.r, c: p3.c - distance.c }
          if (input[p3.r]?.[p3.c] === '#' && input[p4.r]?.[p4.c] === '#') {
            total++
          }
        }
      }
    }
  }
  return total
}

console.log(solve(input))
