// For strings like "?rv", find minimum number of chars in a repeatable sequence that would make the full string

// So for "?rv" answer is 2 because "vr" works.
// For "o??v???y" answer is 4.

// We know answer is at least as large as total number of unique chars in the string.
// So we can start there, and then for each integer N, ask:
// for each known character in the string, is there anything that invalidates it?
// in other words, at all other positions N away from this one, is there either that same character or a "?"?
// if answer is no at any point, that N is invalid, and we move on

const rawExample = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`

const solve = raw => {
  const lines = raw.split('\n')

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

  return lines.reduce((a, v) => a + getMinimumSequenceLength(v), 0)
}

import { readFileSync } from 'node:fs'
const rawInput = readFileSync('./input.txt', 'utf8')
console.log(solve(rawInput))
