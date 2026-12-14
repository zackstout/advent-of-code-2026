import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '02'
const PART = '2'

const parseInput = (rawInput: string) => {
  return rawInput.split('')
}

const solve = (input: string) => {
  // Determine max distance you can travel if you can rearrange input
  const colors = 'rvbgyo'.split('')

  const program = parseInput(rawInput)

  const freqs = new Map<number, number>()
  program.forEach(c => {
    const idx = colors.indexOf(c)
    freqs.set(idx, (freqs.get(idx) || 0) + 1)
  })

  let score = 0
  let loss = 0

  for (let i = 0; i <= 5; i++) {
    const freq = freqs.get(i) || 0
    if (freq > 0) {
      score += 6 - loss
      score += 6 * (freq - 1)
      loss = 0
    }
    loss++
  }

  return score
}

const test = 'rybryb' // should give 32
const test2 = 'vrvbvg' // 33
const test3 = 'groovyyoyo' // 55
const test4 = 'roygbvroygbvroygbv' // 103

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
