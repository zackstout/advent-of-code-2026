import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import {parseInput} from "./utils"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '06'
const PART = '1'

const solve = (input: string) => {
  let lookup = parseInput(input)

  let count = 0

  // Peel away outer shells until we reach the center:
  while (lookup.size > 4) {
    count++
    const cornersAndSides = [...lookup.keys()].filter(
      k => (lookup.get(k)?.size || 0) < 4
    )

    const newLookup = new Map(lookup)
    cornersAndSides.forEach(id => {
      newLookup.delete(id)
    })
    newLookup.forEach(values => {
      cornersAndSides.forEach(id => {
        values.delete(id)
      })
    })

    lookup = newLookup
  }

  return [...lookup.keys()][0]
}

const testRaw = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
