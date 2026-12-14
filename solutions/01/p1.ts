import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '01'
const PART = '1'

const parseInput = (rawInput: string) => {
  return rawInput.split('\n').map(Number)
}

const getFreqs = (list: any[]) => {
  const freqs = new Map<any, number>()
  list.forEach(n => {
    freqs.set(n, (freqs.get(n) || 0) + 1)
  })
  return freqs
}

const solve = (input: string) => {
  const nums = parseInput(input)
  const freqs = getFreqs(nums)

  return (
    [...freqs.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(x => x[0])
      .map(Number)
      // Get three most common
      .slice(0, 3)
      .reduce((a, v) => a * v, 1)
  )
}

const rawTest = `57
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

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
