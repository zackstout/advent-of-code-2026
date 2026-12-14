import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '07'
const PART = '1'

/**
 * TODO: this union type for the value is super ugly...
 */
type AtlasValue = { type: string; value: (string | number | number[])[] }

const parseInput = (rawInput: string) => {
  const lines = rawInput.split('\n')

  const lookup = new Map<string, AtlasValue>()

  lines.forEach(line => {
    const name = line.split(' ')[0]
    if (line.includes('between')) {
      lookup.set(name, {
        type: 'between',
        value: line.split('between ')[1].split(' and ')
      })
    }
    if (line.includes('is at')) {
      lookup.set(name, {
        type: 'at',
        value: (line.split(' ').at(-1) || '').split(',').map(Number)
      })
    }
    if (line.includes('is +') || line.includes('is -')) {
      const rest: any[] = line.split(' is ')[1].split(' from ')
      rest[0] = rest[0].split(',').map(Number)
      lookup.set(name, { type: 'relative', value: rest })
    }
  })

  return lookup
}

const solve = (input: string) => {
  const lookup = parseInput(input)

  const TARGET = 'SHOVEL'

  // Create the priority ordering
  const order: DfsNode[] = []

  type DfsNode = {
    tgt: string
    type: string
    value: (string | number | number[])[]
  }

  const dfs = (tgt: string) => {
    const { type, value } = lookup.get(tgt)!

    order.push({ tgt, type, value })
    if (type === 'at') {
      // Do nothing!
    }
    if (type === 'relative') {
      dfs(value[1] as string)
    }
    if (type === 'between') {
      dfs(value[0] as string)
      dfs(value[1] as string)
    }
  }

  dfs(TARGET)

  const geography = new Map<string, number[]>()

  order
    .slice()
    .reverse()
    .forEach(inst => {
      const { tgt, type, value } = inst
      if (type === 'at') {
        geography.set(tgt, value as number[])
      }
      if (type === 'relative') {
        const [x, y] = geography.get(value[1] as string)!
        const [dx, dy] = value[0] as number[]
        geography.set(tgt, [x + dx, y + dy])
      }
      if (type === 'between') {
        const [x1, y1] = geography.get(value[0] as string)!
        const [x2, y2] = geography.get(value[1] as string)!
        geography.set(tgt, [(x1 + x2) / 2, (y1 + y2) / 2])
      }
    })

  return geography.get(TARGET)
}

const exampleRaw = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
