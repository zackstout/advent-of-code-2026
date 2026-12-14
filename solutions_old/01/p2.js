import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')
const input = rawInput.split('\n').map(Number)

const solve = nums => {
  const freqs = {}
  nums.forEach(n => {
    if (freqs[n] === undefined) {
      freqs[n] = 0
    }
    freqs[n]++
  })
  return Object.entries(freqs)
  // Only change is here, swapping order
    .sort((a, b) => a[1] - b[1])
    .map(x => x[0])
    .map(Number)
    .filter((x, i) => i <= 2)
    .reduce((a, v) => a * v, 1)
}

console.log(solve(input))

// Shift and option and F to format
