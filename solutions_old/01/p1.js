const testRaw = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')
const input = rawInput.split('\n').map(Number)

const test = testRaw.split('\n').map(Number)

console.log('test', test)

const solve = nums => {
  const freqs = {}
  nums.forEach(n => {
    if (freqs[n] === undefined) {
      freqs[n] = 0
    }
    freqs[n]++
  })
  return Object.entries(freqs)
    .sort((a, b) => b[1] - a[1])
    .map(x => x[0])
    .map(Number)
    // get three most common
    .filter((x, i) => i <= 2)
    .reduce((a, v) => a * v, 1)
}

console.log(solve(input))

// Shift and option and F to format
