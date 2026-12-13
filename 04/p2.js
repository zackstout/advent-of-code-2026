
// Just glue all the input lines together into one long line

const solve = raw => {
  const lines = raw.split('\n')

  const longLine = lines.reduce((a,v)=>a+v,'')

  const getMinimumSequenceLength = line => {
    let n = 1

    outerloop: while (true) {
      for (let i = 0; i < line.length; i++) {
        const char = line.charAt(i)
        if (char !== '?') {
          // Check all other relevant locations for the same character or "?"
          for (let j = 0; j < line.length; j++) {
            const char2 = line.charAt(j)
            if (i % n === j % n) {
              if (char2 !== char && char2 !== '?') {
                // n is invalid
                n++
                continue outerloop
              }
            }
          }
        }
      }
      // We made it through the entire line, every character was valid
      break outerloop;
    }

    return n
  }

  return getMinimumSequenceLength(longLine)
}

import { readFileSync } from 'node:fs'
const rawInput = readFileSync('./input.txt', 'utf8')
console.log(solve(rawInput))
