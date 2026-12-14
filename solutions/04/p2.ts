import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '04'
const PART = '2'

const parseInput = (rawInput: string) => {
  return rawInput.split('\n')
}

// Unchanged from part 1:
const getMinimumSequenceLength = (line: string) => {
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
    break outerloop
  }

  return n
}

const solve = (input: string) => {
  const lines = parseInput(input)
  const longLine = lines.reduce((a, v) => a + v, '')
  return getMinimumSequenceLength(longLine)
}

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
