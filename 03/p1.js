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

const test = testRaw2.split('\n').map(x => x.split(''))
import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')
const input = rawInput.split("\n").map(x=>x.split(""))

// count number of squares present in a grid of "#" and "."
const solve = input => {
  const R = input.length
  const C = input[0].length
  let total=0
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (input[r][c] === '.') continue
      for (let r1 = r + 1; r1 < R; r1++) {
        if (input[r1] === undefined) continue
        if (input[r1][c] === '#') {
          const dist = r1 - r
          const oppositeSide = c + dist;
          if (input[r][oppositeSide] === "#" && input[r1][oppositeSide] === "#"){
            total++
          }
        }
      }
    }
  }
  return total
}

console.log(solve(input))
