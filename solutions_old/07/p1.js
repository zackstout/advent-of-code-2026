const exampleRaw = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`

const solve = raw => {
  const lookup = {}

  raw.split('\n').forEach(line => {
    const name = line.split(' ')[0]
    if (line.includes('between')) {
      lookup[name] = {
        type: 'between',
        value: line.split('between ')[1].split(' and ')
      }
    }
    if (line.includes('is at')) {
      lookup[name] = {
        type: 'at',
        value: line.split(' ').at(-1).split(',').map(Number)
      }
    }
    if (line.includes('is +') || line.includes('is -')) {
      const rest = line.split(' is ')[1].split(' from ')
      rest[0] = rest[0].split(',').map(Number)
      lookup[name] = { type: 'relative', value: rest }
    }
  })

  return lookup

  const target = 'SHOVEL'

  // Create the priority ordering
  const order = []

  const dfs = tgt => {
    console.log('tgt', tgt)
    const { type, value } = lookup[tgt]

    order.push({ tgt, type, value })
    if (type === 'at') {
      //   order.push(tgt)
    }
    if (type === 'relative') {
      dfs(value[1])
    }
    if (type === 'between') {
      dfs(value[0])
      dfs(value[1])
    }
  }

  dfs(target)

  const geography = {}

  order
    .slice()
    .reverse()
    .forEach(inst => {
      // console.log("inst",inst)

      const { tgt, type, value } = inst
      if (type === 'at') {
        geography[tgt] = value
      }
      if (type === 'relative') {
        const [x, y] = geography[value[1]]
        const [dx, dy] = value[0]
        geography[tgt] = [x + dx, y + dy]
      }
      if (type === 'between') {
        const [x1, y1] = geography[value[0]]
        const [x2, y2] = geography[value[1]]
        geography[tgt] = [(x1 + x2) / 2, (y1 + y2) / 2]
      }
    })

  return geography[target]
}

import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')

console.log(solve(rawInput))
