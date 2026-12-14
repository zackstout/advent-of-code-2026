import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { getMinimumSequenceLength } from './utils'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '04'
const PART = '1'

const parseInput = (rawInput: string) => {
  return rawInput.split('\n')
}

const solve = (input: string) => {
  const lines = parseInput(input)
  return lines.reduce((a, v) => a + getMinimumSequenceLength(v), 0)
}

const rawExample = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
