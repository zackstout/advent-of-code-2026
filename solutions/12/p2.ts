import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '12'
const PART = '2'

const parseInput = (rawInput: string) => {
  return rawInput
}

const solve = (input: string) => {
  const parsedInput = parseInput(input)

  // TODO: Implement solution

  return parsedInput
}

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
