import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '02'
const PART = '1'

const parseInput = (rawInput: string) => {
  return rawInput.split('')
}

const solve = (input: string) => {
  const program = parseInput(input)

  // Determine total distance traveled through roygbv, starting at r
  const colors = 'roygbv'.split('')
  let distance = 0
  let position = 0
  program.forEach(color => {
    const idx = colors.indexOf(color)
    const dist = (idx - position + 6) % 6
    distance += dist
    if (dist === 0) distance += 6
    // Oops, need to add dist, not idx
    position += dist
    position = position % 6
  })
  return distance
}

const test = 'vbgyor' // should give 30

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
